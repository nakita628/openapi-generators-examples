import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          parent_folder_id: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            allow_additional_properties: Schema.Boolean,
            description: Schema.NullOr(Schema.String),
            document_url: Schema.NullOr(Schema.String),
            editable_submissions: Schema.Boolean,
            expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
            expire_after: Schema.Number,
            expire_submissions: Schema.Boolean,
            id: Schema.String,
            locked: Schema.Boolean,
            name: Schema.NullOr(Schema.String),
            page_dimensions: Schema.NullOr(
              Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
            ),
            parent_folder_id: Schema.NullOr(Schema.String),
            path: Schema.String,
            permanent_document_url: Schema.NullOr(Schema.String),
            public_submissions: Schema.Boolean,
            public_web_form: Schema.Boolean,
            redirect_url: Schema.NullOr(Schema.String),
            slack_webhook_url: Schema.NullOr(Schema.String),
            template_type: Schema.String,
            webhook_url: Schema.NullOr(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            allow_additional_properties: Schema.Boolean,
            description: Schema.NullOr(Schema.String),
            editable_submissions: Schema.Boolean,
            expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
            expire_after: Schema.optionalKey(Schema.Number),
            expire_submissions: Schema.Boolean,
            id: Schema.String,
            locked: Schema.Boolean,
            name: Schema.NullOr(Schema.String),
            parent_folder_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            path: Schema.optionalKey(Schema.String),
            public_submissions: Schema.Boolean,
            public_web_form: Schema.Boolean,
            redirect_url: Schema.NullOr(Schema.String),
            slack_webhook_url: Schema.NullOr(Schema.String),
            template_type: Schema.String,
            webhook_url: Schema.NullOr(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['page_dimensions'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_additional_properties: Schema.Boolean,
          description: Schema.NullOr(Schema.String),
          document_url: Schema.NullOr(Schema.String),
          editable_submissions: Schema.Boolean,
          expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
          expire_after: Schema.Number,
          expire_submissions: Schema.Boolean,
          id: Schema.String,
          locked: Schema.Boolean,
          name: Schema.NullOr(Schema.String),
          page_dimensions: Schema.NullOr(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
          ),
          parent_folder_id: Schema.NullOr(Schema.String),
          path: Schema.String,
          permanent_document_url: Schema.NullOr(Schema.String),
          public_submissions: Schema.Boolean,
          public_web_form: Schema.Boolean,
          redirect_url: Schema.NullOr(Schema.String),
          slack_webhook_url: Schema.NullOr(Schema.String),
          template_type: Schema.String,
          webhook_url: Schema.NullOr(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          template: Schema.Struct({
            allow_additional_properties: Schema.optionalKey(Schema.Boolean),
            description: Schema.optionalKey(Schema.NullOr(Schema.String)),
            editable_submissions: Schema.optionalKey(Schema.Boolean),
            expiration_interval: Schema.optionalKey(Schema.Literals(['minutes', 'hours', 'days'])),
            expire_after: Schema.optionalKey(Schema.Number),
            expire_submissions: Schema.optionalKey(Schema.Boolean),
            footer_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
            header_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
            html: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            public_submissions: Schema.optionalKey(Schema.Boolean),
            public_web_form: Schema.optionalKey(Schema.Boolean),
            redirect_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            scss: Schema.optionalKey(Schema.NullOr(Schema.String)),
            slack_webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            webhook_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.Literals(['success', 'error']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesTemplateIdAddFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          fields: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                alignment: Schema.optionalKey(Schema.Literals(['left', 'center', 'right'])),
                autoCalculateMaxLength: Schema.optionalKey(Schema.Boolean),
                backgroundColor: Schema.optionalKey(Schema.String),
                backgroundColorFieldName: Schema.optionalKey(Schema.String),
                backgroundColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                barcodeSymbology: Schema.optionalKey(Schema.String),
                bold: Schema.optionalKey(Schema.Boolean),
                characterSpacing: Schema.optionalKey(Schema.Number),
                checkCharacter: Schema.optionalKey(
                  Schema.Literals(['&#10003;', '&#10004;', '&#10006;', '&#10007;', '&#10008;']),
                ),
                checkColor: Schema.optionalKey(Schema.String),
                checkColorFieldName: Schema.optionalKey(Schema.String),
                checkColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                color: Schema.optionalKey(Schema.String),
                colorFieldName: Schema.optionalKey(Schema.String),
                colorFieldRequired: Schema.optionalKey(Schema.Boolean),
                comb: Schema.optionalKey(Schema.Boolean),
                combNumberOfCells: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                ),
                combValueOffset: Schema.optionalKey(Schema.Number),
                combinedFieldFormat: Schema.optionalKey(Schema.String),
                combinedFieldNames: Schema.optionalKey(Schema.String),
                combinedFieldSeparator: Schema.optionalKey(Schema.String),
                combinedFieldType: Schema.optionalKey(Schema.String),
                condition: Schema.optionalKey(Schema.String),
                currency: Schema.optionalKey(Schema.Boolean),
                dateTimeFormat: Schema.optionalKey(Schema.String),
                decimalPlaces: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                ),
                default: Schema.optionalKey(Schema.String),
                description: Schema.optionalKey(Schema.String),
                displayType: Schema.optionalKey(
                  Schema.Literals(['text', 'check', 'qrcode', 'barcode', 'image', 'shape']),
                ),
                exclusiveMaximum: Schema.optionalKey(Schema.Boolean),
                exclusiveMinimum: Schema.optionalKey(Schema.Boolean),
                falseText: Schema.optionalKey(Schema.String),
                fontSize: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                height: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                hidden: Schema.optionalKey(Schema.Boolean),
                id: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                imageGravity: Schema.optionalKey(
                  Schema.Literals([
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
                imageScaleType: Schema.optionalKey(Schema.Literals(['fit', 'fill', 'stretch'])),
                includeTime: Schema.optionalKey(Schema.Boolean),
                integer: Schema.optionalKey(Schema.Boolean),
                invertBooleanCondition: Schema.optionalKey(Schema.Boolean),
                maxLength: Schema.optionalKey(Schema.Number),
                maximum: Schema.optionalKey(Schema.Number),
                metadata: Schema.optionalKey(Schema.String),
                minLength: Schema.optionalKey(Schema.Number),
                minimum: Schema.optionalKey(Schema.Number),
                multiline: Schema.optionalKey(Schema.Boolean),
                multilineLines: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                ),
                name: Schema.String,
                numberConditionRangeExclusiveMax: Schema.optionalKey(Schema.Boolean),
                numberConditionRangeExclusiveMin: Schema.optionalKey(Schema.Boolean),
                numberConditionRangeMax: Schema.optionalKey(Schema.Number),
                numberConditionRangeMin: Schema.optionalKey(Schema.Number),
                numberConditionType: Schema.optionalKey(
                  Schema.Literals(['equals', 'range', 'gte', 'gt', 'lte', 'lt']),
                ),
                opacity: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                ),
                optionList: Schema.optionalKey(Schema.String),
                overflow: Schema.optionalKey(Schema.Literals(['shrink_to_fit', 'truncate'])),
                page: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)),
                placeholder: Schema.optionalKey(Schema.String),
                qrcodeColor: Schema.optionalKey(Schema.String),
                qrcodeColorFieldName: Schema.optionalKey(Schema.String),
                qrcodeColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                required: Schema.optionalKey(Schema.Boolean),
                rotation: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(360),
                  ),
                ),
                shapeBorderColor: Schema.optionalKey(Schema.String),
                shapeBorderColorFieldName: Schema.optionalKey(Schema.String),
                shapeBorderColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                shapeBorderWidth: Schema.optionalKey(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
                ),
                shapeFillColor: Schema.optionalKey(Schema.String),
                shapeFillColorFieldName: Schema.optionalKey(Schema.String),
                shapeFillColorFieldRequired: Schema.optionalKey(Schema.Boolean),
                shapeType: Schema.optionalKey(
                  Schema.Literals(['square', 'rectangle', 'circle', 'ellipse']),
                ),
                signatureAllowDraw: Schema.optionalKey(Schema.Boolean),
                signatureAllowType: Schema.optionalKey(Schema.Boolean),
                static: Schema.optionalKey(Schema.Boolean),
                strikethrough: Schema.optionalKey(Schema.Boolean),
                stringConditionType: Schema.optionalKey(
                  Schema.Literals(['equals', 'contains', 'starts_with', 'ends_with', 'regex']),
                ),
                title: Schema.optionalKey(Schema.String),
                trueText: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(
                  Schema.Literals([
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
                typeface: Schema.optionalKey(Schema.String),
                uppercase: Schema.optionalKey(Schema.Boolean),
                vAlignment: Schema.optionalKey(Schema.Literals(['bottom', 'center', 'top'])),
                width: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                x: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
                y: Schema.optionalKey(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'alignment',
                    'autoCalculateMaxLength',
                    'backgroundColor',
                    'backgroundColorFieldName',
                    'backgroundColorFieldRequired',
                    'barcodeSymbology',
                    'bold',
                    'characterSpacing',
                    'checkCharacter',
                    'checkColor',
                    'checkColorFieldName',
                    'checkColorFieldRequired',
                    'color',
                    'colorFieldName',
                    'colorFieldRequired',
                    'comb',
                    'combNumberOfCells',
                    'combValueOffset',
                    'combinedFieldFormat',
                    'combinedFieldNames',
                    'combinedFieldSeparator',
                    'combinedFieldType',
                    'condition',
                    'currency',
                    'dateTimeFormat',
                    'decimalPlaces',
                    'default',
                    'description',
                    'displayType',
                    'exclusiveMaximum',
                    'exclusiveMinimum',
                    'falseText',
                    'fontSize',
                    'height',
                    'hidden',
                    'id',
                    'imageGravity',
                    'imageScaleType',
                    'includeTime',
                    'integer',
                    'invertBooleanCondition',
                    'maxLength',
                    'maximum',
                    'metadata',
                    'minLength',
                    'minimum',
                    'multiline',
                    'multilineLines',
                    'name',
                    'numberConditionRangeExclusiveMax',
                    'numberConditionRangeExclusiveMin',
                    'numberConditionRangeMax',
                    'numberConditionRangeMin',
                    'numberConditionType',
                    'opacity',
                    'optionList',
                    'overflow',
                    'page',
                    'placeholder',
                    'qrcodeColor',
                    'qrcodeColorFieldName',
                    'qrcodeColorFieldRequired',
                    'required',
                    'rotation',
                    'shapeBorderColor',
                    'shapeBorderColorFieldName',
                    'shapeBorderColorFieldRequired',
                    'shapeBorderWidth',
                    'shapeFillColor',
                    'shapeFillColorFieldName',
                    'shapeFillColorFieldRequired',
                    'shapeType',
                    'signatureAllowDraw',
                    'signatureAllowType',
                    'static',
                    'strikethrough',
                    'stringConditionType',
                    'title',
                    'trueText',
                    'type',
                    'typeface',
                    'uppercase',
                    'vAlignment',
                    'width',
                    'x',
                    'y',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.optionalKey(Schema.Array(Schema.String)),
          new_field_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          status: Schema.Literals(['success', 'error']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          name: Schema.optionalKey(Schema.String),
          parent_folder_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_additional_properties: Schema.Boolean,
          description: Schema.NullOr(Schema.String),
          document_url: Schema.NullOr(Schema.String),
          editable_submissions: Schema.Boolean,
          expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
          expire_after: Schema.Number,
          expire_submissions: Schema.Boolean,
          id: Schema.String,
          locked: Schema.Boolean,
          name: Schema.NullOr(Schema.String),
          page_dimensions: Schema.NullOr(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
          ),
          parent_folder_id: Schema.NullOr(Schema.String),
          path: Schema.String,
          permanent_document_url: Schema.NullOr(Schema.String),
          public_submissions: Schema.Boolean,
          public_web_form: Schema.Boolean,
          redirect_url: Schema.NullOr(Schema.String),
          slack_webhook_url: Schema.NullOr(Schema.String),
          template_type: Schema.String,
          webhook_url: Schema.NullOr(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ template_id: Schema.String, parent_folder_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_additional_properties: Schema.Boolean,
          description: Schema.NullOr(Schema.String),
          document_url: Schema.NullOr(Schema.String),
          editable_submissions: Schema.Boolean,
          expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
          expire_after: Schema.Number,
          expire_submissions: Schema.Boolean,
          id: Schema.String,
          locked: Schema.Boolean,
          name: Schema.NullOr(Schema.String),
          page_dimensions: Schema.NullOr(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
          ),
          parent_folder_id: Schema.NullOr(Schema.String),
          path: Schema.String,
          permanent_document_url: Schema.NullOr(Schema.String),
          public_submissions: Schema.Boolean,
          public_web_form: Schema.Boolean,
          redirect_url: Schema.NullOr(Schema.String),
          slack_webhook_url: Schema.NullOr(Schema.String),
          template_type: Schema.String,
          webhook_url: Schema.NullOr(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdSchema: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            $schema: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ),
            additionalProperties: Schema.optionalKey(Schema.Boolean),
            definitions: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
            description: Schema.optionalKey(Schema.String),
            id: Schema.optionalKey(Schema.String),
            properties: Schema.optionalKey(Schema.Struct({})),
            required: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            title: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                '$schema',
                'additionalProperties',
                'definitions',
                'description',
                'id',
                'properties',
                'required',
                'title',
                'type',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
          created_after: Schema.optionalKey(Schema.String),
          created_before: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          include_data: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number,
          next_cursor: Schema.NullOr(Schema.String),
          submissions: Schema.Array(SubmissionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          css: Schema.optionalKey(Schema.String),
          data: Schema.Struct({}),
          data_requests: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_second_factor_type: Schema.optionalKey(
                  Schema.Literals([
                    'none',
                    'phone_number',
                    'totp',
                    'mobile_push',
                    'security_key',
                    'fingerprint',
                  ]),
                ),
                auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_type: Schema.Literals([
                  'none',
                  'password',
                  'oauth',
                  'email_link',
                  'phone_number',
                  'ldap',
                  'saml',
                ]),
                auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                email: Schema.NullOr(Schema.String),
                fields: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                metadata: Schema.optionalKey(Schema.Struct({})),
                name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          field_overrides: Schema.optionalKey(Schema.Struct({})),
          html: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Struct({})),
          password: Schema.optionalKey(Schema.String),
          test: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.Literals(['success', 'error']),
          submission: SubmissionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdSubmissionsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          css: Schema.optionalKey(Schema.String),
          data: Schema.Struct({}),
          data_requests: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_second_factor_type: Schema.optionalKey(
                  Schema.Literals([
                    'none',
                    'phone_number',
                    'totp',
                    'mobile_push',
                    'security_key',
                    'fingerprint',
                  ]),
                ),
                auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_type: Schema.Literals([
                  'none',
                  'password',
                  'oauth',
                  'email_link',
                  'phone_number',
                  'ldap',
                  'saml',
                ]),
                auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
                email: Schema.NullOr(Schema.String),
                fields: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
                metadata: Schema.optionalKey(Schema.Struct({})),
                name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          html: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Struct({})),
          test: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            errors: Schema.optionalKey(Schema.Array(Schema.String)),
            status: Schema.Literals(['success', 'error']),
            submission: SubmissionSchema,
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdFullTrue: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_additional_properties: Schema.Boolean,
          defaults: Schema.Struct({
            color: Schema.NullOr(Schema.String),
            fontSize: Schema.Number,
            typeface: Schema.String,
          }),
          demo: Schema.Boolean,
          description: Schema.NullOr(Schema.String),
          document_filename: Schema.NullOr(Schema.String),
          document_md5: Schema.NullOr(Schema.String),
          document_parse_error: Schema.Boolean,
          document_processed: Schema.Boolean,
          document_state: Schema.String,
          document_url: Schema.NullOr(Schema.String),
          editable_submissions: Schema.Boolean,
          embed_domains: Schema.NullOr(Schema.Array(Schema.String)),
          encrypt_pdfs: Schema.Boolean,
          encrypt_pdfs_password: Schema.NullOr(Schema.String),
          expiration_interval: Schema.Literals(['minutes', 'hours', 'days']),
          expire_after: Schema.Number,
          expire_submissions: Schema.Boolean,
          field_order: Schema.Array(Schema.Array(Schema.Number)),
          fields: Schema.Struct({}),
          first_template: Schema.Boolean,
          footer_html: Schema.NullOr(Schema.String),
          header_html: Schema.NullOr(Schema.String),
          html: Schema.NullOr(Schema.String),
          id: Schema.String,
          locked: Schema.Boolean,
          name: Schema.NullOr(Schema.String),
          page_count: Schema.Number,
          page_dimensions: Schema.NullOr(
            Schema.Array(Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2))),
          ),
          parent_folder_id: Schema.NullOr(Schema.String),
          path: Schema.String,
          permanent_document_url: Schema.NullOr(Schema.String),
          public_submissions: Schema.Boolean,
          public_web_form: Schema.Boolean,
          redirect_url: Schema.NullOr(Schema.String),
          scss: Schema.NullOr(Schema.String),
          shared_field_data: Schema.Struct({}),
          slack_webhook_url: Schema.NullOr(Schema.String),
          template_type: Schema.String,
          webhook_url: Schema.NullOr(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
