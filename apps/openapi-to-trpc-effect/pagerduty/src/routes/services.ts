import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AuditRecordResponseSchemaSchema,
  ChangeEventSchema,
  FeatureEnablementSchema,
  IntegrationSchema,
  PaginationSchema,
  ServiceCustomFieldsFieldCreateModelSchema,
  ServiceCustomFieldsFieldOptionReadModelSchema,
  ServiceCustomFieldsFieldOptionUpdateModelSchema,
  ServiceCustomFieldsFieldReadModelSchema,
  ServiceCustomFieldsFieldUpdateModelSchema,
  ServiceCustomFieldsFieldValueReadModelSchema,
  ServiceCustomFieldsFieldValueUpdateModelSchema,
  ServiceEventRuleSchema,
  ServiceSchema,
} from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'team_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          time_zone: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['name', 'name:asc', 'name:desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('name')),
          ),
          'include[]': Schema.optionalKey(
            Schema.Literals([
              'escalation_policies',
              'teams',
              'integrations',
              'auto_pause_notifications_parameters',
            ]),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ services: Schema.Array(ServiceSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service: ServiceSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ service: ServiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'include[]': Schema.optionalKey(
            Schema.Literals([
              'escalation_policies',
              'teams',
              'auto_pause_notifications_parameters',
              'integrations',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ service: ServiceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, service: ServiceSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ service: ServiceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdAuditRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditRecordResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdChangeEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(/YYYY-MM-DDThh:mm:ssZ/),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.isPattern(/YYYY-MM-DDThh:mm:ssZ/),
            ),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'team_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          'integration_ids[]': Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ change_events: Schema.optionalKey(Schema.Array(ChangeEventSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, integration: IntegrationSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ integration: IntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdIntegrationsIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          integration_id: Schema.String,
          'include[]': Schema.optionalKey(Schema.Literals(['services', 'vendors'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ integration: IntegrationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdIntegrationsIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          integration_id: Schema.String,
          integration: IntegrationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ integration: IntegrationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          'include[]': Schema.optionalKey(Schema.Literal('migrated_metadata')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({
            migrated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "The date/time the service's Event Rules were converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              }),
            ),
            migrated_by: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                    readOnly: true,
                  }),
                ),
                self: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: 'The API show URL at which the object is accessible',
                    readOnly: true,
                  }),
                ),
              }).annotate({
                description:
                  "Reference to the user that converted the service's Event Rules to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              }),
            ),
            migrated_status: Schema.optionalKey(
              Schema.Literal('completed').annotate({
                description:
                  "The status indicating whether the service's Event Rules were successfully converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              }),
            ),
            migrated_to: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                    readOnly: true,
                  }),
                ),
                self: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description: 'The API show URL at which the object is accessible',
                    readOnly: true,
                  }),
                ),
              }).annotate({
                description:
                  "Reference to the Service Orchestration that the service's Event Rules were converted to. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              }),
            ),
            migrated_via: Schema.optionalKey(
              Schema.Literals(['API', 'UI']).annotate({
                description:
                  'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
                readOnly: true,
              }),
            ),
          })
          const M2 = Schema.Struct({
            rules: Schema.optionalKey(
              Schema.Array(ServiceEventRuleSchema).annotate({
                description: 'The paginated list of Event Rules of the Service.',
              }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, rule: ServiceEventRuleSchema })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ rule: Schema.optionalKey(ServiceEventRuleSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdRulesConvert: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convert_status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Did PagerDuty successfully create equivalent Event Orchestration rules',
              readOnly: true,
            }),
          ),
          converted_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'the API URL at which the newly created Event Orchestration rules are accessible',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdRulesRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, rule_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ rule: Schema.optionalKey(ServiceEventRuleSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          rule_id: Schema.String,
          rule: Schema.optionalKey(ServiceEventRuleSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ rule: Schema.optionalKey(ServiceEventRuleSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesIdRulesRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, rule_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('field_options')) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(ServiceCustomFieldsFieldReadModelSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field: ServiceCustomFieldsFieldCreateModelSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ field: ServiceCustomFieldsFieldReadModelSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_id: Schema.String,
          'include[]': Schema.optionalKey(Schema.Literal('field_options')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field: Schema.optionalKey(ServiceCustomFieldsFieldReadModelSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesCustomFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_id: Schema.String,
          field: ServiceCustomFieldsFieldUpdateModelSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field: Schema.optionalKey(ServiceCustomFieldsFieldReadModelSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesCustomFieldsFieldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldIdFieldOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_options: Schema.optionalKey(
            Schema.Array(ServiceCustomFieldsFieldOptionReadModelSchema),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_id: Schema.String,
          field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_option: Schema.optionalKey(ServiceCustomFieldsFieldOptionReadModelSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_id: Schema.String, field_option_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_option: Schema.optionalKey(ServiceCustomFieldsFieldOptionReadModelSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_id: Schema.String,
          field_option_id: Schema.String,
          field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_option: Schema.optionalKey(ServiceCustomFieldsFieldOptionReadModelSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_id: Schema.String, field_option_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdCustomFieldsValues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_fields: Schema.optionalKey(
            Schema.Array(ServiceCustomFieldsFieldValueReadModelSchema),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdCustomFieldsValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          custom_fields: Schema.Array(ServiceCustomFieldsFieldValueUpdateModelSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_fields: Schema.Array(ServiceCustomFieldsFieldValueReadModelSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdEnablements: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enablements: Schema.optionalKey(
            Schema.Array(FeatureEnablementSchema).annotate({
              description: 'Array of feature enablement settings.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdEnablementsFeatureName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          feature_name: Schema.Literal('aiops'),
          enablement: FeatureEnablementSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ enablement: Schema.optionalKey(FeatureEnablementSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
