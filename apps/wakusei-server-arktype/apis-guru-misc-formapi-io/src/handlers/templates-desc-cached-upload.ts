import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      template: type({
        'allow_additional_properties?': 'boolean',
        'description?': 'string | null',
        'document?': type({
          id: 'string',
          metadata: type({
            filename: 'string',
            mime_type: "'application/pdf'",
            size: 'number.integer',
          }),
          storage: "'cache'",
        }),
        'editable_submissions?': 'boolean',
        'expiration_interval?': "'minutes' | 'hours' | 'days'",
        'expire_after?': 'number',
        'expire_submissions?': 'boolean',
        'footer_html?': 'string | null',
        'header_html?': 'string | null',
        'html?': 'string | null',
        name: 'string | null',
        'public_submissions?': 'boolean',
        'public_web_form?': 'boolean',
        'redirect_url?': 'string | null',
        'scss?': 'string | null',
        'slack_webhook_url?': 'string | null',
        'template_type?': "'pdf' | 'html'",
        'webhook_url?': 'string | null',
      }),
    }),
  )
  .output(
    type({
      allow_additional_properties: 'boolean',
      description: 'string | null',
      editable_submissions: 'boolean',
      'expiration_interval?': "'minutes' | 'hours' | 'days'",
      'expire_after?': 'number',
      expire_submissions: 'boolean',
      id: 'string',
      locked: 'boolean',
      name: 'string | null',
      'parent_folder_id?': 'string | null',
      'path?': 'string',
      public_submissions: 'boolean',
      public_web_form: 'boolean',
      redirect_url: 'string | null',
      slack_webhook_url: 'string | null',
      template_type: 'string',
      webhook_url: 'string | null',
      page_dimensions: 'unknown',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
