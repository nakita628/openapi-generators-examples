import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const templatesDescCachedUploadRouter = t.router({
  postTemplatesDescCachedUpload: t.procedure
    .input(
      z
        .object({
          template: z.object({
            allow_additional_properties: z.boolean().exactOptional(),
            description: z.string().nullable().exactOptional(),
            document: z
              .object({
                id: z.string(),
                metadata: z.object({
                  filename: z.string(),
                  mime_type: z.literal('application/pdf'),
                  size: z.int(),
                }),
                storage: z.literal('cache'),
              })
              .exactOptional(),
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
                document: {
                  id: 'b6903dbfb15c13bbad1444c35064df9e',
                  metadata: {
                    filename: 'fw8ben-presigned.pdf',
                    mime_type: 'application/pdf',
                    size: 5885,
                  },
                  storage: 'cache',
                },
                name: 'Test Template Presigned',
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
