import { os } from '@orpc/server'
import * as v from 'valibot'

export const postTemplatesDescCachedUpload = os
  .route({
    method: 'POST',
    path: '/templates?desc=cached_upload',
    tags: ['PDF'],
    summary: 'Create a new PDF template from a cached presign upload',
    successStatus: 201,
    successDescription: 'returns a pending template',
  })
  .input(
    v.pipe(
      v.object({
        template: v.object({
          allow_additional_properties: v.optional(v.boolean()),
          description: v.optional(v.nullable(v.string())),
          document: v.optional(
            v.object({
              id: v.string(),
              metadata: v.object({
                filename: v.string(),
                mime_type: v.literal('application/pdf'),
                size: v.pipe(v.number(), v.integer()),
              }),
              storage: v.literal('cache'),
            }),
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
