import { createFileRoute } from "@tanstack/react-router";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Download an email attachment. The file is streamed through the admin session on every request, so no shareable link ever exists. */
export const Route = createFileRoute("/api/mail-attachment/$id")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { isAdminUnlocked } = await import("@/lib/admin-gate.server");
        if (!(await isAdminUnlocked())) return new Response("Sign in to the admin area to open this attachment.", { status: 401, headers: { "Cache-Control": "no-store" } });
        if (!UUID.test(params.id)) return new Response("Not found", { status: 404 });
        const { db, resend } = await import("@/lib/mail.server");
        const { attachmentType } = await import("@/lib/mail-utils");
        const sb = await db();
        const { data: att } = await sb.from("mail_attachments")
          .select("filename, storage_path, provider_attachment_id, mail_messages(provider_id)").eq("id", params.id).maybeSingle();
        if (!att) return new Response("Not found", { status: 404 });

        let body: BodyInit | null = null;
        if (att.storage_path) {
          const { data: blob } = await sb.storage.from("mail-attachments").download(att.storage_path);
          body = blob ?? null;
        } else {
          const emailId = att.mail_messages?.provider_id;
          if (emailId && att.provider_attachment_id) {
            try {
              const res = await resend<{ download_url?: string }>(`/emails/receiving/${encodeURIComponent(emailId)}/attachments/${encodeURIComponent(att.provider_attachment_id)}`);
              const file = res.download_url ? await fetch(res.download_url) : null;
              if (file?.ok) body = file.body;
            } catch {
              body = null;
            }
          }
        }
        if (!body) return new Response("This attachment isn't available.", { status: 404, headers: { "Cache-Control": "no-store" } });

        const safeName = att.filename.replace(/[^\w.\- ]+/g, "_").slice(0, 150) || "attachment";
        return new Response(body, {
          headers: {
            // Always a download with a fixed, non-sniffed type, so a received file can never run in the admin site.
            "Content-Type": attachmentType(att.filename) ?? "application/octet-stream",
            "Content-Disposition": `attachment; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(att.filename)}`,
            "X-Content-Type-Options": "nosniff",
            "Content-Security-Policy": "default-src 'none'; sandbox",
            "Cache-Control": "private, no-store",
          },
        });
      },
    },
  },
});
