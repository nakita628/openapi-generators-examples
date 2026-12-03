import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        query: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        'team_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        time_zone: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['name', 'name:asc', 'name:desc']), 'name'),
        'include[]': v.optional(
          v.picklist([
            'escalation_policies',
            'teams',
            'integrations',
            'auto_pause_notifications_parameters',
          ]),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ services: v.array(ServiceSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServices: t.procedure
    .input(v.object({ service: ServiceSchema }))
    .output(v.object({ service: ServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'include[]': v.optional(
          v.picklist([
            'escalation_policies',
            'teams',
            'auto_pause_notifications_parameters',
            'integrations',
          ]),
        ),
      }),
    )
    .output(v.object({ service: ServiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesId: t.procedure
    .input(v.object({ id: v.string(), service: ServiceSchema }))
    .output(v.object({ service: ServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesIdAuditRecords: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdChangeEvents: t.procedure
    .input(
      v.object({
        id: v.string(),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(/YYYY-MM-DDThh:mm:ssZ/),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(/YYYY-MM-DDThh:mm:ssZ/),
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        'team_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'integration_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ change_events: v.array(ChangeEventSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdIntegrations: t.procedure
    .input(v.object({ id: v.string(), integration: IntegrationSchema }))
    .output(v.object({ integration: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdIntegrationsIntegrationId: t.procedure
    .input(
      v.object({
        id: v.string(),
        integration_id: v.string(),
        'include[]': v.optional(v.picklist(['services', 'vendors'])),
      }),
    )
    .output(v.object({ integration: IntegrationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdIntegrationsIntegrationId: t.procedure
    .input(v.object({ id: v.string(), integration_id: v.string(), integration: IntegrationSchema }))
    .output(v.object({ integration: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdRules: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        id: v.string(),
        'include[]': v.optional(v.literal('migrated_metadata')),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            migrated_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                "The date/time the service's Event Rules were converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
              ),
              v.metadata({ readOnly: true }),
            ),
            migrated_by: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('The API show URL at which the object is accessible'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description(
                "Reference to the user that converted the service's Event Rules to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
              ),
              v.metadata({ readOnly: true }),
            ),
            migrated_status: v.pipe(
              v.literal('completed'),
              v.description(
                "The status indicating whether the service's Event Rules were successfully converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
              ),
              v.metadata({ readOnly: true }),
            ),
            migrated_to: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('The API show URL at which the object is accessible'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description(
                "Reference to the Service Orchestration that the service's Event Rules were converted to. This property is only included if the `migrated_metadata` query parameter is provided.",
              ),
              v.metadata({ readOnly: true }),
            ),
            migrated_via: v.pipe(
              v.picklist(['API', 'UI']),
              v.description(
                'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.partial(
          v.object({
            rules: v.pipe(
              v.array(ServiceEventRuleSchema),
              v.description('The paginated list of Event Rules of the Service.'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdRules: t.procedure
    .input(v.object({ id: v.string(), rule: ServiceEventRuleSchema }))
    .output(v.partial(v.object({ rule: ServiceEventRuleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdRulesConvert: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          convert_status: v.pipe(
            v.string(),
            v.description('Did PagerDuty successfully create equivalent Event Orchestration rules'),
            v.metadata({ readOnly: true }),
          ),
          converted_to: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'the API URL at which the newly created Event Orchestration rules are accessible',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdRulesRuleId: t.procedure
    .input(v.object({ id: v.string(), rule_id: v.string() }))
    .output(v.partial(v.object({ rule: ServiceEventRuleSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdRulesRuleId: t.procedure
    .input(
      v.object({ id: v.string(), rule_id: v.string(), rule: v.optional(ServiceEventRuleSchema) }),
    )
    .output(v.partial(v.object({ rule: ServiceEventRuleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesIdRulesRuleId: t.procedure
    .input(v.object({ id: v.string(), rule_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFields: t.procedure
    .input(v.partial(v.object({ 'include[]': v.literal('field_options') })))
    .output(v.partial(v.object({ fields: v.array(ServiceCustomFieldsFieldReadModelSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesCustomFields: t.procedure
    .input(v.object({ field: ServiceCustomFieldsFieldCreateModelSchema }))
    .output(v.object({ field: ServiceCustomFieldsFieldReadModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldId: t.procedure
    .input(v.object({ field_id: v.string(), 'include[]': v.optional(v.literal('field_options')) }))
    .output(v.partial(v.object({ field: ServiceCustomFieldsFieldReadModelSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesCustomFieldsFieldId: t.procedure
    .input(v.object({ field_id: v.string(), field: ServiceCustomFieldsFieldUpdateModelSchema }))
    .output(v.partial(v.object({ field: ServiceCustomFieldsFieldReadModelSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesCustomFieldsFieldId: t.procedure
    .input(v.object({ field_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldIdFieldOptions: t.procedure
    .input(v.object({ field_id: v.string() }))
    .output(
      v.partial(
        v.object({ field_options: v.array(ServiceCustomFieldsFieldOptionReadModelSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      v.object({
        field_id: v.string(),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(v.partial(v.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(v.object({ field_id: v.string(), field_option_id: v.string() }))
    .output(v.partial(v.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      v.object({
        field_id: v.string(),
        field_option_id: v.string(),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(v.partial(v.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(v.object({ field_id: v.string(), field_option_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdCustomFieldsValues: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(v.object({ custom_fields: v.array(ServiceCustomFieldsFieldValueReadModelSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdCustomFieldsValues: t.procedure
    .input(
      v.object({
        id: v.string(),
        custom_fields: v.array(ServiceCustomFieldsFieldValueUpdateModelSchema),
      }),
    )
    .output(v.object({ custom_fields: v.array(ServiceCustomFieldsFieldValueReadModelSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdEnablements: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          enablements: v.pipe(
            v.array(FeatureEnablementSchema),
            v.description('Array of feature enablement settings.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdEnablementsFeatureName: t.procedure
    .input(
      v.object({
        id: v.string(),
        feature_name: v.literal('aiops'),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(v.partial(v.object({ enablement: FeatureEnablementSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
