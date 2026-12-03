import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const templatesDescHtmlRouter = t.router({
  postTemplatesDescHtml: t.procedure
    .input(
      v.pipe(
        v.object({
          template: v.object({
            allow_additional_properties: v.optional(v.boolean()),
            description: v.optional(v.nullable(v.string())),
            editable_submissions: v.optional(v.boolean()),
            expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
            expire_after: v.optional(v.number()),
            expire_submissions: v.optional(v.boolean()),
            footer_html: v.optional(v.nullable(v.string())),
            header_html: v.optional(v.nullable(v.string())),
            html: v.optional(v.nullable(v.string())),
            name: v.nullable(v.string()),
            public_submissions: v.optional(v.boolean()),
            public_web_form: v.optional(v.boolean()),
            redirect_url: v.optional(v.nullable(v.string())),
            scss: v.optional(v.nullable(v.string())),
            slack_webhook_url: v.optional(v.nullable(v.string())),
            template_type: v.optional(v.picklist(['pdf', 'html'])),
            webhook_url: v.optional(v.nullable(v.string())),
          }),
        }),
        v.metadata({
          examples: [
            {
              template: {
                description: 'HTML template created via API',
                footer_html: 'Test Footer',
                header_html: 'Test Header',
                html: '<html><body><p>Test Content</p></body></html>',
                name: 'Test HTML Template',
                scss: 'body { color: #444; }',
                template_type: 'html',
              },
            },
          ],
        }),
      ),
    )
    .output(
      v.pipe(
        v.looseObject({
          allow_additional_properties: v.boolean(),
          description: v.nullable(v.string()),
          editable_submissions: v.boolean(),
          expiration_interval: v.optional(v.picklist(['minutes', 'hours', 'days'])),
          expire_after: v.optional(v.number()),
          expire_submissions: v.boolean(),
          id: v.string(),
          locked: v.boolean(),
          name: v.nullable(v.string()),
          parent_folder_id: v.optional(v.nullable(v.string())),
          path: v.optional(v.string()),
          public_submissions: v.boolean(),
          public_web_form: v.boolean(),
          redirect_url: v.nullable(v.string()),
          slack_webhook_url: v.nullable(v.string()),
          template_type: v.string(),
          webhook_url: v.nullable(v.string()),
        }),
        v.check((input) => ['page_dimensions'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
