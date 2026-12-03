import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        query: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        time_zone: z.string().exactOptional(),
        sort_by: z.enum(['name', 'name:asc', 'name:desc']).default('name').exactOptional(),
        'include[]': z
          .enum([
            'escalation_policies',
            'teams',
            'integrations',
            'auto_pause_notifications_parameters',
          ])
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ services: z.array(ServiceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServices: t.procedure
    .input(z.object({ service: ServiceSchema }))
    .output(z.object({ service: ServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .enum([
            'escalation_policies',
            'teams',
            'auto_pause_notifications_parameters',
            'integrations',
          ])
          .exactOptional(),
      }),
    )
    .output(z.object({ service: ServiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesId: t.procedure
    .input(z.object({ id: z.string(), service: ServiceSchema }))
    .output(z.object({ service: ServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServicesIdAuditRecords: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdChangeEvents: t.procedure
    .input(
      z.object({
        id: z.string(),
        since: z.iso
          .datetime({ offset: true })
          .regex(/YYYY-MM-DDThh:mm:ssZ/)
          .exactOptional(),
        until: z.iso
          .datetime({ offset: true })
          .regex(/YYYY-MM-DDThh:mm:ssZ/)
          .exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'integration_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(z.object({ change_events: z.array(ChangeEventSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdIntegrations: t.procedure
    .input(z.object({ id: z.string(), integration: IntegrationSchema }))
    .output(z.object({ integration: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdIntegrationsIntegrationId: t.procedure
    .input(
      z.object({
        id: z.string(),
        integration_id: z.string(),
        'include[]': z.enum(['services', 'vendors']).exactOptional(),
      }),
    )
    .output(z.object({ integration: IntegrationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdIntegrationsIntegrationId: t.procedure
    .input(z.object({ id: z.string(), integration_id: z.string(), integration: IntegrationSchema }))
    .output(z.object({ integration: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdRules: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        id: z.string(),
        'include[]': z.literal('migrated_metadata').exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          PaginationSchema,
          z.object({
            migrated_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  "The date/time the service's Event Rules were converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              })
              .exactOptional(),
            migrated_by: z
              .object({
                id: z.string().meta({ readOnly: true }).exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                    readOnly: true,
                  })
                  .exactOptional(),
                self: z
                  .url()
                  .meta({
                    description: 'The API show URL at which the object is accessible',
                    readOnly: true,
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Reference to the user that converted the service's Event Rules to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              })
              .exactOptional(),
            migrated_status: z
              .literal('completed')
              .meta({
                description:
                  "The status indicating whether the service's Event Rules were successfully converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              })
              .exactOptional(),
            migrated_to: z
              .object({
                id: z.string().meta({ readOnly: true }).exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
                    readOnly: true,
                  })
                  .exactOptional(),
                self: z
                  .url()
                  .meta({
                    description: 'The API show URL at which the object is accessible',
                    readOnly: true,
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Reference to the Service Orchestration that the service's Event Rules were converted to. This property is only included if the `migrated_metadata` query parameter is provided.",
                readOnly: true,
              })
              .exactOptional(),
            migrated_via: z
              .enum(['API', 'UI'])
              .meta({
                description:
                  'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
                readOnly: true,
              })
              .exactOptional(),
          }),
        ),
        z.object({
          rules: z
            .array(ServiceEventRuleSchema)
            .meta({ description: 'The paginated list of Event Rules of the Service.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdRules: t.procedure
    .input(z.object({ id: z.string(), rule: ServiceEventRuleSchema }))
    .output(z.object({ rule: ServiceEventRuleSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesIdRulesConvert: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        convert_status: z
          .string()
          .meta({
            description: 'Did PagerDuty successfully create equivalent Event Orchestration rules',
            readOnly: true,
          })
          .exactOptional(),
        converted_to: z
          .url()
          .meta({
            description:
              'the API URL at which the newly created Event Orchestration rules are accessible',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdRulesRuleId: t.procedure
    .input(z.object({ id: z.string(), rule_id: z.string() }))
    .output(z.object({ rule: ServiceEventRuleSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdRulesRuleId: t.procedure
    .input(
      z.object({
        id: z.string(),
        rule_id: z.string(),
        rule: ServiceEventRuleSchema.exactOptional(),
      }),
    )
    .output(z.object({ rule: ServiceEventRuleSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesIdRulesRuleId: t.procedure
    .input(z.object({ id: z.string(), rule_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFields: t.procedure
    .input(z.object({ 'include[]': z.literal('field_options').exactOptional() }))
    .output(z.object({ fields: z.array(ServiceCustomFieldsFieldReadModelSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesCustomFields: t.procedure
    .input(z.object({ field: ServiceCustomFieldsFieldCreateModelSchema }))
    .output(z.object({ field: ServiceCustomFieldsFieldReadModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldId: t.procedure
    .input(
      z.object({ field_id: z.string(), 'include[]': z.literal('field_options').exactOptional() }),
    )
    .output(z.object({ field: ServiceCustomFieldsFieldReadModelSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesCustomFieldsFieldId: t.procedure
    .input(z.object({ field_id: z.string(), field: ServiceCustomFieldsFieldUpdateModelSchema }))
    .output(z.object({ field: ServiceCustomFieldsFieldReadModelSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesCustomFieldsFieldId: t.procedure
    .input(z.object({ field_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldIdFieldOptions: t.procedure
    .input(z.object({ field_id: z.string() }))
    .output(
      z.object({
        field_options: z.array(ServiceCustomFieldsFieldOptionReadModelSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServicesCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      z.object({
        field_id: z.string(),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(
      z.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(z.object({ field_id: z.string(), field_option_id: z.string() }))
    .output(
      z.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      z.object({
        field_id: z.string(),
        field_option_id: z.string(),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(
      z.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(z.object({ field_id: z.string(), field_option_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdCustomFieldsValues: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        custom_fields: z.array(ServiceCustomFieldsFieldValueReadModelSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdCustomFieldsValues: t.procedure
    .input(
      z.object({
        id: z.string(),
        custom_fields: z.array(ServiceCustomFieldsFieldValueUpdateModelSchema),
      }),
    )
    .output(z.object({ custom_fields: z.array(ServiceCustomFieldsFieldValueReadModelSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesIdEnablements: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        enablements: z
          .array(FeatureEnablementSchema)
          .meta({ description: 'Array of feature enablement settings.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServicesIdEnablementsFeatureName: t.procedure
    .input(
      z.object({
        id: z.string(),
        feature_name: z.literal('aiops'),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(z.object({ enablement: FeatureEnablementSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
