import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FileResponseDataUriSchema,
  FileResponseSchema,
  TemplateCreateEmbeddedDraftRequestSchema,
  TemplateCreateEmbeddedDraftResponseSchema,
  TemplateCreateRequestSchema,
  TemplateCreateResponseSchema,
  TemplateGetResponseSchema,
  TemplateListResponseSchema,
  TemplateUpdateFilesResponseSchema,
} from '../components'

export const postTemplateAddUserTemplateId = os
  .route({
    method: 'POST',
    path: '/template/add_user/{template_id}',
    tags: ['Template'],
    summary: 'Add User to Template',
    description:
      'Gives the specified Account access to the specified Template. The specified Account must be a part of your Team.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      template_id: v.string(),
      account_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
          ),
        ),
      ),
      email_address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
          ),
        ),
      ),
      skip_notification: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
          ),
        ),
      ),
    }),
  )
  .output(TemplateGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplateCreate = os
  .route({
    method: 'POST',
    path: '/template/create',
    tags: ['Template'],
    summary: 'Create Template',
    description:
      'Creates a template that can be used in future signature requests.\n\nIf `client_id` is provided, the template will be created as an embedded template. Embedded templates can be used for embedded signature requests and can be edited later by generating a new `edit_url` with [/embedded/edit_url/{template_id}](/api/reference/operation/embeddedEditUrl/).\n\nTemplate creation may complete asynchronously after the initial request is accepted. It is recommended that a callback be implemented to listen for the callback event. A `template_created` event indicates the template is ready to use, while a `template_error` event indicates there was a problem while creating the template. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the API dashboard and retry the request if necessary.',
    successDescription: 'successful operation',
  })
  .input(TemplateCreateRequestSchema)
  .output(TemplateCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplateCreateEmbeddedDraft = os
  .route({
    method: 'POST',
    path: '/template/create_embedded_draft',
    tags: ['Template'],
    summary: 'Create Embedded Template Draft',
    description:
      "The first step in an embedded template workflow. Creates a draft template that can then be further set up in the template 'edit' stage.",
    successDescription: 'successful operation',
  })
  .input(TemplateCreateEmbeddedDraftRequestSchema)
  .output(TemplateCreateEmbeddedDraftResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplateDeleteTemplateId = os
  .route({
    method: 'POST',
    path: '/template/delete/{template_id}',
    tags: ['Template'],
    summary: 'Delete Template',
    description: 'Completely deletes the template specified from the account.',
    successDescription: 'successful operation',
  })
  .input(v.object({ template_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplateFilesTemplateId = os
  .route({
    method: 'GET',
    path: '/template/files/{template_id}',
    tags: ['Template'],
    summary: 'Get Template Files',
    description:
      'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a PDF or ZIP file.\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
    successDescription: 'successful operation',
  })
  .input(v.object({ template_id: v.string(), file_type: v.optional(v.picklist(['pdf', 'zip'])) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplateFilesAsDataUriTemplateId = os
  .route({
    method: 'GET',
    path: '/template/files_as_data_uri/{template_id}',
    tags: ['Template'],
    summary: 'Get Template Files as Data Uri',
    description:
      'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a JSON object with a `data_uri` representing the base64 encoded file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
    successDescription: 'successful operation',
  })
  .input(v.object({ template_id: v.string() }))
  .output(FileResponseDataUriSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplateFilesAsFileUrlTemplateId = os
  .route({
    method: 'GET',
    path: '/template/files_as_file_url/{template_id}',
    tags: ['Template'],
    summary: 'Get Template Files as File Url',
    description:
      'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a JSON object with a url to the file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      template_id: v.string(),
      force_download: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(FileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplateTemplateId = os
  .route({
    method: 'GET',
    path: '/template/{template_id}',
    tags: ['Template'],
    summary: 'Get Template',
    description: 'Returns the Template specified by the `template_id` parameter.',
    successDescription: 'successful operation',
  })
  .input(v.object({ template_id: v.string() }))
  .output(TemplateGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplateList = os
  .route({
    method: 'GET',
    path: '/template/list',
    tags: ['Template'],
    summary: 'List Templates',
    description:
      'Returns a list of the Templates that are accessible by you.\n\nTake a look at our [search guide](/api/reference/search/) to learn more about querying templates.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      account_id: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      query: v.optional(v.string()),
    }),
  )
  .output(TemplateListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplateRemoveUserTemplateId = os
  .route({
    method: 'POST',
    path: '/template/remove_user/{template_id}',
    tags: ['Template'],
    summary: 'Remove User from Template',
    description: "Removes the specified Account's access to the specified Template.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      template_id: v.string(),
      account_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
          ),
        ),
      ),
      email_address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
          ),
        ),
      ),
    }),
  )
  .output(TemplateGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplateUpdateFilesTemplateId = os
  .route({
    method: 'POST',
    path: '/template/update_files/{template_id}',
    tags: ['Template'],
    summary: 'Update Template Files',
    description:
      'Overlays a new file with the overlay of an existing template. The new file(s) must:\n\n1. have the same or higher page count\n2. the same orientation as the file(s) being replaced.\n\nThis will not overwrite or in any way affect the existing template. Both the existing template and new template will be available for use after executing this endpoint. Also note that this will decrement your template quota.\n\nOverlaying new files is asynchronous and a successful call to this endpoint will return 200 OK response if the request passes initial validation checks.\n\nIt is recommended that a callback be implemented to listen for the callback event. A `template_created` event will be sent when the files are updated or a `template_error` event will be sent if there was a problem while updating the files. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the API dashboard and retry the request if necessary.\n\nIf the page orientation or page count is different from the original template document, we will notify you with a `template_error` [callback event](https://app.hellosign.com/api/eventsAndCallbacksWalkthrough).',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      template_id: v.string(),
      client_id: v.optional(
        v.pipe(
          v.string(),
          v.description("Client id of the app you're using to update this template."),
        ),
      ),
      files: v.optional(
        v.pipe(
          v.array(v.file()),
          v.description(
            'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      file_urls: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      message: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(5000)),
          v.description('The new default template email message.'),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The new default template email subject.'),
        ),
      ),
      test_mode: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
          ),
        ),
      ),
    }),
  )
  .output(TemplateUpdateFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
