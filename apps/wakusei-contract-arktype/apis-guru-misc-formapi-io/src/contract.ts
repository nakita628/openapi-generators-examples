import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .output(type({ status: "'success'" })),
  getCombinedSubmissions: oc
    .route({
      method: 'GET',
      path: '/combined_submissions',
      tags: ['PDF'],
      summary: 'Get a list of all combined submissions',
      successDescription: 'enumerate all combined submissions',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    )
    .output(
      type(
        type({
          'actions?': type(CombinedSubmissionActionSchema).array(),
          'download_url?': 'string | null',
          'error_message?': 'string | null',
          expired: 'boolean',
          'expires_at?': 'string | null',
          'expires_in?': 'number.integer | null',
          id: 'string',
          'metadata?': type({}),
          'password?': 'string | null',
          'pdf_hash?': 'string | null',
          source_pdfs: type(
            type(
              type({
                id: 'string',
                type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
                '+': 'reject',
              }),
            ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
          ).array(),
          state: "'pending' | 'processed' | 'error'",
          submission_ids: 'string[]',
        }),
      ).array(),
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
      type({
        'expires_in?': 'number.integer',
        'metadata?': type({}),
        'password?': 'string',
        submission_ids: 'string[]',
        'test?': 'boolean',
      }),
    )
    .output(
      type({
        combined_submission: type({
          'actions?': type(CombinedSubmissionActionSchema).array(),
          'download_url?': 'string | null',
          'error_message?': 'string | null',
          expired: 'boolean',
          'expires_at?': 'string | null',
          'expires_in?': 'number.integer | null',
          id: 'string',
          'metadata?': type({}),
          'password?': 'string | null',
          'pdf_hash?': 'string | null',
          source_pdfs: type(
            type(
              type({
                id: 'string',
                type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
                '+': 'reject',
              }),
            ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
          ).array(),
          state: "'pending' | 'processed' | 'error'",
          submission_ids: 'string[]',
        }),
        'errors?': 'string[]',
        status: "'success' | 'error'",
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
    .input(type({ combined_submission_id: type('string') }))
    .output(
      type({
        'actions?': type(CombinedSubmissionActionSchema).array(),
        'download_url?': 'string | null',
        'error_message?': 'string | null',
        expired: 'boolean',
        'expires_at?': 'string | null',
        'expires_in?': 'number.integer | null',
        id: 'string',
        'metadata?': type({}),
        'password?': 'string | null',
        'pdf_hash?': 'string | null',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        state: "'pending' | 'processed' | 'error'",
        submission_ids: 'string[]',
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
    .input(type({ combined_submission_id: type('string') }))
    .output(
      type({
        'actions?': type(CombinedSubmissionActionSchema).array(),
        'download_url?': 'string | null',
        'error_message?': 'string | null',
        expired: 'boolean',
        'expires_at?': 'string | null',
        'expires_in?': 'number.integer | null',
        id: 'string',
        'metadata?': type({}),
        'password?': 'string | null',
        'pdf_hash?': 'string | null',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        state: "'pending' | 'processed' | 'error'",
        submission_ids: 'string[]',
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
      type({
        'delete_custom_files?': 'boolean',
        'expires_in?': 'number.integer',
        'metadata?': type({}),
        'password?': 'string',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        'test?': 'boolean',
        '+': 'reject',
      }),
    )
    .output(
      type({
        combined_submission: type({
          'actions?': type(CombinedSubmissionActionSchema).array(),
          'download_url?': 'string | null',
          'error_message?': 'string | null',
          expired: 'boolean',
          'expires_at?': 'string | null',
          'expires_in?': 'number.integer | null',
          id: 'string',
          'metadata?': type({}),
          'password?': 'string | null',
          'pdf_hash?': 'string | null',
          source_pdfs: type(
            type(
              type({
                id: 'string',
                type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
                '+': 'reject',
              }),
            ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
          ).array(),
          state: "'pending' | 'processed' | 'error'",
          submission_ids: 'string[]',
        }),
        'errors?': 'string[]',
        status: "'success' | 'error'",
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
      type({
        cache_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        '+': 'reject',
      }),
    )
    .output(
      type({
        custom_file: type({ id: 'string', url: 'string', '+': 'reject' }),
        'errors?': 'string[]',
        status: "'success' | 'error'",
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
    .input(type({ data_request_id: type('string') }))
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
      type({
        data_request_id: type('string'),
        'auth_phone_number_hash?': type('string | null'),
        'auth_provider?': type('string | null'),
        'auth_second_factor_type?': type(
          "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
        ),
        'auth_session_id_hash?': type('string | null'),
        'auth_session_started_at?': type('string | null'),
        'auth_type?': type(
          "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
        ),
        'auth_user_id_hash?': type('string | null'),
        'auth_username_hash?': type('string | null'),
        'email?': type('string | null'),
        'fields?': type('string[]'),
        'metadata?': type({}),
        'name?': type('string | null'),
        'order?': type('number.integer'),
      }),
    )
    .output(
      type({
        data_request: SubmissionDataRequestSchema,
        'errors?': 'string[]',
        status: "'success' | 'error'",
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
    .input(type({ data_request_id: type('string') }))
    .output(
      type({
        'errors?': 'string[]',
        status: "'success' | 'error'",
        token: type({
          data_request_url: 'string',
          expires_at: 'string',
          id: 'string',
          secret: 'string',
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
    .input(type({ 'parent_folder_id?': type('string') }))
    .output(
      type(
        type({
          'id?': 'string',
          'name?': 'string',
          'parent_folder_id?': 'string | null',
          'path?': 'string',
        }),
      ).array(),
    ),
  postFolders: oc
    .route({
      method: 'POST',
      path: '/folders/',
      tags: ['PDF'],
      summary: 'Create a folder',
      successDescription: 'folder created inside another folder',
    })
    .input(type({ folder: type({ name: 'string', 'parent_folder_id?': 'string' }) }))
    .output(
      type({
        'id?': 'string',
        'name?': 'string',
        'parent_folder_id?': 'string | null',
        'path?': 'string',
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
    .input(type({ folder_id: type('string') }))
    .output(
      type({
        'id?': 'string',
        'name?': 'string',
        'parent_folder_id?': 'string | null',
        'path?': 'string',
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
    .input(type({ folder_id: type('string'), 'parent_folder_id?': type('string') }))
    .output(
      type({
        'id?': 'string',
        'name?': 'string',
        'parent_folder_id?': 'string | null',
        'path?': 'string',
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
    .input(type({ folder_id: type('string'), name: type('string') })),
  getSubmissions: oc
    .route({
      method: 'GET',
      path: '/submissions',
      tags: ['PDF'],
      summary: 'List all submissions',
      successDescription: 'listing submissions',
    })
    .input(
      type({
        'cursor?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'created_after?': type('string'),
        'created_before?': type('string'),
        'type?': type('string'),
        'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        limit: 'number',
        next_cursor: 'string | null',
        submissions: type(SubmissionSchema).array(),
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
      type({
        'metadata?': type({}),
        submissions: type(
          type({
            'css?': 'string',
            data: type({}),
            'html?': 'string',
            'metadata?': type({}),
            template_id: 'string | null',
            'test?': 'boolean',
          }),
        ).array(),
        'template_id?': 'string | null',
        'test?': 'boolean',
      }),
    )
    .output(
      type({
        'error?': 'string',
        'errors?': 'string[]',
        status: "'success' | 'error'",
        submission_batch: type({
          completion_percentage: 'number.integer',
          error_count: 'number.integer',
          id: 'string',
          metadata: type({}),
          pending_count: 'number.integer',
          processed_at: 'string | null',
          state: "'pending' | 'processed' | 'error'",
          'submissions?': type(SubmissionSchema).array(),
          total_count: 'number.integer',
        }),
        submissions: type(
          type({
            'errors?': 'string[]',
            status: "'success' | 'error' | 'valid_but_not_saved'",
            'submission?': SubmissionSchema,
          }),
        ).array(),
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
      type({
        submission_batch_id: type('string'),
        'include_submissions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        completion_percentage: 'number.integer',
        error_count: 'number.integer',
        id: 'string',
        metadata: type({}),
        pending_count: 'number.integer',
        processed_at: 'string | null',
        state: "'pending' | 'processed' | 'error'",
        'submissions?': type(SubmissionSchema).array(),
        total_count: 'number.integer',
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
      type({
        submission_id: type('string'),
        'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ submission_id: type('string') }))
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
      type({
        'query?': type('string'),
        'parent_folder_id?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    )
    .output(
      type(
        type({
          allow_additional_properties: 'boolean',
          description: 'string | null',
          document_url: 'string | null',
          editable_submissions: 'boolean',
          expiration_interval: "'minutes' | 'hours' | 'days'",
          expire_after: 'number',
          expire_submissions: 'boolean',
          id: 'string',
          locked: 'boolean',
          name: 'string | null',
          page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
            'null',
          ),
          parent_folder_id: 'string | null',
          path: 'string',
          permanent_document_url: 'string | null',
          public_submissions: 'boolean',
          public_web_form: 'boolean',
          redirect_url: 'string | null',
          slack_webhook_url: 'string | null',
          template_type: 'string',
          webhook_url: 'string | null',
        }),
      ).array(),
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
    ),
  getTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/templates/{template_id}',
      tags: ['PDF'],
      summary: 'Check the status of an uploaded template',
      successDescription: 'template found',
    })
    .input(type({ template_id: type('string') }))
    .output(
      type({
        allow_additional_properties: 'boolean',
        description: 'string | null',
        document_url: 'string | null',
        editable_submissions: 'boolean',
        expiration_interval: "'minutes' | 'hours' | 'days'",
        expire_after: 'number',
        expire_submissions: 'boolean',
        id: 'string',
        locked: 'boolean',
        name: 'string | null',
        page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
          'null',
        ),
        parent_folder_id: 'string | null',
        path: 'string',
        permanent_document_url: 'string | null',
        public_submissions: 'boolean',
        public_web_form: 'boolean',
        redirect_url: 'string | null',
        slack_webhook_url: 'string | null',
        template_type: 'string',
        webhook_url: 'string | null',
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
      type({
        template_id: type('string'),
        template: type({
          'allow_additional_properties?': 'boolean',
          'description?': 'string | null',
          'editable_submissions?': 'boolean',
          'expiration_interval?': "'minutes' | 'hours' | 'days'",
          'expire_after?': 'number',
          'expire_submissions?': 'boolean',
          'footer_html?': 'string | null',
          'header_html?': 'string | null',
          'html?': 'string | null',
          'name?': 'string | null',
          'public_submissions?': 'boolean',
          'public_web_form?': 'boolean',
          'redirect_url?': 'string | null',
          'scss?': 'string | null',
          'slack_webhook_url?': 'string | null',
          'webhook_url?': 'string | null',
        }),
      }),
    )
    .output(type({ 'errors?': 'string[]', status: "'success' | 'error'" })),
  putTemplatesTemplateIdAddFields: oc
    .route({
      method: 'PUT',
      path: '/templates/{template_id}/add_fields',
      tags: ['PDF'],
      summary: 'Add new fields to a Template',
      successDescription: 'add fields success',
    })
    .input(
      type({
        template_id: type('string'),
        fields: type(
          type({
            'alignment?': "'left' | 'center' | 'right'",
            'autoCalculateMaxLength?': 'boolean',
            'backgroundColor?': 'string',
            'backgroundColorFieldName?': 'string',
            'backgroundColorFieldRequired?': 'boolean',
            'barcodeSymbology?': 'string',
            'bold?': 'boolean',
            'characterSpacing?': 'number',
            'checkCharacter?': "'&#10003;' | '&#10004;' | '&#10006;' | '&#10007;' | '&#10008;'",
            'checkColor?': 'string',
            'checkColorFieldName?': 'string',
            'checkColorFieldRequired?': 'boolean',
            'color?': 'string',
            'colorFieldName?': 'string',
            'colorFieldRequired?': 'boolean',
            'comb?': 'boolean',
            'combNumberOfCells?': 'number >= 0',
            'combValueOffset?': 'number',
            'combinedFieldFormat?': 'string',
            'combinedFieldNames?': 'string',
            'combinedFieldSeparator?': 'string',
            'combinedFieldType?': 'string',
            'condition?': 'string',
            'currency?': 'boolean',
            'dateTimeFormat?': 'string',
            'decimalPlaces?': 'number >= 0',
            'default?': 'string',
            'description?': 'string',
            'displayType?': "'text' | 'check' | 'qrcode' | 'barcode' | 'image' | 'shape'",
            'exclusiveMaximum?': 'boolean',
            'exclusiveMinimum?': 'boolean',
            'falseText?': 'string',
            'fontSize?': 'number >= 0',
            'height?': 'number >= 0',
            'hidden?': 'boolean',
            'id?': 'number >= 0',
            'imageGravity?':
              "'NorthWest' | 'North' | 'NorthEast' | 'West' | 'Center' | 'East' | 'SouthWest' | 'South' | 'SouthEast'",
            'imageScaleType?': "'fit' | 'fill' | 'stretch'",
            'includeTime?': 'boolean',
            'integer?': 'boolean',
            'invertBooleanCondition?': 'boolean',
            'maxLength?': 'number',
            'maximum?': 'number',
            'metadata?': 'string',
            'minLength?': 'number',
            'minimum?': 'number',
            'multiline?': 'boolean',
            'multilineLines?': 'number >= 0',
            name: 'string',
            'numberConditionRangeExclusiveMax?': 'boolean',
            'numberConditionRangeExclusiveMin?': 'boolean',
            'numberConditionRangeMax?': 'number',
            'numberConditionRangeMin?': 'number',
            'numberConditionType?': "'equals' | 'range' | 'gte' | 'gt' | 'lte' | 'lt'",
            'opacity?': 'number >= 0 & number <= 1',
            'optionList?': 'string',
            'overflow?': "'shrink_to_fit' | 'truncate'",
            page: 'number >= 1',
            'placeholder?': 'string',
            'qrcodeColor?': 'string',
            'qrcodeColorFieldName?': 'string',
            'qrcodeColorFieldRequired?': 'boolean',
            'required?': 'boolean',
            'rotation?': 'number >= 0 & number <= 360',
            'shapeBorderColor?': 'string',
            'shapeBorderColorFieldName?': 'string',
            'shapeBorderColorFieldRequired?': 'boolean',
            'shapeBorderWidth?': 'number >= 0',
            'shapeFillColor?': 'string',
            'shapeFillColorFieldName?': 'string',
            'shapeFillColorFieldRequired?': 'boolean',
            'shapeType?': "'square' | 'rectangle' | 'circle' | 'ellipse'",
            'signatureAllowDraw?': 'boolean',
            'signatureAllowType?': 'boolean',
            'static?': 'boolean',
            'strikethrough?': 'boolean',
            'stringConditionType?': "'equals' | 'contains' | 'starts_with' | 'ends_with' | 'regex'",
            'title?': 'string',
            'trueText?': 'string',
            'type?':
              "'string' | 'number' | 'boolean' | 'date' | 'address' | 'country' | 'email' | 'url' | 'image' | 'signature' | 'barcode' | 'combined'",
            'typeface?': 'string',
            'uppercase?': 'boolean',
            'vAlignment?': "'bottom' | 'center' | 'top'",
            'width?': 'number >= 0',
            'x?': 'number >= 0',
            'y?': 'number >= 0',
            '+': 'reject',
          }),
        ).array(),
      }),
    )
    .output(
      type({
        'errors?': 'string[]',
        'new_field_ids?': 'number.integer[]',
        status: "'success' | 'error'",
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
      type({
        template_id: type('string'),
        'name?': type('string'),
        parent_folder_id: type('string'),
      }),
    )
    .output(
      type({
        allow_additional_properties: 'boolean',
        description: 'string | null',
        document_url: 'string | null',
        editable_submissions: 'boolean',
        expiration_interval: "'minutes' | 'hours' | 'days'",
        expire_after: 'number',
        expire_submissions: 'boolean',
        id: 'string',
        locked: 'boolean',
        name: 'string | null',
        page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
          'null',
        ),
        parent_folder_id: 'string | null',
        path: 'string',
        permanent_document_url: 'string | null',
        public_submissions: 'boolean',
        public_web_form: 'boolean',
        redirect_url: 'string | null',
        slack_webhook_url: 'string | null',
        template_type: 'string',
        webhook_url: 'string | null',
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
    .input(type({ template_id: type('string'), parent_folder_id: type('string') }))
    .output(
      type({
        allow_additional_properties: 'boolean',
        description: 'string | null',
        document_url: 'string | null',
        editable_submissions: 'boolean',
        expiration_interval: "'minutes' | 'hours' | 'days'",
        expire_after: 'number',
        expire_submissions: 'boolean',
        id: 'string',
        locked: 'boolean',
        name: 'string | null',
        page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
          'null',
        ),
        parent_folder_id: 'string | null',
        path: 'string',
        permanent_document_url: 'string | null',
        public_submissions: 'boolean',
        public_web_form: 'boolean',
        redirect_url: 'string | null',
        slack_webhook_url: 'string | null',
        template_type: 'string',
        webhook_url: 'string | null',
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
    .input(type({ template_id: type('string') }))
    .output(
      type({
        '$schema?': 'string.url',
        'additionalProperties?': 'boolean',
        'definitions?': type({}),
        'description?': 'string',
        'id?': 'string',
        'properties?': type({}),
        'required?': 'unknown[]',
        'title?': 'string',
        'type?': 'string',
        '+': 'reject',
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
      type({
        template_id: type('string'),
        'cursor?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'created_after?': type('string'),
        'created_before?': type('string'),
        'type?': type('string'),
        'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        limit: 'number',
        next_cursor: 'string | null',
        submissions: type(SubmissionSchema).array(),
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
      type({
        template_id: type('string'),
        'css?': type('string'),
        data: type({}),
        'data_requests?': type(
          type({
            'auth_phone_number_hash?': 'string | null',
            'auth_provider?': 'string | null',
            'auth_second_factor_type?':
              "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
            'auth_session_id_hash?': 'string | null',
            'auth_session_started_at?': 'string | null',
            auth_type:
              "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
            'auth_user_id_hash?': 'string | null',
            'auth_username_hash?': 'string | null',
            email: 'string | null',
            'fields?': 'string[] | null',
            'metadata?': type({}),
            'name?': 'string | null',
            'order?': 'number.integer',
          }),
        ).array(),
        'expires_in?': type('number.integer'),
        'field_overrides?': type({}),
        'html?': type('string'),
        'metadata?': type({}),
        'password?': type('string'),
        'test?': type('boolean'),
      }),
    )
    .output(
      type({ 'errors?': 'string[]', status: "'success' | 'error'", submission: SubmissionSchema }),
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
      type({
        template_id: type('string'),
        'css?': type('string'),
        data: type({}),
        'data_requests?': type(
          type({
            'auth_phone_number_hash?': 'string | null',
            'auth_provider?': 'string | null',
            'auth_second_factor_type?':
              "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
            'auth_session_id_hash?': 'string | null',
            'auth_session_started_at?': 'string | null',
            auth_type:
              "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
            'auth_user_id_hash?': 'string | null',
            'auth_username_hash?': 'string | null',
            email: 'string | null',
            'fields?': 'string[] | null',
            'metadata?': type({}),
            'name?': 'string | null',
            'order?': 'number.integer',
          }),
        ).array(),
        'html?': type('string'),
        'metadata?': type({}),
        'test?': type('boolean'),
      }),
    )
    .output(
      type(
        type({
          'errors?': 'string[]',
          status: "'success' | 'error'",
          submission: SubmissionSchema,
        }),
      ).array(),
    ),
  getTemplatesTemplateIdFullTrue: oc
    .route({
      method: 'GET',
      path: '/templates/{template_id}?full=true',
      tags: ['PDF'],
      summary: 'Fetch the full template attributes',
      successDescription: 'template found',
    })
    .input(type({ template_id: type('string') }))
    .output(
      type({
        allow_additional_properties: 'boolean',
        defaults: type({ color: 'string | null', fontSize: 'number', typeface: 'string' }),
        demo: 'boolean',
        description: 'string | null',
        document_filename: 'string | null',
        document_md5: 'string | null',
        document_parse_error: 'boolean',
        document_processed: 'boolean',
        document_state: 'string',
        document_url: 'string | null',
        editable_submissions: 'boolean',
        embed_domains: 'string[] | null',
        encrypt_pdfs: 'boolean',
        encrypt_pdfs_password: 'string | null',
        expiration_interval: "'minutes' | 'hours' | 'days'",
        expire_after: 'number',
        expire_submissions: 'boolean',
        field_order: 'number[][]',
        fields: type({}),
        first_template: 'boolean',
        footer_html: 'string | null',
        header_html: 'string | null',
        html: 'string | null',
        id: 'string',
        locked: 'boolean',
        name: 'string | null',
        page_count: 'number',
        page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or(
          'null',
        ),
        parent_folder_id: 'string | null',
        path: 'string',
        permanent_document_url: 'string | null',
        public_submissions: 'boolean',
        public_web_form: 'boolean',
        redirect_url: 'string | null',
        scss: 'string | null',
        shared_field_data: type({}),
        slack_webhook_url: 'string | null',
        template_type: 'string',
        webhook_url: 'string | null',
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
      type({
        template: type({
          'allow_additional_properties?': 'boolean',
          'description?': 'string | null',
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
      type({
        fields: type({
          key: 'string',
          policy: 'string',
          'x-amz-algorithm': 'string',
          'x-amz-credential': 'string',
          'x-amz-date': 'string',
          'x-amz-signature': 'string',
          '+': 'reject',
        }),
        headers: type({}),
        'method?': "'post'",
        url: 'string',
        '+': 'reject',
      }),
    ),
}
