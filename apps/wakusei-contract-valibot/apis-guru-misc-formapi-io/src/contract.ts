import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CombinedSubmissionActionSchema,
  SubmissionDataRequestSchema,
  SubmissionSchema,
} from './components'

export const contract = {
  getAuthentication: oc
    .route({
      method: 'GET',
      path: '/authentication',
      tags: ['PDF'],
      summary: 'Test Authentication',
      successDescription: 'authentication succeeded',
    })
    .output(v.object({ status: v.literal('success') })),
  getCombinedSubmissions: oc
    .route({
      method: 'GET',
      path: '/combined_submissions',
      tags: ['PDF'],
      summary: 'Get a list of all combined submissions',
      successDescription: 'enumerate all combined submissions',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          actions: v.optional(v.array(CombinedSubmissionActionSchema)),
          download_url: v.optional(v.nullable(v.string())),
          error_message: v.optional(v.nullable(v.string())),
          expired: v.boolean(),
          expires_at: v.optional(v.nullable(v.string())),
          expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
          id: v.string(),
          metadata: v.optional(v.object({})),
          password: v.optional(v.nullable(v.string())),
          pdf_hash: v.optional(v.nullable(v.string())),
          source_pdfs: v.array(
            v.union([
              v.strictObject({
                id: v.string(),
                type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
            ]),
          ),
          state: v.picklist(['pending', 'processed', 'error']),
          submission_ids: v.array(v.string()),
        }),
      ),
    ),
  postCombinedSubmissions: oc
    .route({
      method: 'POST',
      path: '/combined_submissions',
      tags: ['PDF'],
      summary: 'Merge generated PDFs together',
      successStatus: 201,
      successDescription: 'combined submission created',
    })
    .input(
      v.pipe(
        v.object({
          expires_in: v.optional(v.pipe(v.number(), v.integer())),
          metadata: v.optional(v.object({})),
          password: v.optional(v.string()),
          submission_ids: v.array(v.string()),
          test: v.optional(v.boolean()),
        }),
        v.metadata({
          examples: [
            {
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
              password: 'p@ssword',
              submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
            },
          ],
        }),
      ),
    )
    .output(
      v.object({
        combined_submission: v.object({
          actions: v.optional(v.array(CombinedSubmissionActionSchema)),
          download_url: v.optional(v.nullable(v.string())),
          error_message: v.optional(v.nullable(v.string())),
          expired: v.boolean(),
          expires_at: v.optional(v.nullable(v.string())),
          expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
          id: v.string(),
          metadata: v.optional(v.object({})),
          password: v.optional(v.nullable(v.string())),
          pdf_hash: v.optional(v.nullable(v.string())),
          source_pdfs: v.array(
            v.union([
              v.strictObject({
                id: v.string(),
                type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
            ]),
          ),
          state: v.picklist(['pending', 'processed', 'error']),
          submission_ids: v.array(v.string()),
        }),
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error']),
      }),
    ),
  getCombinedSubmissionsCombinedSubmissionId: oc
    .route({
      method: 'GET',
      path: '/combined_submissions/{combined_submission_id}',
      tags: ['PDF'],
      summary: 'Check the status of a combined submission (merged PDFs)',
      successDescription: 'processed combined submission found',
    })
    .input(v.object({ combined_submission_id: v.string() }))
    .output(
      v.object({
        actions: v.optional(v.array(CombinedSubmissionActionSchema)),
        download_url: v.optional(v.nullable(v.string())),
        error_message: v.optional(v.nullable(v.string())),
        expired: v.boolean(),
        expires_at: v.optional(v.nullable(v.string())),
        expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        id: v.string(),
        metadata: v.optional(v.object({})),
        password: v.optional(v.nullable(v.string())),
        pdf_hash: v.optional(v.nullable(v.string())),
        source_pdfs: v.array(
          v.union([
            v.strictObject({
              id: v.string(),
              type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
          ]),
        ),
        state: v.picklist(['pending', 'processed', 'error']),
        submission_ids: v.array(v.string()),
      }),
    ),
  deleteCombinedSubmissionsCombinedSubmissionId: oc
    .route({
      method: 'DELETE',
      path: '/combined_submissions/{combined_submission_id}',
      tags: ['PDF'],
      summary: 'Expire a combined submission',
      successDescription: 'submission was expired',
    })
    .input(v.object({ combined_submission_id: v.string() }))
    .output(
      v.object({
        actions: v.optional(v.array(CombinedSubmissionActionSchema)),
        download_url: v.optional(v.nullable(v.string())),
        error_message: v.optional(v.nullable(v.string())),
        expired: v.boolean(),
        expires_at: v.optional(v.nullable(v.string())),
        expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        id: v.string(),
        metadata: v.optional(v.object({})),
        password: v.optional(v.nullable(v.string())),
        pdf_hash: v.optional(v.nullable(v.string())),
        source_pdfs: v.array(
          v.union([
            v.strictObject({
              id: v.string(),
              type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
          ]),
        ),
        state: v.picklist(['pending', 'processed', 'error']),
        submission_ids: v.array(v.string()),
      }),
    ),
  postCombinedSubmissionsV2: oc
    .route({
      method: 'POST',
      path: '/combined_submissions?v=2',
      tags: ['PDF'],
      summary: 'Merge submission PDFs, template PDFs, or custom files',
      successStatus: 201,
      successDescription: 'combined submission created',
    })
    .input(
      v.pipe(
        v.strictObject({
          delete_custom_files: v.optional(v.boolean()),
          expires_in: v.optional(v.pipe(v.number(), v.integer())),
          metadata: v.optional(v.object({})),
          password: v.optional(v.string()),
          source_pdfs: v.array(
            v.union([
              v.strictObject({
                id: v.string(),
                type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
            ]),
          ),
          test: v.optional(v.boolean()),
        }),
        v.metadata({
          examples: [
            {
              delete_custom_files: true,
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
              source_pdfs: [
                { id: 'sub_000000000000000001', type: 'submission' },
                { id: 'tpl_000000000000000001', type: 'template' },
                { id: 'sub_000000000000000002', type: 'submission' },
                { id: 'cfi_0000000000000000000000001', type: 'custom_file' },
                { id: 'com_000000000000000001', type: 'combined_submission' },
                { type: 'url', url: 'http://example.com/test-pdf.pdf' },
              ],
            },
          ],
        }),
      ),
    )
    .output(
      v.object({
        combined_submission: v.object({
          actions: v.optional(v.array(CombinedSubmissionActionSchema)),
          download_url: v.optional(v.nullable(v.string())),
          error_message: v.optional(v.nullable(v.string())),
          expired: v.boolean(),
          expires_at: v.optional(v.nullable(v.string())),
          expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
          id: v.string(),
          metadata: v.optional(v.object({})),
          password: v.optional(v.nullable(v.string())),
          pdf_hash: v.optional(v.nullable(v.string())),
          source_pdfs: v.array(
            v.union([
              v.strictObject({
                id: v.string(),
                type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
            ]),
          ),
          state: v.picklist(['pending', 'processed', 'error']),
          submission_ids: v.array(v.string()),
        }),
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error']),
      }),
    ),
  postCustomFiles: oc
    .route({
      method: 'POST',
      path: '/custom_files',
      tags: ['PDF'],
      summary: 'Create a new custom file from a cached presign upload',
      successStatus: 201,
      successDescription: 'returns the custom file',
    })
    .input(
      v.pipe(
        v.strictObject({ cache_id: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.metadata({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
      ),
    )
    .output(
      v.object({
        custom_file: v.strictObject({ id: v.string(), url: v.string() }),
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error']),
      }),
    ),
  getDataRequestsDataRequestId: oc
    .route({
      method: 'GET',
      path: '/data_requests/{data_request_id}',
      tags: ['PDF'],
      summary: 'Look up a submission data request',
      successDescription: 'completed submission data request found',
    })
    .input(v.object({ data_request_id: v.string() }))
    .output(SubmissionDataRequestSchema),
  putDataRequestsDataRequestId: oc
    .route({
      method: 'PUT',
      path: '/data_requests/{data_request_id}',
      tags: ['PDF'],
      summary: 'Update a submission data request',
      successDescription: 'submission data request updated',
    })
    .input(
      v.object({
        data_request_id: v.string(),
        auth_phone_number_hash: v.optional(v.nullable(v.string())),
        auth_provider: v.optional(v.nullable(v.string())),
        auth_second_factor_type: v.optional(
          v.picklist([
            'none',
            'phone_number',
            'totp',
            'mobile_push',
            'security_key',
            'fingerprint',
          ]),
        ),
        auth_session_id_hash: v.optional(v.nullable(v.string())),
        auth_session_started_at: v.optional(v.nullable(v.string())),
        auth_type: v.optional(
          v.picklist(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml']),
        ),
        auth_user_id_hash: v.optional(v.nullable(v.string())),
        auth_username_hash: v.optional(v.nullable(v.string())),
        email: v.optional(v.nullable(v.string())),
        fields: v.optional(v.array(v.string())),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.string())),
        order: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.object({
        data_request: SubmissionDataRequestSchema,
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error']),
      }),
    ),
  postDataRequestsDataRequestIdTokens: oc
    .route({
      method: 'POST',
      path: '/data_requests/{data_request_id}/tokens',
      tags: ['PDF'],
      summary: 'Creates a new data request token for form authentication',
      successStatus: 201,
      successDescription: 'token created',
    })
    .input(v.object({ data_request_id: v.string() }))
    .output(
      v.object({
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error']),
        token: v.object({
          data_request_url: v.string(),
          expires_at: v.string(),
          id: v.string(),
          secret: v.string(),
        }),
      }),
    ),
  getFolders: oc
    .route({
      method: 'GET',
      path: '/folders/',
      tags: ['PDF'],
      summary: 'Get a list of all folders',
      successDescription: 'enumerate all folders',
    })
    .input(v.object({ parent_folder_id: v.optional(v.string()) }))
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.string(),
            name: v.string(),
            parent_folder_id: v.nullable(v.string()),
            path: v.string(),
          }),
        ),
      ),
    ),
  postFolders: oc
    .route({
      method: 'POST',
      path: '/folders/',
      tags: ['PDF'],
      summary: 'Create a folder',
      successDescription: 'folder created inside another folder',
    })
    .input(
      v.pipe(
        v.object({
          folder: v.object({ name: v.string(), parent_folder_id: v.optional(v.string()) }),
        }),
        v.metadata({ examples: [{ folder: { name: 'Folder 3' } }] }),
      ),
    )
    .output(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          parent_folder_id: v.nullable(v.string()),
          path: v.string(),
        }),
      ),
    ),
  deleteFoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/folders/{folder_id}',
      tags: ['PDF'],
      summary: 'Delete a folder',
      successDescription: 'folder is empty',
    })
    .input(v.object({ folder_id: v.string() }))
    .output(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          parent_folder_id: v.nullable(v.string()),
          path: v.string(),
        }),
      ),
    ),
  postFoldersFolderIdMove: oc
    .route({
      method: 'POST',
      path: '/folders/{folder_id}/move',
      tags: ['PDF'],
      summary: 'Move a folder',
      successDescription: 'move to root folder',
    })
    .input(v.object({ folder_id: v.string(), parent_folder_id: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          parent_folder_id: v.nullable(v.string()),
          path: v.string(),
        }),
      ),
    ),
  postFoldersFolderIdRename: oc
    .route({
      method: 'POST',
      path: '/folders/{folder_id}/rename',
      tags: ['PDF'],
      summary: 'Rename a folder',
      successDescription: 'successful rename',
    })
    .input(v.object({ folder_id: v.string(), name: v.string() })),
  getSubmissions: oc
    .route({
      method: 'GET',
      path: '/submissions',
      tags: ['PDF'],
      summary: 'List all submissions',
      successDescription: 'listing submissions',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        created_after: v.optional(v.string()),
        created_before: v.optional(v.string()),
        type: v.optional(v.string()),
        include_data: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.object({
        limit: v.number(),
        next_cursor: v.nullable(v.string()),
        submissions: v.array(SubmissionSchema),
      }),
    ),
  postSubmissionsBatches: oc
    .route({
      method: 'POST',
      path: '/submissions/batches',
      tags: ['PDF'],
      summary: 'Generates multiple PDFs',
      successDescription: 'some PDFs with invalid data',
    })
    .input(
      v.pipe(
        v.object({
          metadata: v.optional(v.object({})),
          submissions: v.array(
            v.object({
              css: v.optional(v.string()),
              data: v.object({}),
              html: v.optional(v.string()),
              metadata: v.optional(v.object({})),
              template_id: v.nullable(v.string()),
              test: v.optional(v.boolean()),
            }),
          ),
          template_id: v.optional(v.nullable(v.string())),
          test: v.optional(v.boolean()),
        }),
        v.metadata({
          examples: [
            {
              metadata: { job_id: 54321 },
              submissions: [
                {
                  data: { first_name: 'Johnny', last_name: 'Smith' },
                  metadata: { submission_number: 1 },
                  template_id: 'tpl_000000000000000001',
                  test: false,
                },
                {
                  data: { first_name: 'Jane', last_name: 'Doe' },
                  metadata: { submission_number: 2 },
                  template_id: 'tpl_000000000000000001',
                },
              ],
              template_id: null,
              test: true,
            },
          ],
        }),
      ),
    )
    .output(
      v.object({
        error: v.optional(v.string()),
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error']),
        submission_batch: v.object({
          completion_percentage: v.pipe(v.number(), v.integer()),
          error_count: v.pipe(v.number(), v.integer()),
          id: v.string(),
          metadata: v.object({}),
          pending_count: v.pipe(v.number(), v.integer()),
          processed_at: v.nullable(v.string()),
          state: v.picklist(['pending', 'processed', 'error']),
          submissions: v.optional(v.array(SubmissionSchema)),
          total_count: v.pipe(v.number(), v.integer()),
        }),
        submissions: v.array(
          v.object({
            errors: v.optional(v.array(v.string())),
            status: v.picklist(['success', 'error', 'valid_but_not_saved']),
            submission: v.optional(SubmissionSchema),
          }),
        ),
      }),
    ),
  getSubmissionsBatchesSubmissionBatchId: oc
    .route({
      method: 'GET',
      path: '/submissions/batches/{submission_batch_id}',
      tags: ['PDF'],
      summary: 'Check the status of a submission batch job',
      successDescription: 'processed submission batch found',
    })
    .input(
      v.object({
        submission_batch_id: v.string(),
        include_submissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.object({
        completion_percentage: v.pipe(v.number(), v.integer()),
        error_count: v.pipe(v.number(), v.integer()),
        id: v.string(),
        metadata: v.object({}),
        pending_count: v.pipe(v.number(), v.integer()),
        processed_at: v.nullable(v.string()),
        state: v.picklist(['pending', 'processed', 'error']),
        submissions: v.optional(v.array(SubmissionSchema)),
        total_count: v.pipe(v.number(), v.integer()),
      }),
    ),
  getSubmissionsSubmissionId: oc
    .route({
      method: 'GET',
      path: '/submissions/{submission_id}',
      tags: ['PDF'],
      summary: 'Check the status of a PDF',
      successDescription: 'processed submission found',
    })
    .input(
      v.object({
        submission_id: v.string(),
        include_data: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(SubmissionSchema),
  deleteSubmissionsSubmissionId: oc
    .route({
      method: 'DELETE',
      path: '/submissions/{submission_id}',
      tags: ['PDF'],
      summary: 'Expire a PDF submission',
      successDescription: 'submission was expired',
    })
    .input(v.object({ submission_id: v.string() }))
    .output(SubmissionSchema),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['PDF'],
      summary: 'Get a list of all templates',
      successDescription: 'enumerate all templates',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        parent_folder_id: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          allow_additional_properties: v.boolean(),
          description: v.nullable(v.string()),
          document_url: v.nullable(v.string()),
          editable_submissions: v.boolean(),
          expiration_interval: v.picklist(['minutes', 'hours', 'days']),
          expire_after: v.number(),
          expire_submissions: v.boolean(),
          id: v.string(),
          locked: v.boolean(),
          name: v.nullable(v.string()),
          page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
          parent_folder_id: v.nullable(v.string()),
          path: v.string(),
          permanent_document_url: v.nullable(v.string()),
          public_submissions: v.boolean(),
          public_web_form: v.boolean(),
          redirect_url: v.nullable(v.string()),
          slack_webhook_url: v.nullable(v.string()),
          template_type: v.string(),
          webhook_url: v.nullable(v.string()),
        }),
      ),
    ),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['PDF'],
      summary: 'Create a new PDF template with a form POST file upload',
      successStatus: 201,
      successDescription: 'returns a pending template',
    })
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
    ),
  getTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/templates/{template_id}',
      tags: ['PDF'],
      summary: 'Check the status of an uploaded template',
      successDescription: 'template found',
    })
    .input(v.object({ template_id: v.string() }))
    .output(
      v.object({
        allow_additional_properties: v.boolean(),
        description: v.nullable(v.string()),
        document_url: v.nullable(v.string()),
        editable_submissions: v.boolean(),
        expiration_interval: v.picklist(['minutes', 'hours', 'days']),
        expire_after: v.number(),
        expire_submissions: v.boolean(),
        id: v.string(),
        locked: v.boolean(),
        name: v.nullable(v.string()),
        page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
        parent_folder_id: v.nullable(v.string()),
        path: v.string(),
        permanent_document_url: v.nullable(v.string()),
        public_submissions: v.boolean(),
        public_web_form: v.boolean(),
        redirect_url: v.nullable(v.string()),
        slack_webhook_url: v.nullable(v.string()),
        template_type: v.string(),
        webhook_url: v.nullable(v.string()),
      }),
    ),
  putTemplatesTemplateId: oc
    .route({
      method: 'PUT',
      path: '/templates/{template_id}',
      tags: ['PDF'],
      summary: 'Update a Template',
      successDescription: 'update template success',
    })
    .input(
      v.object({
        template_id: v.string(),
        template: v.partial(
          v.object({
            allow_additional_properties: v.boolean(),
            description: v.nullable(v.string()),
            editable_submissions: v.boolean(),
            expiration_interval: v.picklist(['minutes', 'hours', 'days']),
            expire_after: v.number(),
            expire_submissions: v.boolean(),
            footer_html: v.nullable(v.string()),
            header_html: v.nullable(v.string()),
            html: v.nullable(v.string()),
            name: v.nullable(v.string()),
            public_submissions: v.boolean(),
            public_web_form: v.boolean(),
            redirect_url: v.nullable(v.string()),
            scss: v.nullable(v.string()),
            slack_webhook_url: v.nullable(v.string()),
            webhook_url: v.nullable(v.string()),
          }),
        ),
      }),
    )
    .output(
      v.object({
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error']),
      }),
    ),
  putTemplatesTemplateIdAddFields: oc
    .route({
      method: 'PUT',
      path: '/templates/{template_id}/add_fields',
      tags: ['PDF'],
      summary: 'Add new fields to a Template',
      successDescription: 'add fields success',
    })
    .input(
      v.object({
        template_id: v.string(),
        fields: v.array(
          v.strictObject({
            alignment: v.optional(v.picklist(['left', 'center', 'right'])),
            autoCalculateMaxLength: v.optional(v.boolean()),
            backgroundColor: v.optional(v.string()),
            backgroundColorFieldName: v.optional(v.string()),
            backgroundColorFieldRequired: v.optional(v.boolean()),
            barcodeSymbology: v.optional(v.string()),
            bold: v.optional(v.boolean()),
            characterSpacing: v.optional(v.number()),
            checkCharacter: v.optional(
              v.picklist(['&#10003;', '&#10004;', '&#10006;', '&#10007;', '&#10008;']),
            ),
            checkColor: v.optional(v.string()),
            checkColorFieldName: v.optional(v.string()),
            checkColorFieldRequired: v.optional(v.boolean()),
            color: v.optional(v.string()),
            colorFieldName: v.optional(v.string()),
            colorFieldRequired: v.optional(v.boolean()),
            comb: v.optional(v.boolean()),
            combNumberOfCells: v.optional(v.pipe(v.number(), v.minValue(0))),
            combValueOffset: v.optional(v.number()),
            combinedFieldFormat: v.optional(v.string()),
            combinedFieldNames: v.optional(v.string()),
            combinedFieldSeparator: v.optional(v.string()),
            combinedFieldType: v.optional(v.string()),
            condition: v.optional(v.string()),
            currency: v.optional(v.boolean()),
            dateTimeFormat: v.optional(v.string()),
            decimalPlaces: v.optional(v.pipe(v.number(), v.minValue(0))),
            default: v.optional(v.string()),
            description: v.optional(v.string()),
            displayType: v.optional(
              v.picklist(['text', 'check', 'qrcode', 'barcode', 'image', 'shape']),
            ),
            exclusiveMaximum: v.optional(v.boolean()),
            exclusiveMinimum: v.optional(v.boolean()),
            falseText: v.optional(v.string()),
            fontSize: v.optional(v.pipe(v.number(), v.minValue(0))),
            height: v.optional(v.pipe(v.number(), v.minValue(0))),
            hidden: v.optional(v.boolean()),
            id: v.optional(v.pipe(v.number(), v.minValue(0))),
            imageGravity: v.optional(
              v.picklist([
                'NorthWest',
                'North',
                'NorthEast',
                'West',
                'Center',
                'East',
                'SouthWest',
                'South',
                'SouthEast',
              ]),
            ),
            imageScaleType: v.optional(v.picklist(['fit', 'fill', 'stretch'])),
            includeTime: v.optional(v.boolean()),
            integer: v.optional(v.boolean()),
            invertBooleanCondition: v.optional(v.boolean()),
            maxLength: v.optional(v.number()),
            maximum: v.optional(v.number()),
            metadata: v.optional(v.string()),
            minLength: v.optional(v.number()),
            minimum: v.optional(v.number()),
            multiline: v.optional(v.boolean()),
            multilineLines: v.optional(v.pipe(v.number(), v.minValue(0))),
            name: v.string(),
            numberConditionRangeExclusiveMax: v.optional(v.boolean()),
            numberConditionRangeExclusiveMin: v.optional(v.boolean()),
            numberConditionRangeMax: v.optional(v.number()),
            numberConditionRangeMin: v.optional(v.number()),
            numberConditionType: v.optional(
              v.picklist(['equals', 'range', 'gte', 'gt', 'lte', 'lt']),
            ),
            opacity: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            optionList: v.optional(v.string()),
            overflow: v.optional(v.picklist(['shrink_to_fit', 'truncate'])),
            page: v.pipe(v.number(), v.minValue(1)),
            placeholder: v.optional(v.string()),
            qrcodeColor: v.optional(v.string()),
            qrcodeColorFieldName: v.optional(v.string()),
            qrcodeColorFieldRequired: v.optional(v.boolean()),
            required: v.optional(v.boolean()),
            rotation: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(360))),
            shapeBorderColor: v.optional(v.string()),
            shapeBorderColorFieldName: v.optional(v.string()),
            shapeBorderColorFieldRequired: v.optional(v.boolean()),
            shapeBorderWidth: v.optional(v.pipe(v.number(), v.minValue(0))),
            shapeFillColor: v.optional(v.string()),
            shapeFillColorFieldName: v.optional(v.string()),
            shapeFillColorFieldRequired: v.optional(v.boolean()),
            shapeType: v.optional(v.picklist(['square', 'rectangle', 'circle', 'ellipse'])),
            signatureAllowDraw: v.optional(v.boolean()),
            signatureAllowType: v.optional(v.boolean()),
            static: v.optional(v.boolean()),
            strikethrough: v.optional(v.boolean()),
            stringConditionType: v.optional(
              v.picklist(['equals', 'contains', 'starts_with', 'ends_with', 'regex']),
            ),
            title: v.optional(v.string()),
            trueText: v.optional(v.string()),
            type: v.optional(
              v.picklist([
                'string',
                'number',
                'boolean',
                'date',
                'address',
                'country',
                'email',
                'url',
                'image',
                'signature',
                'barcode',
                'combined',
              ]),
            ),
            typeface: v.optional(v.string()),
            uppercase: v.optional(v.boolean()),
            vAlignment: v.optional(v.picklist(['bottom', 'center', 'top'])),
            width: v.optional(v.pipe(v.number(), v.minValue(0))),
            x: v.optional(v.pipe(v.number(), v.minValue(0))),
            y: v.optional(v.pipe(v.number(), v.minValue(0))),
          }),
        ),
      }),
    )
    .output(
      v.object({
        errors: v.optional(v.array(v.string())),
        new_field_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        status: v.picklist(['success', 'error']),
      }),
    ),
  postTemplatesTemplateIdCopy: oc
    .route({
      method: 'POST',
      path: '/templates/{template_id}/copy',
      tags: ['PDF'],
      summary: 'Copy a Template',
      successDescription: 'copy template success',
    })
    .input(
      v.object({
        template_id: v.string(),
        name: v.optional(v.string()),
        parent_folder_id: v.string(),
      }),
    )
    .output(
      v.object({
        allow_additional_properties: v.boolean(),
        description: v.nullable(v.string()),
        document_url: v.nullable(v.string()),
        editable_submissions: v.boolean(),
        expiration_interval: v.picklist(['minutes', 'hours', 'days']),
        expire_after: v.number(),
        expire_submissions: v.boolean(),
        id: v.string(),
        locked: v.boolean(),
        name: v.nullable(v.string()),
        page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
        parent_folder_id: v.nullable(v.string()),
        path: v.string(),
        permanent_document_url: v.nullable(v.string()),
        public_submissions: v.boolean(),
        public_web_form: v.boolean(),
        redirect_url: v.nullable(v.string()),
        slack_webhook_url: v.nullable(v.string()),
        template_type: v.string(),
        webhook_url: v.nullable(v.string()),
      }),
    ),
  postTemplatesTemplateIdMove: oc
    .route({
      method: 'POST',
      path: '/templates/{template_id}/move',
      tags: ['PDF'],
      summary: 'Move Template to folder',
      successDescription: 'move template success',
    })
    .input(v.object({ template_id: v.string(), parent_folder_id: v.string() }))
    .output(
      v.object({
        allow_additional_properties: v.boolean(),
        description: v.nullable(v.string()),
        document_url: v.nullable(v.string()),
        editable_submissions: v.boolean(),
        expiration_interval: v.picklist(['minutes', 'hours', 'days']),
        expire_after: v.number(),
        expire_submissions: v.boolean(),
        id: v.string(),
        locked: v.boolean(),
        name: v.nullable(v.string()),
        page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
        parent_folder_id: v.nullable(v.string()),
        path: v.string(),
        permanent_document_url: v.nullable(v.string()),
        public_submissions: v.boolean(),
        public_web_form: v.boolean(),
        redirect_url: v.nullable(v.string()),
        slack_webhook_url: v.nullable(v.string()),
        template_type: v.string(),
        webhook_url: v.nullable(v.string()),
      }),
    ),
  getTemplatesTemplateIdSchema: oc
    .route({
      method: 'GET',
      path: '/templates/{template_id}/schema',
      tags: ['PDF'],
      summary: 'Fetch the JSON schema for a template',
      successDescription: 'template found',
    })
    .input(v.object({ template_id: v.string() }))
    .output(
      v.strictObject({
        $schema: v.optional(v.pipe(v.string(), v.url())),
        additionalProperties: v.optional(v.boolean()),
        definitions: v.optional(v.object({}), {}),
        description: v.optional(v.string()),
        id: v.optional(v.string()),
        properties: v.optional(v.object({})),
        required: v.optional(v.array(v.any())),
        title: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    ),
  getTemplatesTemplateIdSubmissions: oc
    .route({
      method: 'GET',
      path: '/templates/{template_id}/submissions',
      tags: ['PDF'],
      summary: 'List all submissions for a given template',
      successDescription: 'listing submissions',
    })
    .input(
      v.object({
        template_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        created_after: v.optional(v.string()),
        created_before: v.optional(v.string()),
        type: v.optional(v.string()),
        include_data: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.object({
        limit: v.number(),
        next_cursor: v.nullable(v.string()),
        submissions: v.array(SubmissionSchema),
      }),
    ),
  postTemplatesTemplateIdSubmissions: oc
    .route({
      method: 'POST',
      path: '/templates/{template_id}/submissions',
      tags: ['PDF'],
      summary: 'Generates a new PDF',
      successStatus: 201,
      successDescription: 'submission created',
    })
    .input(
      v.object({
        template_id: v.string(),
        css: v.optional(v.string()),
        data: v.object({}),
        data_requests: v.optional(
          v.array(
            v.object({
              auth_phone_number_hash: v.optional(v.nullable(v.string())),
              auth_provider: v.optional(v.nullable(v.string())),
              auth_second_factor_type: v.optional(
                v.picklist([
                  'none',
                  'phone_number',
                  'totp',
                  'mobile_push',
                  'security_key',
                  'fingerprint',
                ]),
              ),
              auth_session_id_hash: v.optional(v.nullable(v.string())),
              auth_session_started_at: v.optional(v.nullable(v.string())),
              auth_type: v.picklist([
                'none',
                'password',
                'oauth',
                'email_link',
                'phone_number',
                'ldap',
                'saml',
              ]),
              auth_user_id_hash: v.optional(v.nullable(v.string())),
              auth_username_hash: v.optional(v.nullable(v.string())),
              email: v.nullable(v.string()),
              fields: v.optional(v.nullable(v.array(v.string()))),
              metadata: v.optional(v.object({})),
              name: v.optional(v.nullable(v.string())),
              order: v.optional(v.pipe(v.number(), v.integer())),
            }),
          ),
        ),
        expires_in: v.optional(v.pipe(v.number(), v.integer())),
        field_overrides: v.optional(v.object({})),
        html: v.optional(v.string()),
        metadata: v.optional(v.object({})),
        password: v.optional(v.string()),
        test: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        errors: v.optional(v.array(v.string())),
        status: v.picklist(['success', 'error']),
        submission: SubmissionSchema,
      }),
    ),
  postTemplatesTemplateIdSubmissionsBatch: oc
    .route({
      method: 'POST',
      path: '/templates/{template_id}/submissions/batch',
      tags: ['PDF'],
      summary: 'Generates multiple PDFs',
      successStatus: 201,
      successDescription: 'submissions created',
    })
    .input(
      v.object({
        template_id: v.string(),
        css: v.optional(v.string()),
        data: v.object({}),
        data_requests: v.optional(
          v.array(
            v.object({
              auth_phone_number_hash: v.optional(v.nullable(v.string())),
              auth_provider: v.optional(v.nullable(v.string())),
              auth_second_factor_type: v.optional(
                v.picklist([
                  'none',
                  'phone_number',
                  'totp',
                  'mobile_push',
                  'security_key',
                  'fingerprint',
                ]),
              ),
              auth_session_id_hash: v.optional(v.nullable(v.string())),
              auth_session_started_at: v.optional(v.nullable(v.string())),
              auth_type: v.picklist([
                'none',
                'password',
                'oauth',
                'email_link',
                'phone_number',
                'ldap',
                'saml',
              ]),
              auth_user_id_hash: v.optional(v.nullable(v.string())),
              auth_username_hash: v.optional(v.nullable(v.string())),
              email: v.nullable(v.string()),
              fields: v.optional(v.nullable(v.array(v.string()))),
              metadata: v.optional(v.object({})),
              name: v.optional(v.nullable(v.string())),
              order: v.optional(v.pipe(v.number(), v.integer())),
            }),
          ),
        ),
        html: v.optional(v.string()),
        metadata: v.optional(v.object({})),
        test: v.optional(v.boolean()),
      }),
    )
    .output(
      v.array(
        v.object({
          errors: v.optional(v.array(v.string())),
          status: v.picklist(['success', 'error']),
          submission: SubmissionSchema,
        }),
      ),
    ),
  getTemplatesTemplateIdFullTrue: oc
    .route({
      method: 'GET',
      path: '/templates/{template_id}?full=true',
      tags: ['PDF'],
      summary: 'Fetch the full template attributes',
      successDescription: 'template found',
    })
    .input(v.object({ template_id: v.string() }))
    .output(
      v.object({
        allow_additional_properties: v.boolean(),
        defaults: v.object({
          color: v.nullable(v.string()),
          fontSize: v.number(),
          typeface: v.string(),
        }),
        demo: v.boolean(),
        description: v.nullable(v.string()),
        document_filename: v.nullable(v.string()),
        document_md5: v.nullable(v.string()),
        document_parse_error: v.boolean(),
        document_processed: v.boolean(),
        document_state: v.string(),
        document_url: v.nullable(v.string()),
        editable_submissions: v.boolean(),
        embed_domains: v.nullable(v.array(v.string())),
        encrypt_pdfs: v.boolean(),
        encrypt_pdfs_password: v.nullable(v.string()),
        expiration_interval: v.picklist(['minutes', 'hours', 'days']),
        expire_after: v.number(),
        expire_submissions: v.boolean(),
        field_order: v.array(v.array(v.number())),
        fields: v.object({}),
        first_template: v.boolean(),
        footer_html: v.nullable(v.string()),
        header_html: v.nullable(v.string()),
        html: v.nullable(v.string()),
        id: v.string(),
        locked: v.boolean(),
        name: v.nullable(v.string()),
        page_count: v.number(),
        page_dimensions: v.nullable(v.array(v.pipe(v.array(v.number()), v.length(2)))),
        parent_folder_id: v.nullable(v.string()),
        path: v.string(),
        permanent_document_url: v.nullable(v.string()),
        public_submissions: v.boolean(),
        public_web_form: v.boolean(),
        redirect_url: v.nullable(v.string()),
        scss: v.nullable(v.string()),
        shared_field_data: v.object({}),
        slack_webhook_url: v.nullable(v.string()),
        template_type: v.string(),
        webhook_url: v.nullable(v.string()),
      }),
    ),
  postTemplatesDescCachedUpload: oc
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
    ),
  postTemplatesDescHtml: oc
    .route({
      method: 'POST',
      path: '/templates?desc=html',
      tags: ['PDF'],
      summary: 'Create a new HTML template',
      successStatus: 201,
      successDescription: 'returns a created template',
    })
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
    ),
  getUploadsPresign: oc
    .route({
      method: 'GET',
      path: '/uploads/presign',
      tags: ['PDF'],
      summary: 'Get a presigned URL so that you can upload a file to our AWS S3 bucket',
      successDescription: 'presign URL generated',
    })
    .output(
      v.strictObject({
        fields: v.strictObject({
          key: v.string(),
          policy: v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-date': v.string(),
          'x-amz-signature': v.string(),
        }),
        headers: v.object({}),
        method: v.optional(v.literal('post')),
        url: v.string(),
      }),
    ),
}
