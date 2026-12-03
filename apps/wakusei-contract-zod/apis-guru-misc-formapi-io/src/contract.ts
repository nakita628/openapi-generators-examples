import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.object({ status: z.literal('success') })),
  getCombinedSubmissions: oc
    .route({
      method: 'GET',
      path: '/combined_submissions',
      tags: ['PDF'],
      summary: 'Get a list of all combined submissions',
      successDescription: 'enumerate all combined submissions',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
          download_url: z.string().nullable().exactOptional(),
          error_message: z.string().nullable().exactOptional(),
          expired: z.boolean(),
          expires_at: z.string().nullable().exactOptional(),
          expires_in: z.int().nullable().exactOptional(),
          id: z.string(),
          metadata: z.object({}).exactOptional(),
          password: z.string().nullable().exactOptional(),
          pdf_hash: z.string().nullable().exactOptional(),
          source_pdfs: z.array(
            z.xor([
              z.strictObject({
                id: z.string(),
                type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              z.strictObject({ type: z.literal('url'), url: z.url() }),
            ]),
          ),
          state: z.enum(['pending', 'processed', 'error']),
          submission_ids: z.array(z.string()),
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
      z
        .object({
          expires_in: z.int().exactOptional(),
          metadata: z.object({}).exactOptional(),
          password: z.string().exactOptional(),
          submission_ids: z.array(z.string()),
          test: z.boolean().exactOptional(),
        })
        .meta({
          examples: [
            {
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
              password: 'p@ssword',
              submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
            },
          ],
        }),
    )
    .output(
      z.object({
        combined_submission: z.object({
          actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
          download_url: z.string().nullable().exactOptional(),
          error_message: z.string().nullable().exactOptional(),
          expired: z.boolean(),
          expires_at: z.string().nullable().exactOptional(),
          expires_in: z.int().nullable().exactOptional(),
          id: z.string(),
          metadata: z.object({}).exactOptional(),
          password: z.string().nullable().exactOptional(),
          pdf_hash: z.string().nullable().exactOptional(),
          source_pdfs: z.array(
            z.xor([
              z.strictObject({
                id: z.string(),
                type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              z.strictObject({ type: z.literal('url'), url: z.url() }),
            ]),
          ),
          state: z.enum(['pending', 'processed', 'error']),
          submission_ids: z.array(z.string()),
        }),
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error']),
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
    .input(z.object({ combined_submission_id: z.string() }))
    .output(
      z.object({
        actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
        download_url: z.string().nullable().exactOptional(),
        error_message: z.string().nullable().exactOptional(),
        expired: z.boolean(),
        expires_at: z.string().nullable().exactOptional(),
        expires_in: z.int().nullable().exactOptional(),
        id: z.string(),
        metadata: z.object({}).exactOptional(),
        password: z.string().nullable().exactOptional(),
        pdf_hash: z.string().nullable().exactOptional(),
        source_pdfs: z.array(
          z.xor([
            z.strictObject({
              id: z.string(),
              type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            z.strictObject({ type: z.literal('url'), url: z.url() }),
          ]),
        ),
        state: z.enum(['pending', 'processed', 'error']),
        submission_ids: z.array(z.string()),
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
    .input(z.object({ combined_submission_id: z.string() }))
    .output(
      z.object({
        actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
        download_url: z.string().nullable().exactOptional(),
        error_message: z.string().nullable().exactOptional(),
        expired: z.boolean(),
        expires_at: z.string().nullable().exactOptional(),
        expires_in: z.int().nullable().exactOptional(),
        id: z.string(),
        metadata: z.object({}).exactOptional(),
        password: z.string().nullable().exactOptional(),
        pdf_hash: z.string().nullable().exactOptional(),
        source_pdfs: z.array(
          z.xor([
            z.strictObject({
              id: z.string(),
              type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            z.strictObject({ type: z.literal('url'), url: z.url() }),
          ]),
        ),
        state: z.enum(['pending', 'processed', 'error']),
        submission_ids: z.array(z.string()),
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
      z
        .strictObject({
          delete_custom_files: z.boolean().exactOptional(),
          expires_in: z.int().exactOptional(),
          metadata: z.object({}).exactOptional(),
          password: z.string().exactOptional(),
          source_pdfs: z.array(
            z.xor([
              z.strictObject({
                id: z.string(),
                type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              z.strictObject({ type: z.literal('url'), url: z.url() }),
            ]),
          ),
          test: z.boolean().exactOptional(),
        })
        .meta({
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
    )
    .output(
      z.object({
        combined_submission: z.object({
          actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
          download_url: z.string().nullable().exactOptional(),
          error_message: z.string().nullable().exactOptional(),
          expired: z.boolean(),
          expires_at: z.string().nullable().exactOptional(),
          expires_in: z.int().nullable().exactOptional(),
          id: z.string(),
          metadata: z.object({}).exactOptional(),
          password: z.string().nullable().exactOptional(),
          pdf_hash: z.string().nullable().exactOptional(),
          source_pdfs: z.array(
            z.xor([
              z.strictObject({
                id: z.string(),
                type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              z.strictObject({ type: z.literal('url'), url: z.url() }),
            ]),
          ),
          state: z.enum(['pending', 'processed', 'error']),
          submission_ids: z.array(z.string()),
        }),
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error']),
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
      z
        .strictObject({ cache_id: z.string().min(1) })
        .meta({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
    )
    .output(
      z.object({
        custom_file: z.strictObject({ id: z.string(), url: z.string() }),
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error']),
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
    .input(z.object({ data_request_id: z.string() }))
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
      z.object({
        data_request_id: z.string(),
        auth_phone_number_hash: z.string().nullable().exactOptional(),
        auth_provider: z.string().nullable().exactOptional(),
        auth_second_factor_type: z
          .enum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'])
          .exactOptional(),
        auth_session_id_hash: z.string().nullable().exactOptional(),
        auth_session_started_at: z.string().nullable().exactOptional(),
        auth_type: z
          .enum(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml'])
          .exactOptional(),
        auth_user_id_hash: z.string().nullable().exactOptional(),
        auth_username_hash: z.string().nullable().exactOptional(),
        email: z.string().nullable().exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().nullable().exactOptional(),
        order: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        data_request: SubmissionDataRequestSchema,
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error']),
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
    .input(z.object({ data_request_id: z.string() }))
    .output(
      z.object({
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error']),
        token: z.object({
          data_request_url: z.string(),
          expires_at: z.string(),
          id: z.string(),
          secret: z.string(),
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
    .input(z.object({ parent_folder_id: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          parent_folder_id: z.string().nullable().exactOptional(),
          path: z.string().exactOptional(),
        }),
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
      z
        .object({
          folder: z.object({ name: z.string(), parent_folder_id: z.string().exactOptional() }),
        })
        .meta({ examples: [{ folder: { name: 'Folder 3' } }] }),
    )
    .output(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        parent_folder_id: z.string().nullable().exactOptional(),
        path: z.string().exactOptional(),
      }),
    ),
  deleteFoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/folders/{folder_id}',
      tags: ['PDF'],
      summary: 'Delete a folder',
      successDescription: 'folder is empty',
    })
    .input(z.object({ folder_id: z.string() }))
    .output(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        parent_folder_id: z.string().nullable().exactOptional(),
        path: z.string().exactOptional(),
      }),
    ),
  postFoldersFolderIdMove: oc
    .route({
      method: 'POST',
      path: '/folders/{folder_id}/move',
      tags: ['PDF'],
      summary: 'Move a folder',
      successDescription: 'move to root folder',
    })
    .input(z.object({ folder_id: z.string(), parent_folder_id: z.string().exactOptional() }))
    .output(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        parent_folder_id: z.string().nullable().exactOptional(),
        path: z.string().exactOptional(),
      }),
    ),
  postFoldersFolderIdRename: oc
    .route({
      method: 'POST',
      path: '/folders/{folder_id}/rename',
      tags: ['PDF'],
      summary: 'Rename a folder',
      successDescription: 'successful rename',
    })
    .input(z.object({ folder_id: z.string(), name: z.string() })),
  getSubmissions: oc
    .route({
      method: 'GET',
      path: '/submissions',
      tags: ['PDF'],
      summary: 'List all submissions',
      successDescription: 'listing submissions',
    })
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        created_after: z.string().exactOptional(),
        created_before: z.string().exactOptional(),
        type: z.string().exactOptional(),
        include_data: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        limit: z.number(),
        next_cursor: z.string().nullable(),
        submissions: z.array(SubmissionSchema),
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
      z
        .object({
          metadata: z.object({}).exactOptional(),
          submissions: z.array(
            z.object({
              css: z.string().exactOptional(),
              data: z.object({}),
              html: z.string().exactOptional(),
              metadata: z.object({}).exactOptional(),
              template_id: z.string().nullable(),
              test: z.boolean().exactOptional(),
            }),
          ),
          template_id: z.string().nullable().exactOptional(),
          test: z.boolean().exactOptional(),
        })
        .meta({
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
    )
    .output(
      z.object({
        error: z.string().exactOptional(),
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error']),
        submission_batch: z.object({
          completion_percentage: z.int(),
          error_count: z.int(),
          id: z.string(),
          metadata: z.object({}),
          pending_count: z.int(),
          processed_at: z.string().nullable(),
          state: z.enum(['pending', 'processed', 'error']),
          submissions: z.array(SubmissionSchema).exactOptional(),
          total_count: z.int(),
        }),
        submissions: z.array(
          z.object({
            errors: z.array(z.string()).exactOptional(),
            status: z.enum(['success', 'error', 'valid_but_not_saved']),
            submission: SubmissionSchema.exactOptional(),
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
      z.object({
        submission_batch_id: z.string(),
        include_submissions: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        completion_percentage: z.int(),
        error_count: z.int(),
        id: z.string(),
        metadata: z.object({}),
        pending_count: z.int(),
        processed_at: z.string().nullable(),
        state: z.enum(['pending', 'processed', 'error']),
        submissions: z.array(SubmissionSchema).exactOptional(),
        total_count: z.int(),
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
    .input(z.object({ submission_id: z.string(), include_data: z.stringbool().exactOptional() }))
    .output(SubmissionSchema),
  deleteSubmissionsSubmissionId: oc
    .route({
      method: 'DELETE',
      path: '/submissions/{submission_id}',
      tags: ['PDF'],
      summary: 'Expire a PDF submission',
      successDescription: 'submission was expired',
    })
    .input(z.object({ submission_id: z.string() }))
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
      z.object({
        query: z.string().exactOptional(),
        parent_folder_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          allow_additional_properties: z.boolean(),
          description: z.string().nullable(),
          document_url: z.string().nullable(),
          editable_submissions: z.boolean(),
          expiration_interval: z.enum(['minutes', 'hours', 'days']),
          expire_after: z.number(),
          expire_submissions: z.boolean(),
          id: z.string(),
          locked: z.boolean(),
          name: z.string().nullable(),
          page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
          parent_folder_id: z.string().nullable(),
          path: z.string(),
          permanent_document_url: z.string().nullable(),
          public_submissions: z.boolean(),
          public_web_form: z.boolean(),
          redirect_url: z.string().nullable(),
          slack_webhook_url: z.string().nullable(),
          template_type: z.string(),
          webhook_url: z.string().nullable(),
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
    ),
  getTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/templates/{template_id}',
      tags: ['PDF'],
      summary: 'Check the status of an uploaded template',
      successDescription: 'template found',
    })
    .input(z.object({ template_id: z.string() }))
    .output(
      z.object({
        allow_additional_properties: z.boolean(),
        description: z.string().nullable(),
        document_url: z.string().nullable(),
        editable_submissions: z.boolean(),
        expiration_interval: z.enum(['minutes', 'hours', 'days']),
        expire_after: z.number(),
        expire_submissions: z.boolean(),
        id: z.string(),
        locked: z.boolean(),
        name: z.string().nullable(),
        page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
        parent_folder_id: z.string().nullable(),
        path: z.string(),
        permanent_document_url: z.string().nullable(),
        public_submissions: z.boolean(),
        public_web_form: z.boolean(),
        redirect_url: z.string().nullable(),
        slack_webhook_url: z.string().nullable(),
        template_type: z.string(),
        webhook_url: z.string().nullable(),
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
      z.object({
        template_id: z.string(),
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
          name: z.string().nullable().exactOptional(),
          public_submissions: z.boolean().exactOptional(),
          public_web_form: z.boolean().exactOptional(),
          redirect_url: z.string().nullable().exactOptional(),
          scss: z.string().nullable().exactOptional(),
          slack_webhook_url: z.string().nullable().exactOptional(),
          webhook_url: z.string().nullable().exactOptional(),
        }),
      }),
    )
    .output(
      z.object({
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error']),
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
      z.object({
        template_id: z.string(),
        fields: z.array(
          z.strictObject({
            alignment: z.enum(['left', 'center', 'right']).exactOptional(),
            autoCalculateMaxLength: z.boolean().exactOptional(),
            backgroundColor: z.string().exactOptional(),
            backgroundColorFieldName: z.string().exactOptional(),
            backgroundColorFieldRequired: z.boolean().exactOptional(),
            barcodeSymbology: z.string().exactOptional(),
            bold: z.boolean().exactOptional(),
            characterSpacing: z.number().exactOptional(),
            checkCharacter: z
              .enum(['&#10003;', '&#10004;', '&#10006;', '&#10007;', '&#10008;'])
              .exactOptional(),
            checkColor: z.string().exactOptional(),
            checkColorFieldName: z.string().exactOptional(),
            checkColorFieldRequired: z.boolean().exactOptional(),
            color: z.string().exactOptional(),
            colorFieldName: z.string().exactOptional(),
            colorFieldRequired: z.boolean().exactOptional(),
            comb: z.boolean().exactOptional(),
            combNumberOfCells: z.number().min(0).exactOptional(),
            combValueOffset: z.number().exactOptional(),
            combinedFieldFormat: z.string().exactOptional(),
            combinedFieldNames: z.string().exactOptional(),
            combinedFieldSeparator: z.string().exactOptional(),
            combinedFieldType: z.string().exactOptional(),
            condition: z.string().exactOptional(),
            currency: z.boolean().exactOptional(),
            dateTimeFormat: z.string().exactOptional(),
            decimalPlaces: z.number().min(0).exactOptional(),
            default: z.string().exactOptional(),
            description: z.string().exactOptional(),
            displayType: z
              .enum(['text', 'check', 'qrcode', 'barcode', 'image', 'shape'])
              .exactOptional(),
            exclusiveMaximum: z.boolean().exactOptional(),
            exclusiveMinimum: z.boolean().exactOptional(),
            falseText: z.string().exactOptional(),
            fontSize: z.number().min(0).exactOptional(),
            height: z.number().min(0).exactOptional(),
            hidden: z.boolean().exactOptional(),
            id: z.number().min(0).exactOptional(),
            imageGravity: z
              .enum([
                'NorthWest',
                'North',
                'NorthEast',
                'West',
                'Center',
                'East',
                'SouthWest',
                'South',
                'SouthEast',
              ])
              .exactOptional(),
            imageScaleType: z.enum(['fit', 'fill', 'stretch']).exactOptional(),
            includeTime: z.boolean().exactOptional(),
            integer: z.boolean().exactOptional(),
            invertBooleanCondition: z.boolean().exactOptional(),
            maxLength: z.number().exactOptional(),
            maximum: z.number().exactOptional(),
            metadata: z.string().exactOptional(),
            minLength: z.number().exactOptional(),
            minimum: z.number().exactOptional(),
            multiline: z.boolean().exactOptional(),
            multilineLines: z.number().min(0).exactOptional(),
            name: z.string(),
            numberConditionRangeExclusiveMax: z.boolean().exactOptional(),
            numberConditionRangeExclusiveMin: z.boolean().exactOptional(),
            numberConditionRangeMax: z.number().exactOptional(),
            numberConditionRangeMin: z.number().exactOptional(),
            numberConditionType: z
              .enum(['equals', 'range', 'gte', 'gt', 'lte', 'lt'])
              .exactOptional(),
            opacity: z.number().min(0).max(1).exactOptional(),
            optionList: z.string().exactOptional(),
            overflow: z.enum(['shrink_to_fit', 'truncate']).exactOptional(),
            page: z.number().min(1),
            placeholder: z.string().exactOptional(),
            qrcodeColor: z.string().exactOptional(),
            qrcodeColorFieldName: z.string().exactOptional(),
            qrcodeColorFieldRequired: z.boolean().exactOptional(),
            required: z.boolean().exactOptional(),
            rotation: z.number().min(0).max(360).exactOptional(),
            shapeBorderColor: z.string().exactOptional(),
            shapeBorderColorFieldName: z.string().exactOptional(),
            shapeBorderColorFieldRequired: z.boolean().exactOptional(),
            shapeBorderWidth: z.number().min(0).exactOptional(),
            shapeFillColor: z.string().exactOptional(),
            shapeFillColorFieldName: z.string().exactOptional(),
            shapeFillColorFieldRequired: z.boolean().exactOptional(),
            shapeType: z.enum(['square', 'rectangle', 'circle', 'ellipse']).exactOptional(),
            signatureAllowDraw: z.boolean().exactOptional(),
            signatureAllowType: z.boolean().exactOptional(),
            static: z.boolean().exactOptional(),
            strikethrough: z.boolean().exactOptional(),
            stringConditionType: z
              .enum(['equals', 'contains', 'starts_with', 'ends_with', 'regex'])
              .exactOptional(),
            title: z.string().exactOptional(),
            trueText: z.string().exactOptional(),
            type: z
              .enum([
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
              ])
              .exactOptional(),
            typeface: z.string().exactOptional(),
            uppercase: z.boolean().exactOptional(),
            vAlignment: z.enum(['bottom', 'center', 'top']).exactOptional(),
            width: z.number().min(0).exactOptional(),
            x: z.number().min(0).exactOptional(),
            y: z.number().min(0).exactOptional(),
          }),
        ),
      }),
    )
    .output(
      z.object({
        errors: z.array(z.string()).exactOptional(),
        new_field_ids: z.array(z.int()).exactOptional(),
        status: z.enum(['success', 'error']),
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
      z.object({
        template_id: z.string(),
        name: z.string().exactOptional(),
        parent_folder_id: z.string(),
      }),
    )
    .output(
      z.object({
        allow_additional_properties: z.boolean(),
        description: z.string().nullable(),
        document_url: z.string().nullable(),
        editable_submissions: z.boolean(),
        expiration_interval: z.enum(['minutes', 'hours', 'days']),
        expire_after: z.number(),
        expire_submissions: z.boolean(),
        id: z.string(),
        locked: z.boolean(),
        name: z.string().nullable(),
        page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
        parent_folder_id: z.string().nullable(),
        path: z.string(),
        permanent_document_url: z.string().nullable(),
        public_submissions: z.boolean(),
        public_web_form: z.boolean(),
        redirect_url: z.string().nullable(),
        slack_webhook_url: z.string().nullable(),
        template_type: z.string(),
        webhook_url: z.string().nullable(),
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
    .input(z.object({ template_id: z.string(), parent_folder_id: z.string() }))
    .output(
      z.object({
        allow_additional_properties: z.boolean(),
        description: z.string().nullable(),
        document_url: z.string().nullable(),
        editable_submissions: z.boolean(),
        expiration_interval: z.enum(['minutes', 'hours', 'days']),
        expire_after: z.number(),
        expire_submissions: z.boolean(),
        id: z.string(),
        locked: z.boolean(),
        name: z.string().nullable(),
        page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
        parent_folder_id: z.string().nullable(),
        path: z.string(),
        permanent_document_url: z.string().nullable(),
        public_submissions: z.boolean(),
        public_web_form: z.boolean(),
        redirect_url: z.string().nullable(),
        slack_webhook_url: z.string().nullable(),
        template_type: z.string(),
        webhook_url: z.string().nullable(),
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
    .input(z.object({ template_id: z.string() }))
    .output(
      z.strictObject({
        $schema: z.url().exactOptional(),
        additionalProperties: z.boolean().exactOptional(),
        definitions: z.object({}).default({}).exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().exactOptional(),
        properties: z.object({}).exactOptional(),
        required: z.array(z.any()).exactOptional(),
        title: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
      z.object({
        template_id: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        created_after: z.string().exactOptional(),
        created_before: z.string().exactOptional(),
        type: z.string().exactOptional(),
        include_data: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        limit: z.number(),
        next_cursor: z.string().nullable(),
        submissions: z.array(SubmissionSchema),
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
      z.object({
        template_id: z.string(),
        css: z.string().exactOptional(),
        data: z.object({}),
        data_requests: z
          .array(
            z.object({
              auth_phone_number_hash: z.string().nullable().exactOptional(),
              auth_provider: z.string().nullable().exactOptional(),
              auth_second_factor_type: z
                .enum([
                  'none',
                  'phone_number',
                  'totp',
                  'mobile_push',
                  'security_key',
                  'fingerprint',
                ])
                .exactOptional(),
              auth_session_id_hash: z.string().nullable().exactOptional(),
              auth_session_started_at: z.string().nullable().exactOptional(),
              auth_type: z.enum([
                'none',
                'password',
                'oauth',
                'email_link',
                'phone_number',
                'ldap',
                'saml',
              ]),
              auth_user_id_hash: z.string().nullable().exactOptional(),
              auth_username_hash: z.string().nullable().exactOptional(),
              email: z.string().nullable(),
              fields: z.array(z.string()).nullable().exactOptional(),
              metadata: z.object({}).exactOptional(),
              name: z.string().nullable().exactOptional(),
              order: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        expires_in: z.int().exactOptional(),
        field_overrides: z.object({}).exactOptional(),
        html: z.string().exactOptional(),
        metadata: z.object({}).exactOptional(),
        password: z.string().exactOptional(),
        test: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        errors: z.array(z.string()).exactOptional(),
        status: z.enum(['success', 'error']),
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
      z.object({
        template_id: z.string(),
        css: z.string().exactOptional(),
        data: z.object({}),
        data_requests: z
          .array(
            z.object({
              auth_phone_number_hash: z.string().nullable().exactOptional(),
              auth_provider: z.string().nullable().exactOptional(),
              auth_second_factor_type: z
                .enum([
                  'none',
                  'phone_number',
                  'totp',
                  'mobile_push',
                  'security_key',
                  'fingerprint',
                ])
                .exactOptional(),
              auth_session_id_hash: z.string().nullable().exactOptional(),
              auth_session_started_at: z.string().nullable().exactOptional(),
              auth_type: z.enum([
                'none',
                'password',
                'oauth',
                'email_link',
                'phone_number',
                'ldap',
                'saml',
              ]),
              auth_user_id_hash: z.string().nullable().exactOptional(),
              auth_username_hash: z.string().nullable().exactOptional(),
              email: z.string().nullable(),
              fields: z.array(z.string()).nullable().exactOptional(),
              metadata: z.object({}).exactOptional(),
              name: z.string().nullable().exactOptional(),
              order: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        html: z.string().exactOptional(),
        metadata: z.object({}).exactOptional(),
        test: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          errors: z.array(z.string()).exactOptional(),
          status: z.enum(['success', 'error']),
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
    .input(z.object({ template_id: z.string() }))
    .output(
      z.object({
        allow_additional_properties: z.boolean(),
        defaults: z.object({
          color: z.string().nullable(),
          fontSize: z.number(),
          typeface: z.string(),
        }),
        demo: z.boolean(),
        description: z.string().nullable(),
        document_filename: z.string().nullable(),
        document_md5: z.string().nullable(),
        document_parse_error: z.boolean(),
        document_processed: z.boolean(),
        document_state: z.string(),
        document_url: z.string().nullable(),
        editable_submissions: z.boolean(),
        embed_domains: z.array(z.string()).nullable(),
        encrypt_pdfs: z.boolean(),
        encrypt_pdfs_password: z.string().nullable(),
        expiration_interval: z.enum(['minutes', 'hours', 'days']),
        expire_after: z.number(),
        expire_submissions: z.boolean(),
        field_order: z.array(z.array(z.number())),
        fields: z.object({}),
        first_template: z.boolean(),
        footer_html: z.string().nullable(),
        header_html: z.string().nullable(),
        html: z.string().nullable(),
        id: z.string(),
        locked: z.boolean(),
        name: z.string().nullable(),
        page_count: z.number(),
        page_dimensions: z.array(z.array(z.number()).length(2)).nullable(),
        parent_folder_id: z.string().nullable(),
        path: z.string(),
        permanent_document_url: z.string().nullable(),
        public_submissions: z.boolean(),
        public_web_form: z.boolean(),
        redirect_url: z.string().nullable(),
        scss: z.string().nullable(),
        shared_field_data: z.object({}),
        slack_webhook_url: z.string().nullable(),
        template_type: z.string(),
        webhook_url: z.string().nullable(),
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
      z.strictObject({
        fields: z.strictObject({
          key: z.string(),
          policy: z.string(),
          'x-amz-algorithm': z.string(),
          'x-amz-credential': z.string(),
          'x-amz-date': z.string(),
          'x-amz-signature': z.string(),
        }),
        headers: z.object({}),
        method: z.literal('post').exactOptional(),
        url: z.string(),
      }),
    ),
}
