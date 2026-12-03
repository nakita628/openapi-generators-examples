import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const templatesDescHtmlRouter = t.router({
  postTemplatesDescHtml: t.procedure
    .input(
      z
        .object({
          template: z.object({
            allow_additional_properties: z.boolean().exactOptional(),
            description: z.string().nullable().exactOptional(),
            editable_submissions: z.boolean().exactOptional(),
            expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
            expire_after: z.number().exactOptional(),
            expire_submissions: z.boolean().exactOptional(),
            footer_html: z.string().nullable().exactOptional(),
            header_html: z.string().nullable().exactOptional(),
            html: z.string().nullable().exactOptional(),
            name: z.string().nullable(),
            public_submissions: z.boolean().exactOptional(),
            public_web_form: z.boolean().exactOptional(),
            redirect_url: z.string().nullable().exactOptional(),
            scss: z.string().nullable().exactOptional(),
            slack_webhook_url: z.string().nullable().exactOptional(),
            template_type: z.enum(['pdf', 'html']).exactOptional(),
            webhook_url: z.string().nullable().exactOptional(),
          }),
        })
        .meta({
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
    )
    .output(
      z
        .looseObject({
          allow_additional_properties: z.boolean(),
          description: z.string().nullable(),
          editable_submissions: z.boolean(),
          expiration_interval: z.enum(['minutes', 'hours', 'days']).exactOptional(),
          expire_after: z.number().exactOptional(),
          expire_submissions: z.boolean(),
          id: z.string(),
          locked: z.boolean(),
          name: z.string().nullable(),
          parent_folder_id: z.string().nullable().exactOptional(),
          path: z.string().exactOptional(),
          public_submissions: z.boolean(),
          public_web_form: z.boolean(),
          redirect_url: z.string().nullable(),
          slack_webhook_url: z.string().nullable(),
          template_type: z.string(),
          webhook_url: z.string().nullable(),
        })
        .refine((val) => ['page_dimensions'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
