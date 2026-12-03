import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubmissionSchema } from '../components'

export const getTemplates = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplates = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateId = os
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
      page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or('null'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplatesTemplateId = os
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
  .output(type({ 'errors?': 'string[]', status: "'success' | 'error'" }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplatesTemplateIdAddFields = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateIdCopy = os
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
      page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or('null'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateIdMove = os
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
      page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or('null'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIdSchema = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIdSubmissions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateIdSubmissions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTemplateIdSubmissionsBatch = os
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
      type({ 'errors?': 'string[]', status: "'success' | 'error'", submission: SubmissionSchema }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIdFullTrue = os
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
      page_dimensions: type(type(type('number[]').and(type('unknown[] == 2'))).array()).or('null'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
