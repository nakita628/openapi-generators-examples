import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getTemplatesTemplateId = os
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
    v.object({ errors: v.optional(v.array(v.string())), status: v.picklist(['success', 'error']) }),
  )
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
