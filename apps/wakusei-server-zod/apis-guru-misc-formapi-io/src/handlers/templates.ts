import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string().exactOptional(),
      parent_folder_id: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateId = os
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
    z.object({ errors: z.array(z.string()).exactOptional(), status: z.enum(['success', 'error']) }),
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
              .enum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'])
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
              .enum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'])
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
