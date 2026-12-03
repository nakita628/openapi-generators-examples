import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcknowledgeLogEntrySchema,
  AddonReferenceSchema,
  AddonSchema,
  AlertGroupingSettingSchema,
  AlertSchema,
  AlertUpdateSchema,
  AnalyticsIncidentMetricsEscalationPolicySchema,
  AnalyticsIncidentMetricsSchema,
  AnalyticsModelSchema,
  AnalyticsPdAdvanceUsageFilterSchema,
  AnalyticsRawIncidentResponsesSchema,
  AnalyticsRawIncidentSchema,
  AnalyticsRawResponderIncidentsSchema,
  AnalyticsRawUserSchema,
  AnalyticsResponderFilterSchema,
  AnalyticsResponderMetricsSchema,
  AnalyticsUserFilterSchema,
  AnalyticsUserMetricsSchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  AuditRecordResponseSchemaSchema,
  AutomationActionsActionClassificationEnumSchema,
  AutomationActionsInvocationSchema,
  AutomationActionsProcessAutomationJobActionPostBodySchema,
  AutomationActionsProcessAutomationJobActionPutBodySchema,
  AutomationActionsProcessAutomationJobActionSchema,
  AutomationActionsProcessAutomationJobActionWithTeamsSchema,
  AutomationActionsRunnerRunbookBodySchema,
  AutomationActionsRunnerRunbookPostBodySchema,
  AutomationActionsRunnerSchema,
  AutomationActionsRunnerSidecarBodySchema,
  AutomationActionsRunnerSidecarPostBodySchema,
  AutomationActionsScriptActionPostBodySchema,
  AutomationActionsScriptActionPutBodySchema,
  AutomationActionsScriptActionSchema,
  AutomationActionsScriptActionWithTeamsSchema,
  AutomationActionsUserPermissionsSchema,
  BusinessServiceSchema,
  ChangeEventSchema,
  ConferenceBridgeSchema,
  CreateOAuthClientRequestSchema,
  CreateScheduleRequestSchema,
  CursorPaginationSchema,
  CustomFieldValueChangeLogEntrySchema,
  CustomFieldsEditableFieldOptionSchema,
  CustomFieldsEditableFieldSchema,
  CustomFieldsEditableFieldValueSchema,
  CustomFieldsFieldOptionSchema,
  CustomFieldsFieldSchema,
  CustomFieldsFieldValueSchema,
  CustomFieldsFieldWithOptionsSchema,
  CustomShiftSchema,
  DelegateLogEntrySchema,
  EditableTemplateSchema,
  EmailContactMethodSchema,
  EnrichmentRecordSchema,
  EnrichmentSchemaSchema,
  EntityReferenceSchema,
  EscalateLogEntrySchema,
  EscalationPolicyReferenceSchema,
  EscalationPolicySchema,
  EventAssignmentStrategySchema,
  EventEnrichmentAssociationSchema,
  EventEnrichmentDefaultSchema,
  EventEnrichmentOrchestrationPathSchema,
  EventEnrichmentReferenceSchema,
  EventEnrichmentSchema,
  EventEnrichmentsSchema,
  EventResponseSchema,
  EventRuleSchema,
  EventSchema,
  ExhaustEscalationPathLogEntrySchema,
  ExtensionSchema,
  ExtensionSchemaSchema,
  FeatureEnablementSchema,
  FieldValueChangeLogEntrySchema,
  HandoffNotificationRuleSchema,
  ImpactSchema,
  ImpactorSchema,
  IncidentBodySchema,
  IncidentNoteSchema,
  IncidentReferenceSchema,
  IncidentReviewActionItemSchema,
  IncidentReviewListItemSchema,
  IncidentReviewMarkerSchema,
  IncidentReviewSchema,
  IncidentSchema,
  IncidentTypeCustomFieldWithOptionsSchema,
  IncidentTypeCustomFieldsSchema,
  IncidentTypeReferenceSchema,
  IncidentTypeSchema,
  IncidentWorkflowActionSchema,
  IncidentWorkflowInstanceSchema,
  IncidentWorkflowSchema,
  IncidentWorkflowTriggerSchema,
  IntegrationSchema,
  IpAllowListSchema,
  IpAllowListUpdateSchema,
  LicenseReferenceSchema,
  LicenseWithCountsSchema,
  LiveListResponseSchema,
  MaintenanceWindowSchema,
  NotificationRuleSchema,
  NotificationSchema,
  NotificationSubscribableSchema,
  NotificationSubscriberSchema,
  NotificationSubscriberWithContextSchema,
  NotificationSubscriptionSchema,
  NotificationSubscriptionWithContextSchema,
  NotifyLogEntrySchema,
  OAuthClientSchema,
  OAuthDelegationSchema,
  OncallSchema,
  OrchestrationCacheVariableExternalDataSchema,
  OrchestrationCacheVariableRecentValueSchema,
  OrchestrationCacheVariableTriggerEventCountSchema,
  OrchestrationGlobalSchema,
  OrchestrationIntegrationSchema,
  OrchestrationRouterSchema,
  OrchestrationSchema,
  OrchestrationUnroutedSchema,
  OrchestrationWarningIneligibleSchema,
  OrchestrationWarningInvalidDataSchema,
  OverrideSchema,
  OverrideShiftSchema,
  PaginationSchema,
  PhoneContactMethodSchema,
  PriorityReferenceSchema,
  PrioritySchema,
  PushContactMethodSchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  RecommendedRuleSchema,
  RelatedIncidentMachineLearningRelationshipSchema,
  RelatedIncidentServiceDependencyRelationshipSchema,
  RenderedTemplateSchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  ResponderRequestSchema,
  RotationResponseSchema,
  RotationSchema,
  RulesetSchema,
  SREMemorySchema,
  ScheduleResponseSchema,
  ScheduleSchema,
  ServiceCustomFieldsFieldCreateModelSchema,
  ServiceCustomFieldsFieldOptionReadModelSchema,
  ServiceCustomFieldsFieldOptionUpdateModelSchema,
  ServiceCustomFieldsFieldReadModelSchema,
  ServiceCustomFieldsFieldUpdateModelSchema,
  ServiceCustomFieldsFieldValueReadModelSchema,
  ServiceCustomFieldsFieldValueUpdateModelSchema,
  ServiceEventRuleSchema,
  ServiceNowCredentialsInputSchema,
  ServiceNowCredentialsSchema,
  ServiceNowIntegrationSchema,
  ServiceNowTableInputSchema,
  ServiceNowTableSchema,
  ServiceOrchestrationSchema,
  ServiceReferenceSchema,
  ServiceSchema,
  ShiftMemberSchema,
  SnoozeLogEntrySchema,
  StandardAppliedSchema,
  StandardSchema,
  StatusDashboardSchema,
  StatusPageImpactSchema,
  StatusPagePostPostRequestSchema,
  StatusPagePostPutRequestSchema,
  StatusPagePostSchema,
  StatusPagePostUpdateRequestSchema,
  StatusPagePostUpdateSchema,
  StatusPagePostmortemRequestSchema,
  StatusPagePostmortemSchema,
  StatusPageSchema,
  StatusPageServiceSchema,
  StatusPageSeveritySchema,
  StatusPageStatusSchema,
  StatusPageSubscriptionSchema,
  StatusUpdateNotificationRuleSchema,
  StatusUpdateSchema,
  TagSchema,
  TeamReferenceSchema,
  TeamSchema,
  TemplateSchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
  UserOAuthDelegationsSchema,
  UserReferenceSchema,
  UserSchema,
  UserSessionSchema,
  V3ScheduleReferenceSchema,
  VendorSchema,
  WebhookSubscriptionSchema,
  WhatsAppContactMethodSchema,
  WorkflowIntegrationConnectionSchema,
  WorkflowIntegrationSchema,
  ZonedDateTimeSchema,
} from './components'

export const contract = {
  postEntityTypeIdChangeTags: oc
    .route({
      method: 'POST',
      path: '/{entity_type}/{id}/change_tags',
      tags: ['Tags'],
      summary: 'Assign tags',
      description:
        'Assign existing or new tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
      successDescription: 'The tags were added and/or removed.',
    })
    .input(
      z.object({
        entity_type: z.enum(['users', 'teams', 'escalation_policies']),
        id: z.string(),
        add: z
          .array(
            z.object({
              type: z.enum(['tag', 'tag_reference']),
              label: z
                .string()
                .max(191)
                .meta({ description: 'The label of the tag. Should be used when type is "tag".' })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description: 'The id of the tag. Should be used when type is "tag_reference".',
                  readOnly: true,
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
          })
          .exactOptional(),
        remove: z
          .array(
            z.object({
              type: z.literal('tag_reference'),
              id: z.string().meta({ description: 'The id of the tag', readOnly: true }),
            }),
          )
          .meta({ description: 'Array of tag references to remove from the entity.' })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getEntityTypeIdTags: oc
    .route({
      method: 'GET',
      path: '/{entity_type}/{id}/tags',
      tags: ['Tags'],
      summary: 'Get tags for entities',
      description:
        'Get related tags for Users, Teams or Escalation Policies.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
      successDescription: 'An array of tags.',
    })
    .input(
      z.object({
        entity_type: z.enum(['users', 'teams', 'escalation_policies']),
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ tags: z.array(TagSchema) }))),
  getAbilities: oc
    .route({
      method: 'GET',
      path: '/abilities',
      tags: ['Abilities'],
      summary: 'List abilities',
      description:
        'List all of your account\'s abilities, by name.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
      successDescription: 'An array of ability names.',
    })
    .output(
      z.object({
        abilities: z
          .array(z.string().meta({ description: 'A single ability, as a name.', readOnly: true }))
          .meta({ description: 'The set of abilities your account has.' }),
      }),
    ),
  getAbilitiesId: oc
    .route({
      method: 'GET',
      path: '/abilities/{id}',
      tags: ['Abilities'],
      summary: 'Test an ability',
      description:
        'Test whether your account has a given ability.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
      successStatus: 204,
      successDescription: 'The account has the requested ability.',
    })
    .input(z.object({ id: z.string() })),
  getAddons: oc
    .route({
      method: 'GET',
      path: '/addons',
      tags: ['Add-ons'],
      summary: 'List installed Add-ons',
      description:
        "List all of the Add-ons installed on your account.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.read`\n",
      successDescription: 'A paginated array of installed Add-ons.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'include[]': z.literal('services').exactOptional(),
        'service_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        filter: z.enum(['full_page_addon', 'incident_show_addon']).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ addons: z.array(AddonReferenceSchema) }))),
  postAddons: oc
    .route({
      method: 'POST',
      path: '/addons',
      tags: ['Add-ons'],
      summary: 'Install an Add-on',
      description:
        "Install an Add-on for your account.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nGiven a configuration containing a `src` parameter, that URL will be embedded in an `iframe` on a page that's available to users from a drop-down menu.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
      successStatus: 201,
      successDescription: 'The Add-on that was installed.',
    })
    .input(z.object({ addon: AddonSchema }))
    .output(z.object({ addon: AddonReferenceSchema })),
  getAddonsId: oc
    .route({
      method: 'GET',
      path: '/addons/{id}',
      tags: ['Add-ons'],
      summary: 'Get an Add-on',
      description:
        "Get details about an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.read`\n",
      successDescription: 'The requested Add-on.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ addon: AddonSchema })),
  putAddonsId: oc
    .route({
      method: 'PUT',
      path: '/addons/{id}',
      tags: ['Add-ons'],
      summary: 'Update an Add-on',
      description:
        "Update an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nGiven a configuration containing a `src` parameter, that URL will be embedded in an `iframe` on a page that's available to users from a drop-down menu.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
      successDescription: 'The Add-on that was updated.',
    })
    .input(z.object({ id: z.string(), addon: AddonSchema }))
    .output(z.object({ addon: AddonSchema })),
  deleteAddonsId: oc
    .route({
      method: 'DELETE',
      path: '/addons/{id}',
      tags: ['Add-ons'],
      summary: 'Delete an Add-on',
      description:
        "Remove an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
      successStatus: 204,
      successDescription: 'The Add-on was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getAlertGroupingSettings: oc
    .route({
      method: 'GET',
      path: '/alert_grouping_settings',
      tags: ['Alert Grouping Settings'],
      summary: 'List alert grouping settings',
      description:
        'List all of your alert grouping settings including both single service settings and global content based settings.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'An array of alert grouping settings.',
    })
    .input(
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'service_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        alert_grouping_settings: z
          .array(AlertGroupingSettingSchema)
          .meta({ description: 'The list of alert grouping settings your account has.' }),
      }),
    ),
  postAlertGroupingSettings: oc
    .route({
      method: 'POST',
      path: '/alert_grouping_settings',
      tags: ['Alert Grouping Settings'],
      summary: 'Create an Alert Grouping Setting',
      description:
        'Create a new Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nThis endpoint will be used to create an instance of AlertGroupingSettings for either one service or many services that are in the alert group setting.\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 201,
      successDescription: 'The new Alert Grouping Setting.',
    })
    .input(z.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(z.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
  getAlertGroupingSettingsId: oc
    .route({
      method: 'GET',
      path: '/alert_grouping_settings/{id}',
      tags: ['Alert Grouping Settings'],
      summary: 'Get an Alert Grouping Setting',
      description:
        'Get an existing Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The Alert Grouping Setting.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
  putAlertGroupingSettingsId: oc
    .route({
      method: 'PUT',
      path: '/alert_grouping_settings/{id}',
      tags: ['Alert Grouping Settings'],
      summary: 'Update an Alert Grouping Setting',
      description:
        'Update an Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nif `services` are not provided in the request, then the existing services will not be removed from the setting.\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The updated Alert Grouping Setting.',
    })
    .input(z.object({ id: z.string(), alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(z.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
  deleteAlertGroupingSettingsId: oc
    .route({
      method: 'DELETE',
      path: '/alert_grouping_settings/{id}',
      tags: ['Alert Grouping Settings'],
      summary: 'Delete an Alert Grouping Setting',
      description:
        'Delete an existing Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 204,
      successDescription: 'The Alert Grouping Setting was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  postAnalyticsMetricsIncidentsAll: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/incidents/all',
      tags: ['Analytics'],
      summary: 'Get aggregated incident data',
      description:
        'Provides aggregated enriched metrics for incidents.\n\nThe provided metrics are aggregated by day, week, month using the aggregate_unit parameter, or for the entire period if no aggregate_unit is provided.\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    })
    .input(AnalyticsModelSchema)
    .output(
      z.intersection(
        z.object({
          data: z
            .array(
              z.object({
                mean_assignment_count: z
                  .int()
                  .meta({
                    description:
                      'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
                  })
                  .exactOptional(),
                mean_engaged_seconds: z
                  .int()
                  .meta({
                    description:
                      'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
                  })
                  .exactOptional(),
                mean_engaged_user_count: z
                  .int()
                  .meta({
                    description:
                      'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
                  })
                  .exactOptional(),
                mean_seconds_to_engage: z
                  .int()
                  .meta({
                    description:
                      'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
                  })
                  .exactOptional(),
                mean_seconds_to_first_ack: z
                  .int()
                  .meta({
                    description:
                      'Mean time between the start of an incident, and the first responder to acknowledge.',
                  })
                  .exactOptional(),
                mean_seconds_to_mobilize: z
                  .int()
                  .meta({
                    description:
                      'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
                  })
                  .exactOptional(),
                mean_seconds_to_resolve: z
                  .int()
                  .meta({
                    description:
                      'Mean time from when an incident was triggered until it was resolved.',
                  })
                  .exactOptional(),
                mean_user_defined_engaged_seconds: z
                  .int()
                  .meta({
                    description:
                      'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                  })
                  .exactOptional(),
                p50_seconds_to_first_ack: z
                  .int()
                  .meta({
                    description:
                      'Median time between the start of an incident, and the first responder to acknowledge.',
                  })
                  .exactOptional(),
                p50_seconds_to_resolve: z
                  .int()
                  .meta({
                    description:
                      'Median time from when an incident was triggered until it was resolved.',
                  })
                  .exactOptional(),
                p75_seconds_to_first_ack: z
                  .int()
                  .meta({
                    description:
                      '75th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                  })
                  .exactOptional(),
                p75_seconds_to_resolve: z
                  .int()
                  .meta({
                    description:
                      '75th percentile for the time when an incident was triggered until it was resolved.',
                  })
                  .exactOptional(),
                p90_seconds_to_first_ack: z
                  .int()
                  .meta({
                    description:
                      '90th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                  })
                  .exactOptional(),
                p90_seconds_to_resolve: z
                  .int()
                  .meta({
                    description:
                      '90th percentile for the time when an incident was triggered until it was resolved.',
                  })
                  .exactOptional(),
                p95_seconds_to_first_ack: z
                  .int()
                  .meta({
                    description:
                      '95th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                  })
                  .exactOptional(),
                p95_seconds_to_resolve: z
                  .int()
                  .meta({
                    description:
                      '95th percentile for the time when an incident was triggered until it was resolved.',
                  })
                  .exactOptional(),
                range_start: z
                  .string()
                  .meta({
                    description:
                      'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
                  })
                  .exactOptional(),
                service_id: z
                  .string()
                  .meta({
                    description:
                      'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
                  })
                  .exactOptional(),
                service_name: z
                  .string()
                  .meta({
                    description:
                      'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
                  })
                  .exactOptional(),
                team_id: z
                  .string()
                  .meta({
                    description:
                      'ID of the team to which the incident was assigned. Not included when aggregating by all.',
                  })
                  .exactOptional(),
                team_name: z
                  .string()
                  .meta({
                    description:
                      'Name of the team to which the incident was assigned. Not included when aggregating by all.',
                  })
                  .exactOptional(),
                total_business_hour_interruptions: z
                  .int()
                  .meta({
                    description:
                      'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
                  })
                  .exactOptional(),
                total_engaged_seconds: z
                  .int()
                  .meta({
                    description:
                      'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
                  })
                  .exactOptional(),
                total_escalation_count: z
                  .int()
                  .meta({
                    description:
                      'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
                  })
                  .exactOptional(),
                total_incident_count: z
                  .int()
                  .meta({ description: 'The total number of incidents that were created.' })
                  .exactOptional(),
                total_incidents_acknowledged: z
                  .int()
                  .meta({
                    description:
                      'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
                  })
                  .exactOptional(),
                total_incidents_auto_resolved: z
                  .any()
                  .meta({
                    description:
                      'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
                  })
                  .exactOptional(),
                total_incidents_manual_escalated: z
                  .int()
                  .meta({
                    description: 'The total count of incidents that were manually escalated.',
                  })
                  .exactOptional(),
                total_incidents_reassigned: z
                  .int()
                  .meta({ description: 'The total count of incidents that were reassigned.' })
                  .exactOptional(),
                total_incidents_timeout_escalated: z
                  .int()
                  .meta({
                    description:
                      'The total count of incidents that were escalated due to timeouts.',
                  })
                  .exactOptional(),
                total_interruptions: z
                  .int()
                  .meta({ description: 'Total number of unique interruptions.' })
                  .exactOptional(),
                total_notifications: z
                  .int()
                  .meta({
                    description:
                      'The total count of incident notifications sent via email, SMS, phone call and push.',
                  })
                  .exactOptional(),
                total_off_hour_interruptions: z
                  .int()
                  .meta({
                    description:
                      'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
                  })
                  .exactOptional(),
                total_sleep_hour_interruptions: z
                  .int()
                  .meta({
                    description:
                      'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
                  })
                  .exactOptional(),
                total_snoozed_seconds: z
                  .int()
                  .meta({ description: 'Total number of seconds incidents were snoozed.' })
                  .exactOptional(),
                total_user_defined_engaged_seconds: z
                  .int()
                  .meta({
                    description:
                      'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                  })
                  .exactOptional(),
                up_time_pct: z
                  .number()
                  .meta({
                    description:
                      'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
        AnalyticsModelSchema,
      ),
    ),
  postAnalyticsMetricsIncidentsEscalationPolicies: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/incidents/escalation_policies',
      tags: ['Analytics'],
      summary: 'Get aggregated escalation policy data',
      description:
        'Provides aggregated metrics for incidents aggregated into units of time by escalation policy.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#escalation-policy-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      successDescription:
        'Only returns data for escalation policies that match the filters and have data.',
    })
    .input(AnalyticsModelSchema)
    .output(
      z.intersection(
        z.object({ data: z.array(AnalyticsIncidentMetricsEscalationPolicySchema).exactOptional() }),
        AnalyticsModelSchema,
      ),
    ),
  postAnalyticsMetricsIncidentsEscalationPoliciesAll: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/incidents/escalation_policies/all',
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all escalation policies',
      description:
        'Provides aggregated metrics across all escalation policies.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#escalation-policy-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      successDescription:
        'Only returns data for escalation policies that match the filters and have data.',
    })
    .input(AnalyticsModelSchema)
    .output(
      z.intersection(
        z.object({ data: z.array(AnalyticsIncidentMetricsEscalationPolicySchema).exactOptional() }),
        AnalyticsModelSchema,
      ),
    ),
  postAnalyticsMetricsIncidentsServices: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/incidents/services',
      tags: ['Analytics'],
      summary: 'Get aggregated service data',
      description:
        "Provides aggregated metrics for incidents aggregated into units of time by service.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#services-list).\nData can be aggregated by day, week or month in addition to by service, or provided just as a collection of aggregates for each service in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a 'range_start' timestamp.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n",
      successDescription: 'Only returns data for services that match the filters and have data.',
    })
    .input(AnalyticsModelSchema)
    .output(
      z.intersection(
        z.object({ data: z.array(AnalyticsIncidentMetricsSchema).exactOptional() }),
        AnalyticsModelSchema,
      ),
    ),
  postAnalyticsMetricsIncidentsServicesAll: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/incidents/services/all',
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all services',
      description:
        'Provides aggregated metrics across all services.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#services-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      successDescription: 'Only returns data for services that match the filters and have data.',
    })
    .input(AnalyticsModelSchema)
    .output(
      z.intersection(
        z.object({ data: z.array(AnalyticsIncidentMetricsSchema).exactOptional() }),
        AnalyticsModelSchema,
      ),
    ),
  postAnalyticsMetricsIncidentsTeams: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/incidents/teams',
      tags: ['Analytics'],
      summary: 'Get aggregated team data',
      description:
        "Provides aggregated metrics for incidents aggregated into units of time by team.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#teams-list).\nData can be aggregated by day, week or month in addition to by team, or provided just as a collection of aggregates for each team in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a 'range_start' timestamp.\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n",
      successDescription: 'Only returns data for teams that match the filters and have data.',
    })
    .input(AnalyticsModelSchema)
    .output(
      z.intersection(
        z.object({ data: z.array(AnalyticsIncidentMetricsSchema).exactOptional() }),
        AnalyticsModelSchema,
      ),
    ),
  postAnalyticsMetricsIncidentsTeamsAll: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/incidents/teams/all',
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all teams',
      description:
        'Provides aggregated metrics across all teams.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#teams-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      successDescription: 'Only returns data for teams that match the filters and have data.',
    })
    .input(AnalyticsModelSchema)
    .output(
      z.intersection(
        z.object({ data: z.array(AnalyticsIncidentMetricsSchema).exactOptional() }),
        AnalyticsModelSchema,
      ),
    ),
  postAnalyticsMetricsPdAdvanceUsageFeatures: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/pd_advance_usage/features',
      tags: ['Analytics'],
      summary: 'Get aggregated PD Advance usage data',
      description:
        'Provides aggregated metrics for the usage of PD Advance.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    })
    .input(AnalyticsPdAdvanceUsageFilterSchema)
    .output(
      z.intersection(
        z.object({
          data: z
            .array(
              z.object({
                feature_id: z
                  .string()
                  .meta({ description: 'Which feature of PD Advance was used.' })
                  .exactOptional(),
                total_credits_used: z
                  .int()
                  .meta({ description: 'How many credits were used by this feature.' })
                  .exactOptional(),
                total_use_count: z
                  .int()
                  .meta({ description: 'How many times this feature was used.' })
                  .exactOptional(),
                total_proactive_credits_used: z
                  .int()
                  .meta({
                    description:
                      'How many of the credits used were initiated by PD Advance rather than a user.',
                  })
                  .exactOptional(),
                total_proactive_use_count: z
                  .int()
                  .meta({
                    description:
                      'How many times this feature was initiated by PD Advance rather than a user.',
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
        AnalyticsPdAdvanceUsageFilterSchema,
      ),
    ),
  postAnalyticsMetricsRespondersAll: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/responders/all',
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all responders',
      description:
        'Provides aggregated incident metrics for all selected responders.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#responders-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      successDescription: 'Only returns data for responders that match the filters and have data.',
    })
    .input(AnalyticsResponderFilterSchema)
    .output(
      z.intersection(
        z.object({ data: z.array(AnalyticsResponderMetricsSchema).exactOptional() }),
        AnalyticsResponderFilterSchema,
      ),
    ),
  postAnalyticsMetricsRespondersTeams: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/responders/teams',
      tags: ['Analytics'],
      summary: 'Get responder data aggregated by team',
      description:
        'Provides incident metrics aggregated by responder.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#responders-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      successDescription:
        'Only returns data for responders and teams that match the filters and have data.',
    })
    .input(AnalyticsResponderFilterSchema)
    .output(
      z.intersection(
        z.object({ data: z.array(AnalyticsResponderMetricsSchema).exactOptional() }),
        AnalyticsResponderFilterSchema,
      ),
    ),
  postAnalyticsMetricsUsersAll: oc
    .route({
      method: 'POST',
      path: '/analytics/metrics/users/all',
      tags: ['Analytics'],
      summary: 'Get aggregated metrics for all users',
      description:
        'Provides aggregated metrics across all users within their account. This endpoint provides summary statistics about user activity and performance.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
      successDescription: 'Returns user metrics aggregated across the account',
    })
    .input(AnalyticsUserFilterSchema)
    .output(
      z.object({
        data: z.array(AnalyticsUserMetricsSchema).exactOptional(),
        filters: z
          .object({
            created_at_start: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The start of the date range used for filtering' })
              .exactOptional(),
            created_at_end: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The end of the date range used for filtering' })
              .exactOptional(),
            team_ids: z
              .array(z.string())
              .meta({ description: 'The team IDs used for filtering' })
              .exactOptional(),
          })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone used for the results' })
          .exactOptional(),
      }),
    ),
  postAnalyticsRawIncidents: oc
    .route({
      method: 'POST',
      path: '/analytics/raw/incidents',
      tags: ['Analytics'],
      summary: 'Get raw data - multiple incidents',
      description:
        'Provides enriched incident data and metrics for multiple incidents.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    })
    .input(
      z.object({
        filters: z
          .object({
            created_at_start: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
                examples: ['2023-05-01T00:00:00-04:00'],
              })
              .exactOptional(),
            created_at_end: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                examples: ['2023-06-01T00:00:00-04:00'],
              })
              .exactOptional(),
            updated_after: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
              })
              .exactOptional(),
            urgency: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where urgency matches the filter value.',
                examples: ['high'],
              })
              .exactOptional(),
            major: z
              .boolean()
              .meta({
                description:
                  'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                examples: [true],
              })
              .exactOptional(),
            team_ids: z
              .array(z.string())
              .meta({
                description:
                  'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
              })
              .exactOptional(),
            service_ids: z
              .array(z.string())
              .meta({
                description:
                  'An array of service IDs. Only results related to these services will be returned.',
                examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
              })
              .exactOptional(),
            priority_ids: z
              .array(z.string())
              .meta({
                description: 'The priority_ids filter applied to the results.',
                examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
              })
              .exactOptional(),
            priority_names: z
              .array(z.string())
              .meta({
                description: 'The priority_names filter applied to the results.',
                examples: [['P1', 'P2', 'P3']],
              })
              .exactOptional(),
            incident_type_ids: z
              .array(z.string())
              .meta({
                description:
                  'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                examples: [['PIJ90N7', 'PKL73Z2']],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Filters the result, only show incidents that match the conditions passed in the filter.',
          })
          .exactOptional(),
        starting_after: z
          .string()
          .meta({
            description: 'A cursor to indicate the reference point that the results should follow',
          })
          .exactOptional(),
        ending_before: z
          .string()
          .meta({
            description: 'A cursor to indicate the reference point that the results should precede',
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
          })
          .exactOptional(),
        order_by: z
          .enum(['created_at', 'seconds_to_resolve'])
          .meta({
            description: "The column to use for ordering the results. Defaults to 'created_at'.",
          })
          .exactOptional(),
        limit: z
          .int()
          .positive()
          .max(1000)
          .meta({
            description:
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            examples: [20],
          })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone to use for the results.', examples: ['Etc/UTC'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        first: z
          .string()
          .meta({ description: 'Cursor to identify the first object in the response.' }),
        last: z
          .string()
          .meta({ description: 'Cursor to identify the last object in the response.' }),
        limit: z.int().meta({ description: 'Number of results to include in the batch.' }),
        more: z
          .boolean()
          .meta({
            description: 'Indicates if there are more resources available than were returned.',
          }),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'The order in which the results were sorted;  asc for ascending, desc for descending.',
          }),
        order_by: z
          .enum(['created_at', 'seconds_to_resolve', 'updated_at'])
          .meta({ description: 'The column that was used for ordering the results.' }),
        filters: z
          .object({
            created_at_start: z
              .string()
              .meta({
                description:
                  'The lower boundary for the created_at range filter applied to the results.',
              })
              .exactOptional(),
            created_at_end: z
              .string()
              .meta({
                description:
                  'The upper boundary for the created_at range filter applied to the results.',
              })
              .exactOptional(),
            urgency: z
              .enum(['high', 'low'])
              .meta({ description: 'The urgency filter applied to the results.' })
              .exactOptional(),
            major: z
              .boolean()
              .meta({
                description:
                  'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
              })
              .exactOptional(),
            team_ids: z
              .array(z.string())
              .meta({ description: 'The team_ids filter applied to the results.' })
              .exactOptional(),
            service_ids: z
              .array(z.string())
              .meta({ description: 'The service_ids filter applied to the results.' })
              .exactOptional(),
            priority_ids: z
              .array(z.string())
              .max(5)
              .meta({ description: 'The priority_ids filter applied to the results.' })
              .exactOptional(),
            priority_names: z
              .array(z.string())
              .max(5)
              .meta({ description: 'The priority_names filter applied to the results.' })
              .exactOptional(),
            incident_type_ids: z
              .array(z.string())
              .meta({ description: 'The incident_type_ids filter applied to the results.' })
              .exactOptional(),
          })
          .meta({ description: 'A collection of filters that were applied to the results.' })
          .exactOptional(),
        time_zone: z.string().meta({ description: 'The time zone that the results are in.' }),
        data: z.array(AnalyticsRawIncidentSchema),
      }),
    ),
  getAnalyticsRawIncidentsId: oc
    .route({
      method: 'GET',
      path: '/analytics/raw/incidents/{id}',
      tags: ['Analytics'],
      summary: 'Get raw data - single incident',
      description:
        'Provides enriched incident data and metrics for a single incident.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.read`\n',
    })
    .input(z.object({ id: z.string() }))
    .output(AnalyticsRawIncidentSchema),
  getAnalyticsRawIncidentsIdResponses: oc
    .route({
      method: 'GET',
      path: '/analytics/raw/incidents/{id}/responses',
      tags: ['Analytics'],
      summary: 'Get raw responses from a single incident',
      description:
        'Provides enriched responder data for a single incident.\n\nExample metrics include Time to Respond, Responder Type, and Response Status. See metric definitions below.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\nScoped OAuth requires: `analytics.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .int()
          .positive()
          .max(1000)
          .meta({
            description:
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            examples: [20],
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
          })
          .exactOptional(),
        order_by: z
          .literal('requested_at')
          .meta({ description: 'The column to use for ordering the results.' })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone to use for the results.', examples: ['Etc/UTC'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        incident_id: z
          .string()
          .meta({ description: 'The Incident ID passed into the request.' })
          .exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Number of results to include in the batch.' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'The order in which the results were sorted; asc for ascending, desc for descending.',
          })
          .exactOptional(),
        order_by: z
          .literal('requested_at')
          .meta({ description: 'The column that was used for ordering the results.' })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone that the results are in.' })
          .exactOptional(),
        responses: z.array(AnalyticsRawIncidentResponsesSchema).exactOptional(),
      }),
    ),
  postAnalyticsRawRespondersResponderIdIncidents: oc
    .route({
      method: 'POST',
      path: '/analytics/raw/responders/{responder_id}/incidents',
      tags: ['Analytics'],
      summary: 'Get raw incidents for a single responder_id',
      description:
        'Provides enriched incident data and metrics for a specific responder.\n\nExample metrics include Mean Seconds to Resolve, Mean Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    })
    .input(
      z.object({
        responder_id: z.string(),
        filters: z
          .object({
            created_at_start: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
                examples: ['2023-05-01T00:00:00-04:00'],
              })
              .exactOptional(),
            created_at_end: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                examples: ['2023-06-01T00:00:00-04:00'],
              })
              .exactOptional(),
            urgency: z
              .string()
              .meta({
                description:
                  'Filters the result, showing only the incidents where urgency matches the filter value.',
                examples: ['high'],
              })
              .exactOptional(),
            major: z
              .boolean()
              .meta({
                description:
                  'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                examples: [true],
              })
              .exactOptional(),
            team_ids: z
              .array(z.string())
              .meta({
                description:
                  'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
              })
              .exactOptional(),
            service_ids: z
              .array(z.string())
              .meta({
                description:
                  'An array of service IDs. Only results related to these services will be returned.',
                examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
              })
              .exactOptional(),
            priority_ids: z
              .array(z.string())
              .meta({
                description: 'The priority_ids filter applied to the results.',
                examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
              })
              .exactOptional(),
            priority_names: z
              .array(z.string())
              .meta({
                description: 'The priority_names filter applied to the results.',
                examples: [['P1', 'P2', 'P3']],
              })
              .exactOptional(),
            incident_type_ids: z
              .array(z.string())
              .meta({
                description:
                  'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                examples: [['PIJ90N7', 'PKL73Z2']],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Filters the result, only show incidents that match the conditions passed in the filter.',
          })
          .exactOptional(),
        starting_after: z
          .string()
          .meta({
            description: 'A cursor to indicate the reference point that the results should follow',
          })
          .exactOptional(),
        ending_before: z
          .string()
          .meta({
            description: 'A cursor to indicate the reference point that the results should precede',
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
          })
          .exactOptional(),
        order_by: z
          .literal('incident_created_at')
          .meta({
            description:
              'The column to use for ordering the results. Defaults to `incident_created_at`.',
          })
          .exactOptional(),
        limit: z
          .int()
          .positive()
          .max(1000)
          .meta({
            description:
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            examples: [20],
          })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone to use for the results.', examples: ['Etc/UTC'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        first: z
          .string()
          .meta({ description: 'Cursor to identify the first object in the response.' })
          .exactOptional(),
        last: z
          .string()
          .meta({ description: 'Cursor to identify the last object in the response.' })
          .exactOptional(),
        responder_id: z
          .string()
          .meta({ description: 'The Responder ID passed into the request.' })
          .exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Number of results to include in the batch.' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'The order in which the results were sorted; asc for ascending, desc for descending.',
          })
          .exactOptional(),
        order_by: z
          .literal('incident_created_at')
          .meta({ description: 'The column that was used for ordering the results.' })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone that the results are in.' })
          .exactOptional(),
        filters: z
          .object({
            created_at_start: z
              .string()
              .meta({
                description:
                  'The lower boundary for the created_at range filter applied to the results.',
              })
              .exactOptional(),
            created_at_end: z
              .string()
              .meta({
                description:
                  'The upper boundary for the created_at range filter applied to the results.',
              })
              .exactOptional(),
            urgency: z
              .enum(['high', 'low'])
              .meta({ description: 'The urgency filter applied to the results.' })
              .exactOptional(),
            major: z
              .boolean()
              .meta({
                description:
                  'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
              })
              .exactOptional(),
            team_ids: z
              .array(z.string())
              .meta({ description: 'The team_ids filter applied to the results.' })
              .exactOptional(),
            service_ids: z
              .array(z.string())
              .meta({ description: 'The service_ids filter applied to the results.' })
              .exactOptional(),
            priority_ids: z
              .array(z.string())
              .max(5)
              .meta({ description: 'The priority_ids filter applied to the results.' })
              .exactOptional(),
            priority_names: z
              .array(z.string())
              .max(5)
              .meta({ description: 'The priority_names filter applied to the results.' })
              .exactOptional(),
            incident_type_ids: z
              .array(z.string())
              .meta({ description: 'The incident_type_ids filter applied to the results.' })
              .exactOptional(),
          })
          .meta({ description: 'A collection of filters that were applied to the results.' })
          .exactOptional(),
        data: z.array(AnalyticsRawResponderIncidentsSchema).exactOptional(),
      }),
    ),
  postAnalyticsRawUsers: oc
    .route({
      method: 'POST',
      path: '/analytics/raw/users',
      tags: ['Analytics'],
      summary: 'Get raw user analytics data',
      description:
        'Allows users to retrieve a raw list of user analytics data within their account. This endpoint provides detailed data about user activity and account configuration.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    })
    .input(AnalyticsUserFilterSchema)
    .output(
      z.object({
        first: z
          .string()
          .meta({ description: 'Cursor to identify the first object in the response.' })
          .exactOptional(),
        last: z
          .string()
          .meta({ description: 'Cursor to identify the last object in the response.' })
          .exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Number of results to include in the batch.' })
          .exactOptional(),
        more: z
          .boolean()
          .meta({
            description: 'Indicates if there are more resources available than were returned.',
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .meta({
            description:
              'The order in which the results were sorted; asc for ascending, desc for descending.',
          })
          .exactOptional(),
        order_by: z
          .string()
          .default('name')
          .meta({ description: 'The column that was used for ordering the results.' })
          .exactOptional(),
        filters: z
          .object({
            created_at_start: z
              .string()
              .meta({
                description:
                  'The lower boundary for the created_at range filter applied to the results.',
              })
              .exactOptional(),
            created_at_end: z
              .string()
              .meta({
                description:
                  'The upper boundary for the created_at range filter applied to the results.',
              })
              .exactOptional(),
            team_ids: z
              .array(z.string())
              .meta({ description: 'The team_ids filter applied to the results.' })
              .exactOptional(),
            roles: z
              .array(z.string())
              .meta({ description: 'The roles filter applied to the results.' })
              .exactOptional(),
          })
          .meta({ description: 'A collection of filters that were applied to the results.' })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'The time zone that the results are in.' })
          .exactOptional(),
        data: z.array(AnalyticsRawUserSchema).exactOptional(),
      }),
    ),
  getAuditRecords: oc
    .route({
      method: 'GET',
      path: '/audit/records',
      tags: ['Audit'],
      summary: 'List audit records',
      description:
        'List audit trail records matching provided query params or default criteria.\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nOnly admins, account owners, or global API tokens on PagerDuty account [pricing plans](https://www.pagerduty.com/pricing) with the "Audit Trail" feature can access this endpoint.\n\nFor other role based access to audit records by resource ID, see the resource\'s API documentation.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      successDescription: 'Records matching the query criteria.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        'root_resource_types[]': z
          .enum([
            'users',
            'teams',
            'schedules',
            'escalation_policies',
            'services',
            'ip_allow_lists',
          ])
          .meta({ examples: ['users'] })
          .exactOptional(),
        actor_type: z
          .enum(['user_reference', 'api_key_reference', 'app_reference'])
          .meta({ examples: ['user_reference'] })
          .exactOptional(),
        actor_id: z
          .string()
          .meta({ examples: ['P123456'] })
          .exactOptional(),
        method_type: z
          .enum(['browser', 'oauth', 'api_token', 'identity_provider', 'other'])
          .meta({
            description:
              'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
          })
          .exactOptional(),
        method_truncated_token: z
          .string()
          .meta({ examples: ['3xyz'] })
          .exactOptional(),
        'actions[]': z
          .enum(['create', 'update', 'delete'])
          .meta({ description: 'The action executed on the aggregate\n' })
          .exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema),
  getAutomationActionsActions: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions',
      tags: ['Automation Actions'],
      summary: 'List Automation Actions',
      description:
        'Lists Automation Actions matching provided query params.\n\nThe returned records are sorted by action name in alphabetical order.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n',
      successDescription: 'An array of actions',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        runner_id: z.string().exactOptional(),
        classification: AutomationActionsActionClassificationEnumSchema.exactOptional(),
        team_id: z.string().exactOptional(),
        service_id: z.string().exactOptional(),
        action_type: z
          .enum(['script', 'process_automation'])
          .meta({ examples: ['process_automation'] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({
            actions: z.array(
              z.xor([
                z.intersection(
                  AutomationActionsScriptActionSchema,
                  z.object({ action_type: z.literal('script') }),
                ),
                z.intersection(
                  AutomationActionsProcessAutomationJobActionSchema,
                  z.object({ action_type: z.literal('process_automation') }),
                ),
              ]),
            ),
          }),
          z.object({ privileges: AutomationActionsUserPermissionsSchema.exactOptional() }),
        ),
        CursorPaginationSchema,
      ),
    ),
  postAutomationActionsActions: oc
    .route({
      method: 'POST',
      path: '/automation_actions/actions',
      tags: ['Automation Actions'],
      summary: 'Create an Automation Action',
      description: 'Create a Script, Process Automation, or Runbook Automation action\n',
      successStatus: 201,
      successDescription: 'Action information',
    })
    .input(
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionPostBodySchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionPostBodySchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    )
    .output(
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionWithTeamsSchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    ),
  getAutomationActionsActionsId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}',
      tags: ['Automation Actions'],
      summary: 'Get an Automation Action',
      description: 'Get an Automation Action\n',
      successDescription: 'Action information',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionWithTeamsSchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    ),
  putAutomationActionsActionsId: oc
    .route({
      method: 'PUT',
      path: '/automation_actions/actions/{id}',
      tags: ['Automation Actions'],
      summary: 'Update an Automation Action',
      description: 'Updates an Automation Action\n',
      successDescription: 'Action information',
    })
    .input(
      z.object({
        id: z.string(),
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionPutBodySchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionPutBodySchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    )
    .output(
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionWithTeamsSchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    ),
  deleteAutomationActionsActionsId: oc
    .route({
      method: 'DELETE',
      path: '/automation_actions/actions/{id}',
      tags: ['Automation Actions'],
      summary: 'Delete an Automation Action',
      description: 'Delete an Automation Action\n',
      successStatus: 204,
      successDescription: 'Deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  postAutomationActionsActionsIdInvocations: oc
    .route({
      method: 'POST',
      path: '/automation_actions/actions/{id}/invocations',
      tags: ['Automation Actions'],
      summary: 'Create an Invocation',
      description: 'Invokes an Action\n',
      successStatus: 201,
      successDescription: 'Created invocation',
    })
    .input(
      z.object({
        id: z.string(),
        invocation: z.object({
          metadata: z.object({ incident_id: z.string(), alert_id: z.string().exactOptional() }),
        }),
      }),
    )
    .output(
      z.object({ invocation: z.intersection(AutomationActionsInvocationSchema, z.object({})) }),
    ),
  getAutomationActionsActionsIdServices: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/services',
      tags: ['Automation Actions'],
      summary: 'Get all service references associated with an Automation Action',
      description: 'Gets all service references associated with an Automation Action',
      successDescription: 'An array of service references',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ services: z.array(ServiceReferenceSchema).exactOptional() })),
  postAutomationActionsActionsIdServices: oc
    .route({
      method: 'POST',
      path: '/automation_actions/actions/{id}/services',
      tags: ['Automation Actions'],
      summary: 'Associate an Automation Action with a service',
      description: 'Associate an Automation Action with a service\n',
      successStatus: 201,
      successDescription: 'The action-service association was created',
    })
    .input(z.object({ id: z.string(), service: ServiceReferenceSchema }))
    .output(z.object({ service: ServiceReferenceSchema })),
  getAutomationActionsActionsIdServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/services/{service_id}',
      tags: ['Automation Actions'],
      summary: 'Get the details of an Automation Action / service relation',
      description: 'Gets the details of a Automation Action / service relation',
      successDescription: 'Service reference',
    })
    .input(z.object({ id: z.string(), service_id: z.string() }))
    .output(z.object({ service: ServiceReferenceSchema.exactOptional() })),
  deleteAutomationActionsActionsIdServicesServiceId: oc
    .route({
      method: 'DELETE',
      path: '/automation_actions/actions/{id}/services/{service_id}',
      tags: ['Automation Actions'],
      summary: 'Disassociate an Automation Action from a service',
      description: 'Disassociate an Automation Action from a service\n',
      successStatus: 204,
      successDescription: 'Ok.',
    })
    .input(z.object({ id: z.string(), service_id: z.string() })),
  getAutomationActionsActionsIdTeams: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/teams',
      tags: ['Automation Actions'],
      summary: 'Get all team references associated with an Automation Action',
      description: 'Gets all team references associated with an Automation Action',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ teams: z.array(TeamReferenceSchema).exactOptional() })),
  postAutomationActionsActionsIdTeams: oc
    .route({
      method: 'POST',
      path: '/automation_actions/actions/{id}/teams',
      tags: ['Automation Actions'],
      summary: 'Associate an Automation Action with a team',
      description: 'Associate an Automation Action with a team\n',
      successStatus: 201,
      successDescription: 'The action-team association was created',
    })
    .input(z.object({ id: z.string(), team: TeamReferenceSchema }))
    .output(z.object({ team: TeamReferenceSchema })),
  getAutomationActionsActionsIdTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/teams/{team_id}',
      tags: ['Automation Actions'],
      summary: 'Get the details of an Automation Action / team relation',
      description: 'Gets the details of an Automation Action / team relation',
    })
    .input(z.object({ id: z.string(), team_id: z.string() }))
    .output(z.object({ team: TeamReferenceSchema.exactOptional() })),
  deleteAutomationActionsActionsIdTeamsTeamId: oc
    .route({
      method: 'DELETE',
      path: '/automation_actions/actions/{id}/teams/{team_id}',
      tags: ['Automation Actions'],
      summary: 'Disassociate an Automation Action from a team',
      description: 'Disassociate an Automation Action from a team\n',
      successStatus: 204,
      successDescription: 'Ok.',
    })
    .input(z.object({ id: z.string(), team_id: z.string() })),
  getAutomationActionsInvocations: oc
    .route({
      method: 'GET',
      path: '/automation_actions/invocations',
      tags: ['Automation Actions'],
      summary: 'List Invocations',
      description: 'List Invocations\n',
      successDescription: 'Invocations matching the criteria',
    })
    .input(
      z.object({
        invocation_state: z
          .enum([
            'prepared',
            'created',
            'sent',
            'queued',
            'running',
            'aborted',
            'completed',
            'error',
            'unknown',
          ])
          .meta({
            description:
              'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
            examples: ['sent'],
          })
          .exactOptional(),
        not_invocation_state: AutomationActionsInvocationStateSchemaParamsSchema.exactOptional(),
        incident_id: z
          .string()
          .meta({ examples: ['Q2LAR4ADCXC8IB'] })
          .exactOptional(),
        action_id: z
          .string()
          .meta({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        invocations: z
          .array(AutomationActionsInvocationSchema)
          .meta({
            description:
              'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
          }),
      }),
    ),
  getAutomationActionsInvocationsId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/invocations/{id}',
      tags: ['Automation Actions'],
      summary: 'Get an Invocation',
      description: 'Get an Automation Action Invocation\n',
      successDescription: 'Invocation information',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ invocation: AutomationActionsInvocationSchema })),
  getAutomationActionsRunners: oc
    .route({
      method: 'GET',
      path: '/automation_actions/runners',
      tags: ['Automation Actions'],
      summary: 'List Automation Action runners',
      description:
        'Lists Automation Action runners matching provided query params.\nThe returned records are sorted by runner name in alphabetical order.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n',
      successDescription: 'Runners matching the criteria.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('associated_actions').meta({ examples: ['associated_actions'] }))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({ runners: z.array(AutomationActionsRunnerSchema).exactOptional() }),
          z.object({ privileges: AutomationActionsUserPermissionsSchema.exactOptional() }),
        ),
        CursorPaginationSchema,
      ),
    ),
  postAutomationActionsRunners: oc
    .route({
      method: 'POST',
      path: '/automation_actions/runners',
      tags: ['Automation Actions'],
      summary: 'Create an Automation Action runner.',
      description: 'Create a Process Automation or a Runbook Automation runner.\n',
      successStatus: 201,
      successDescription: 'Runner information',
    })
    .input(
      z.object({
        runner: z.xor([
          z.intersection(
            AutomationActionsRunnerSidecarPostBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerSidecarPostBody') }),
          ),
          z.intersection(
            AutomationActionsRunnerRunbookPostBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerRunbookPostBody') }),
          ),
        ]),
      }),
    )
    .output(
      z.object({
        runner: z.intersection(
          AutomationActionsRunnerSchema,
          z.object({
            secret: z
              .string()
              .meta({ description: 'Secret used for authentication of sidecar runner_types' })
              .exactOptional(),
          }),
        ),
      }),
    ),
  getAutomationActionsRunnersId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/runners/{id}',
      tags: ['Automation Actions'],
      summary: 'Get an Automation Action runner',
      description: 'Get an Automation Action runner\n',
      successDescription: 'Runner information',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ runner: AutomationActionsRunnerSchema })),
  putAutomationActionsRunnersId: oc
    .route({
      method: 'PUT',
      path: '/automation_actions/runners/{id}',
      tags: ['Automation Actions'],
      summary: 'Update an Automation Action runner',
      description: 'Update an Automation Action runner\n',
      successDescription: 'Runner information',
    })
    .input(
      z.object({
        id: z.string(),
        runner: z.xor([
          z.intersection(
            AutomationActionsRunnerSidecarBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerSidecarBody') }),
          ),
          z.intersection(
            AutomationActionsRunnerRunbookBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerRunbookBody') }),
          ),
        ]),
      }),
    )
    .output(z.object({ runner: AutomationActionsRunnerSchema })),
  deleteAutomationActionsRunnersId: oc
    .route({
      method: 'DELETE',
      path: '/automation_actions/runners/{id}',
      tags: ['Automation Actions'],
      summary: 'Delete an Automation Action runner',
      description: 'Delete an Automation Action runner\n',
      successStatus: 204,
      successDescription: 'Deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getAutomationActionsRunnersIdTeams: oc
    .route({
      method: 'GET',
      path: '/automation_actions/runners/{id}/teams',
      tags: ['Automation Actions'],
      summary: 'Get all team references associated with a runner',
      description: 'Gets all team references associated with a runner',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ teams: z.array(TeamReferenceSchema).exactOptional() })),
  postAutomationActionsRunnersIdTeams: oc
    .route({
      method: 'POST',
      path: '/automation_actions/runners/{id}/teams',
      tags: ['Automation Actions'],
      summary: 'Associate a runner with a team',
      description: 'Associate a runner with a team\n',
      successStatus: 201,
      successDescription: 'The runner-team association that was created.',
    })
    .input(z.object({ id: z.string(), team: TeamReferenceSchema }))
    .output(z.object({ team: TeamReferenceSchema })),
  getAutomationActionsRunnersIdTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/runners/{id}/teams/{team_id}',
      tags: ['Automation Actions'],
      summary: 'Get the details of a runner / team relation',
      description: 'Gets the details of a runner / team relation',
    })
    .input(z.object({ id: z.string(), team_id: z.string() }))
    .output(z.object({ team: TeamReferenceSchema.exactOptional() })),
  deleteAutomationActionsRunnersIdTeamsTeamId: oc
    .route({
      method: 'DELETE',
      path: '/automation_actions/runners/{id}/teams/{team_id}',
      tags: ['Automation Actions'],
      summary: 'Disassociate a runner from a team',
      description: 'Disassociates a runner from a team\n',
      successStatus: 204,
      successDescription: 'Ok.',
    })
    .input(z.object({ id: z.string(), team_id: z.string() })),
  getBusinessServices: oc
    .route({
      method: 'GET',
      path: '/business_services',
      tags: ['Business Services'],
      summary: 'List Business Services',
      description:
        'List existing Business Services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'A paginated array of services.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ business_services: z.array(BusinessServiceSchema) }),
      ),
    ),
  postBusinessServices: oc
    .route({
      method: 'POST',
      path: '/business_services',
      tags: ['Business Services'],
      summary: 'Create a Business Service',
      description:
        'Create a new Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nThere is a limit of 5,000 business services per account. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The Business Service that was created.',
    })
    .input(
      z.object({
        business_service: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the Business Service.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the Business Service.' })
              .exactOptional(),
            point_of_contact: z
              .string()
              .meta({ description: 'The owner of the Business Service.' })
              .exactOptional(),
            team: z
              .object({ id: z.string().meta({ description: 'The Team ID' }).exactOptional() })
              .meta({ description: 'Reference to the team that owns the Business Service.' })
              .exactOptional(),
          })
          .meta({ description: 'The Business Service to be created' })
          .exactOptional(),
      }),
    )
    .output(z.object({ business_service: BusinessServiceSchema })),
  getBusinessServicesId: oc
    .route({
      method: 'GET',
      path: '/business_services/{id}',
      tags: ['Business Services'],
      summary: 'Get a Business Service',
      description:
        'Get details about an existing Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The service business requested.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ business_service: BusinessServiceSchema })),
  putBusinessServicesId: oc
    .route({
      method: 'PUT',
      path: '/business_services/{id}',
      tags: ['Business Services'],
      summary: 'Update a Business Service',
      description:
        'Update an existing Business Service. NOTE that this endpoint also accepts the PATCH verb.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The Business Service that was updated.',
    })
    .input(
      z.object({
        id: z.string(),
        business_service: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the Business Service.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the Business Service.' })
              .exactOptional(),
            point_of_contact: z
              .string()
              .meta({ description: 'The owner of the Business Service.' })
              .exactOptional(),
            team: z
              .object({ id: z.string().meta({ description: 'The team ID' }).exactOptional() })
              .meta({ description: 'Reference to the team that owns the Business Service.' })
              .exactOptional(),
          })
          .meta({ description: 'The Business Service to be created' })
          .exactOptional(),
      }),
    )
    .output(z.object({ business_service: BusinessServiceSchema })),
  deleteBusinessServicesId: oc
    .route({
      method: 'DELETE',
      path: '/business_services/{id}',
      tags: ['Business Services'],
      summary: 'Delete a Business Service',
      description:
        "Delete an existing Business Service.\n\nOnce the service is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n",
      successStatus: 204,
      successDescription: 'The Business Service was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  postBusinessServicesIdAccountSubscription: oc
    .route({
      method: 'POST',
      path: '/business_services/{id}/account_subscription',
      tags: ['Business Services'],
      summary: 'Create Business Service Account Subscription',
      description:
        'Subscribe your Account to a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ account_is_subscribed: z.boolean() })),
  deleteBusinessServicesIdAccountSubscription: oc
    .route({
      method: 'DELETE',
      path: '/business_services/{id}/account_subscription',
      tags: ['Business Services'],
      summary: 'Delete Business Service Account Subscription',
      description:
        'Unsubscribe your Account from a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
      successStatus: 204,
      successDescription: 'The account was unsubscribed successfully.',
    })
    .input(z.object({ id: z.string() })),
  getBusinessServicesIdSubscribers: oc
    .route({
      method: 'GET',
      path: '/business_services/{id}/subscribers',
      tags: ['Business Services'],
      summary: 'List Business Service Subscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Business Service.\n\n<!-- theme: warning -->\n> Users must be added through `POST /business_services/{id}/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        z.intersection(
          PaginationSchema,
          z.object({ subscribers: z.array(NotificationSubscriberSchema).exactOptional() }),
        ),
        z.object({
          account_id: z
            .string()
            .meta({ description: 'The ID of the account belonging to the subscriber entity' })
            .exactOptional(),
        }),
      ),
    ),
  postBusinessServicesIdSubscribers: oc
    .route({
      method: 'POST',
      path: '/business_services/{id}/subscribers',
      tags: ['Business Services'],
      summary: 'Create Business Service Subscribers',
      description:
        'Subscribe the given entities to the given Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional(),
      }),
    ),
  getBusinessServicesIdSupportingServicesImpacts: oc
    .route({
      method: 'GET',
      path: '/business_services/{id}/supporting_services/impacts',
      tags: ['Business Services'],
      summary:
        'List the supporting Business Services for the given Business Service Id, sorted by impacted status.',
      description:
        'Retrieve of Business Services that support the given Business Service sorted by highest Impact with `status` included.\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\nScoped OAuth requires: `services.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
        'ids[]': z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          LiveListResponseSchema,
          z.object({ services: z.array(ImpactSchema).exactOptional() }),
        ),
        z.object({
          additional_fields: z
            .object({ total_impacted_count: z.int().exactOptional() })
            .exactOptional(),
        }),
      ),
    ),
  postBusinessServicesIdUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/business_services/{id}/unsubscribe',
      tags: ['Business Services'],
      summary: 'Remove Business Service Subscribers',
      description:
        'Unsubscribes the matching Subscribers from a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        deleted_count: z.number(),
        unauthorized_count: z.number(),
        non_existent_count: z.number(),
      }),
    ),
  getBusinessServicesImpactors: oc
    .route({
      method: 'GET',
      path: '/business_services/impactors',
      tags: ['Business Services'],
      summary: 'List Impactors affecting Business Services',
      description:
        'Retrieve a list of Impactors for the top-level Business Services on the account. Impactors are currently limited to Incidents.\n\nThis endpoint does not return an exhaustive list of Impactors but rather provides access to the highest priority Impactors for the Business Services in question up to the limit of 200.\n\nTo get Impactors for a specific set of Business Services, use the `ids[]` parameter.\n\nThe returned Impactors are sorted first by priority and secondarily by their creation date.\nScoped OAuth requires: `services.read`\n',
    })
    .input(z.object({ 'ids[]': z.string().exactOptional() }))
    .output(
      z.intersection(
        LiveListResponseSchema,
        z.object({ impactors: z.array(ImpactorSchema).exactOptional() }),
      ),
    ),
  getBusinessServicesImpacts: oc
    .route({
      method: 'GET',
      path: '/business_services/impacts',
      tags: ['Business Services'],
      summary: 'List Business Services sorted by impacted status',
      description:
        'Retrieve a list top-level Business Services sorted by highest Impact with `status` included.\nWhen called without the `ids[]` parameter, this endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter.\nScoped OAuth requires: `services.read`\n',
    })
    .input(
      z.object({
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
        'ids[]': z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          LiveListResponseSchema,
          z.object({ services: z.array(ImpactSchema).exactOptional() }),
        ),
        z.object({
          additional_fields: z
            .object({ total_impacted_count: z.int().exactOptional() })
            .exactOptional(),
        }),
      ),
    ),
  getBusinessServicesPriorityThresholds: oc
    .route({
      method: 'GET',
      path: '/business_services/priority_thresholds',
      tags: ['Business Services'],
      summary:
        'Get the global priority threshold for a Business Service to be considered impacted by an Incident',
      description:
        'Retrieves the priority threshold information for an account.  Currently, there is a `global_threshold` that can be set for the account.  Incidents that have a priority meeting or exceeding this threshold will be considered impacting on any Business Service that depends on the Service to which the Incident belongs.\nScoped OAuth requires: `services.read`\n',
    })
    .output(
      z.object({
        global_threshold: z
          .object({ id: z.string().exactOptional(), order: z.int().exactOptional() })
          .nullable()
          .exactOptional(),
      }),
    ),
  putBusinessServicesPriorityThresholds: oc
    .route({
      method: 'PUT',
      path: '/business_services/priority_thresholds',
      tags: ['Business Services'],
      summary: 'Set the Account-level priority threshold for Business Service impact.',
      description:
        'Set the Account-level priority threshold for Business Service.\nScoped OAuth requires: `services.write`\n',
    })
    .input(
      z
        .object({ global_threshold: z.object({ id: z.string().min(1), order: z.number() }) })
        .meta({ description: '' }),
    )
    .output(
      z
        .object({ global_threshold: z.object({ id: z.string(), order: z.number() }) })
        .meta({ description: '' }),
    ),
  deleteBusinessServicesPriorityThresholds: oc.route({
    method: 'DELETE',
    path: '/business_services/priority_thresholds',
    tags: ['Business Services'],
    summary: 'Deletes the account-level priority threshold for Business Service impact',
    description:
      'Clears the Priority Threshold for the account.  If the priority threshold is cleared, any Incident with a Priority set will be able to impact Business Services.\nScoped OAuth requires: `services.write`\n',
    successStatus: 204,
    successDescription: 'The Priority Threshold for the account was successfully cleared.',
  }),
  getChangeEvents: oc
    .route({
      method: 'GET',
      path: '/change_events',
      tags: ['Change Events'],
      summary: 'List Change Events',
      description:
        'List all of the existing Change Events.\n\nScoped OAuth requires: `change_events.read`\n',
      successDescription: 'The array of Change Events returned by the query.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'integration_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        since: z.iso
          .datetime({ offset: true })
          .regex(/YYYY-MM-DDThh:mm:ssZ/)
          .exactOptional(),
        until: z.iso
          .datetime({ offset: true })
          .regex(/YYYY-MM-DDThh:mm:ssZ/)
          .exactOptional(),
      }),
    )
    .output(z.object({ change_events: z.array(ChangeEventSchema).exactOptional() })),
  postChangeEvents: oc.route({
    method: 'POST',
    path: '/change_events',
    tags: ['Change Events'],
    summary: 'Create a Change Event',
    description:
      'Sending Change Events is documented as part of the V2 Events API. See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api).\n',
    successStatus: 202,
    successDescription:
      'See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api) in the V2 Events API reference.',
  }),
  getChangeEventsId: oc
    .route({
      method: 'GET',
      path: '/change_events/{id}',
      tags: ['Change Events'],
      summary: 'Get a Change Event',
      description:
        'Get details about an existing Change Event.\n\nScoped OAuth requires: `change_events.read`\n',
      successDescription: 'The Change Event requested.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ change_event: ChangeEventSchema.exactOptional() })),
  putChangeEventsId: oc
    .route({
      method: 'PUT',
      path: '/change_events/{id}',
      tags: ['Change Events'],
      summary: 'Update a Change Event',
      description:
        'Update an existing Change Event\n\nScoped OAuth requires: `change_events.write`\n',
      successDescription: 'The Change Event that was updated.',
    })
    .input(z.object({ id: z.string(), change_event: ChangeEventSchema }))
    .output(z.object({ change_event: ChangeEventSchema.exactOptional() })),
  getEnrichmentIntegrationsServicenow: oc
    .route({
      method: 'GET',
      path: '/enrichment/integrations/servicenow',
      tags: ['Enrichment Integrations'],
      summary: 'List ServiceNow integrations',
      description:
        'Lists the ServiceNow enrichment integrations for the account, including their CMDB tables, field mappings, and credentials. Because only one integration is allowed per account, this returns at most one integration.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      successDescription:
        'The list of ServiceNow enrichment integrations for the account. Returns at most one integration due to product limits.',
    })
    .output(
      z.object({
        integrations: z
          .array(ServiceNowIntegrationSchema)
          .meta({ description: 'The list of ServiceNow enrichment integrations.' })
          .exactOptional(),
      }),
    ),
  postEnrichmentIntegrationsServicenow: oc
    .route({
      method: 'POST',
      path: '/enrichment/integrations/servicenow',
      tags: ['Enrichment Integrations'],
      summary: 'Create a ServiceNow integration',
      description:
        'Creates a ServiceNow enrichment integration with one or more CMDB table configurations. Only one integration is allowed per account. Each CMDB table must define between 2 and 20 field mappings, and an integration may contain at most 8 tables. Credentials are managed separately through the credentials endpoints.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      successStatus: 201,
      successDescription: 'The ServiceNow enrichment integration was created successfully.',
    })
    .input(
      z.object({
        name: z.string().max(100).meta({ description: 'The name of the integration.' }),
        description: z
          .string()
          .max(500)
          .meta({ description: 'An optional description of the integration.' })
          .exactOptional(),
        cmdb_tables: z
          .array(ServiceNowTableInputSchema)
          .min(1)
          .max(8)
          .meta({
            description:
              'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
          }),
      }),
    )
    .output(z.object({ integration: ServiceNowIntegrationSchema.exactOptional() })),
  getEnrichmentIntegrationsServicenowIntegrationId: oc
    .route({
      method: 'GET',
      path: '/enrichment/integrations/servicenow/{integration_id}',
      tags: ['Enrichment Integrations'],
      summary: 'Get a ServiceNow integration',
      description:
        'Retrieves a single ServiceNow enrichment integration by ID, including its CMDB tables, field mappings, the current sync status of each table, and credentials.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      successDescription:
        'The requested ServiceNow enrichment integration, including its CMDB tables, field mappings, and credentials.',
    })
    .input(z.object({ integration_id: z.string() }))
    .output(z.object({ integration: ServiceNowIntegrationSchema.exactOptional() })),
  deleteEnrichmentIntegrationsServicenowIntegrationId: oc
    .route({
      method: 'DELETE',
      path: '/enrichment/integrations/servicenow/{integration_id}',
      tags: ['Enrichment Integrations'],
      summary: 'Delete a ServiceNow integration',
      description:
        'Deletes a ServiceNow enrichment integration, including all of its CMDB table configurations and their generated enrichment schemas, and disables any associated data synchronization.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      successStatus: 204,
      successDescription: 'The ServiceNow integration was deleted successfully.',
    })
    .input(z.object({ integration_id: z.string() })),
  postEnrichmentIntegrationsServicenowIntegrationIdTables: oc
    .route({
      method: 'POST',
      path: '/enrichment/integrations/servicenow/{integration_id}/tables',
      tags: ['Enrichment Integrations'],
      summary: 'Add a CMDB table',
      description:
        'Adds a new ServiceNow CMDB table configuration to an existing integration. An integration may contain at most 8 tables. New tables are created with `status: disabled`; enable synchronization separately once the configuration has been validated.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      successStatus: 201,
      successDescription: 'The CMDB table was added to the integration successfully.',
    })
    .input(z.object({ integration_id: z.string(), cmdb_table: ServiceNowTableInputSchema }))
    .output(z.object({ cmdb_table: ServiceNowTableSchema.exactOptional() })),
  putEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: oc
    .route({
      method: 'PUT',
      path: '/enrichment/integrations/servicenow/{integration_id}/tables/{table_id}',
      tags: ['Enrichment Integrations'],
      summary: 'Update a CMDB table',
      description:
        'Replaces a ServiceNow CMDB table configuration. This is a full replacement — all fields, including `ci_table_name` and the complete `field_mappings` list, must be provided. A table can only be updated while its synchronization is disabled and before its initial backfill has started.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      successDescription: 'The CMDB table configuration was updated successfully.',
    })
    .input(
      z.object({
        integration_id: z.string(),
        table_id: z.string(),
        cmdb_table: ServiceNowTableInputSchema,
      }),
    )
    .output(z.object({ cmdb_table: ServiceNowTableSchema.exactOptional() })),
  deleteEnrichmentIntegrationsServicenowIntegrationIdTablesTableId: oc
    .route({
      method: 'DELETE',
      path: '/enrichment/integrations/servicenow/{integration_id}/tables/{table_id}',
      tags: ['Enrichment Integrations'],
      summary: 'Remove a CMDB table',
      description:
        "Removes a ServiceNow CMDB table configuration from an integration. The table's generated enrichment schema is removed and its data synchronization is disabled.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
      successStatus: 204,
      successDescription: 'The CMDB table was removed successfully.',
    })
    .input(z.object({ integration_id: z.string(), table_id: z.string() })),
  postEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdEnable: oc
    .route({
      method: 'POST',
      path: '/enrichment/integrations/servicenow/{integration_id}/tables/{table_id}/enable',
      tags: ['Enrichment Integrations'],
      summary: 'Enable CMDB table sync',
      description:
        "Enables data synchronization for a ServiceNow CMDB table configuration. Once enabled, the table's enrichment schema is populated with CI data from ServiceNow and kept up to date with periodic syncs. This operation is idempotent — enabling an already-enabled table succeeds.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
      successDescription:
        'Data synchronization was enabled for the CMDB table. This operation is idempotent — enabling an already-enabled table succeeds.',
    })
    .input(z.object({ integration_id: z.string(), table_id: z.string() }))
    .output(
      z.object({
        status: z
          .string()
          .meta({ description: 'The outcome of the enable operation.' })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'A human-readable message describing the result.' })
          .exactOptional(),
      }),
    ),
  getEnrichmentIntegrationsServicenowIntegrationIdTablesTableIdTest: oc
    .route({
      method: 'GET',
      path: '/enrichment/integrations/servicenow/{integration_id}/tables/{table_id}/test',
      tags: ['Enrichment Integrations'],
      summary: 'Test a CMDB table',
      description:
        'Validates a ServiceNow CMDB table configuration by running a live query against ServiceNow and returning up to 10 sample records. Use this before enabling synchronization to confirm that the credentials, table name, query filter, and mapped fields are correct. Records are returned keyed by ServiceNow field name.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      successDescription:
        'Up to 10 sample records returned from a live query against ServiceNow. The records are keyed by ServiceNow field name (not the mapped `event_field` names), so you can verify that the correct ServiceNow fields are configured.',
    })
    .input(z.object({ integration_id: z.string(), table_id: z.string() }))
    .output(
      z.object({
        enrichment_data: z
          .array(z.record(z.string(), z.string()))
          .meta({
            description:
              'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
          })
          .exactOptional(),
      }),
    ),
  postEnrichmentIntegrationsServicenowCredentials: oc
    .route({
      method: 'POST',
      path: '/enrichment/integrations/servicenow/credentials',
      tags: ['Enrichment Integrations'],
      summary: 'Create ServiceNow credentials',
      description:
        "Creates the ServiceNow API credentials used to authenticate synchronization and test requests. Only one credential set is allowed per account, and it is shared across the account's ServiceNow integration. The password is never returned in responses.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
      successStatus: 201,
      successDescription:
        'The ServiceNow credentials were created successfully. The password is never returned.',
    })
    .input(z.object({ credentials: ServiceNowCredentialsInputSchema }))
    .output(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() })),
  getEnrichmentIntegrationsServicenowCredentialsCredentialsId: oc
    .route({
      method: 'GET',
      path: '/enrichment/integrations/servicenow/credentials/{credentials_id}',
      tags: ['Enrichment Integrations'],
      summary: 'Get ServiceNow credentials',
      description:
        'Retrieves the ServiceNow credentials by ID. The password is never returned.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      successDescription: 'The requested ServiceNow credentials. The password is never returned.',
    })
    .input(z.object({ credentials_id: z.string() }))
    .output(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() })),
  putEnrichmentIntegrationsServicenowCredentialsCredentialsId: oc
    .route({
      method: 'PUT',
      path: '/enrichment/integrations/servicenow/credentials/{credentials_id}',
      tags: ['Enrichment Integrations'],
      summary: 'Update ServiceNow credentials',
      description:
        'Updates the ServiceNow credentials. Supports partial updates — only the fields provided in the request are changed. If a password is provided, it replaces the stored password. The password is never returned.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      successDescription:
        'The ServiceNow credentials were updated successfully. The password is never returned.',
    })
    .input(z.object({ credentials_id: z.string(), credentials: ServiceNowCredentialsSchema }))
    .output(z.object({ credentials: ServiceNowCredentialsSchema.exactOptional() })),
  deleteEnrichmentIntegrationsServicenowCredentialsCredentialsId: oc
    .route({
      method: 'DELETE',
      path: '/enrichment/integrations/servicenow/credentials/{credentials_id}',
      tags: ['Enrichment Integrations'],
      summary: 'Delete ServiceNow credentials',
      description:
        'Deletes the ServiceNow credentials. Credentials cannot be deleted while they are associated with an existing ServiceNow integration; delete the integration first.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      successStatus: 204,
      successDescription: 'The ServiceNow credentials were deleted successfully.',
    })
    .input(z.object({ credentials_id: z.string() })),
  postEnrichmentQuery: oc
    .route({
      method: 'POST',
      path: '/enrichment/query',
      tags: ['Enrichment Schemas'],
      summary: 'Query enrichment data',
      description:
        'Query an enrichment schema for records matching a set of field values. Supply up to 3 query fields; all must match. Returns at most one record for standard schemas, or multiple records for schemas that use a discriminator field.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      successDescription:
        'The enrichment records matching the query. Returns 0-1 records for standard schemas, or 0-N records for schemas that use a discriminator field.',
    })
    .input(
      z.object({
        schema_id: z.uuid().meta({ description: 'The ID of the enrichment schema to query.' }),
        query: z
          .array(
            z.object({
              field: z.string().meta({ description: 'The query field name.' }),
              value: z.string().meta({ description: 'The value to match for this field.' }),
            }),
          )
          .min(1)
          .max(3)
          .meta({
            description:
              'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
          }),
      }),
    )
    .output(
      z.object({
        records: z
          .array(EnrichmentRecordSchema)
          .meta({ description: 'The enrichment records matching the query.' })
          .exactOptional(),
      }),
    ),
  getEnrichmentSchemas: oc
    .route({
      method: 'GET',
      path: '/enrichment/schemas',
      tags: ['Enrichment Schemas'],
      summary: 'List enrichment schemas',
      description:
        'Lists all enrichment schemas for the account.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      successDescription: 'The list of enrichment schemas for the account.',
    })
    .output(
      z.object({
        schemas: z
          .array(EnrichmentSchemaSchema)
          .meta({ description: 'The list of enrichment schemas.' })
          .exactOptional(),
      }),
    ),
  postEnrichmentSchemas: oc
    .route({
      method: 'POST',
      path: '/enrichment/schemas',
      tags: ['Enrichment Schemas'],
      summary: 'Create an enrichment schema',
      description:
        "Creates an enrichment schema. Provide a JSON body to define the schema explicitly (returns `201`), or upload a CSV file as `multipart/form-data` or `text/csv` to auto-generate a schema from the file's columns — the first column becomes a query field and the rest become enriched fields (returns `202` once the file is accepted for processing). A schema must include 1-3 query fields and at least one enriched field, up to 25 fields total, with unique (case-insensitive) field names. Schemas created through the API are always `CSV`, and an account may have at most 25 CSV schemas. CSV uploads are limited to 10 MB.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
      successStatus: 201,
      successDescription: 'The enrichment schema was created successfully.',
    })
    .input(
      z.object({
        filename: z.string().exactOptional(),
        integration_type: z
          .literal('CSV')
          .meta({
            description:
              'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
          })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Display name of the enrichment schema.' }),
        description: z
          .string()
          .max(2048)
          .meta({ description: 'Description of this set of enrichment data.' })
          .exactOptional(),
        fields: z
          .array(
            z.object({
              name: z
                .string()
                .max(256)
                .meta({
                  description:
                    'The name of the field. Must be unique within the schema (case-insensitive).',
                }),
              type: z
                .enum(['query', 'enriched'])
                .meta({
                  description:
                    'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                }),
            }),
          )
          .min(2)
          .max(25)
          .meta({
            description:
              'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
          }),
      }),
    )
    .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() })),
  getEnrichmentSchemasSchemaId: oc
    .route({
      method: 'GET',
      path: '/enrichment/schemas/{schema_id}',
      tags: ['Enrichment Schemas'],
      summary: 'Get an enrichment schema',
      description:
        'Retrieves a specific enrichment schema by ID.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      successDescription: 'The requested enrichment schema.',
    })
    .input(z.object({ schema_id: z.uuid() }))
    .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() })),
  putEnrichmentSchemasSchemaId: oc
    .route({
      method: 'PUT',
      path: '/enrichment/schemas/{schema_id}',
      tags: ['Enrichment Schemas'],
      summary: 'Update an enrichment schema',
      description:
        'Updates the name and/or description of an enrichment schema. At least one of `name` or `description` must be provided. Schema fields cannot be changed after creation.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      successDescription: 'The enrichment schema was updated successfully.',
    })
    .input(
      z.object({
        schema_id: z.uuid(),
        schema: z.object({
          name: z
            .string()
            .max(50)
            .meta({ description: 'Display name of the enrichment schema.' })
            .exactOptional(),
          description: z
            .string()
            .max(2048)
            .meta({ description: 'Description of this set of enrichment data.' })
            .exactOptional(),
        }),
      }),
    )
    .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() })),
  deleteEnrichmentSchemasSchemaId: oc
    .route({
      method: 'DELETE',
      path: '/enrichment/schemas/{schema_id}',
      tags: ['Enrichment Schemas'],
      summary: 'Delete an enrichment schema',
      description:
        'Soft-deletes an enrichment schema and returns the deleted schema. Only `CSV` schemas can be deleted; `SERVICENOW` schemas are managed by the ServiceNow CMDB integration.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      successDescription:
        'The enrichment schema was deleted successfully. Only `CSV` schemas can be deleted.',
    })
    .input(z.object({ schema_id: z.uuid() }))
    .output(z.object({ schema: EnrichmentSchemaSchema.exactOptional() })),
  getEnrichmentSchemasSchemaIdRecords: oc
    .route({
      method: 'GET',
      path: '/enrichment/schemas/{schema_id}/records',
      tags: ['Enrichment Schemas'],
      summary: 'List enrichment records',
      description:
        'Retrieves a page of enrichment records for a schema. Results are cursor-paginated.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.read`\n',
      successDescription: 'A page of enrichment records for the schema.',
    })
    .input(
      z.object({
        schema_id: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        schema_id: z
          .uuid()
          .meta({ description: 'The schema the records belong to.' })
          .exactOptional(),
        records: z
          .array(EnrichmentRecordSchema)
          .meta({ description: 'The page of enrichment records.' })
          .exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor for fetching the next page, or `null` if there are no more pages.',
          })
          .exactOptional(),
      }),
    ),
  postEnrichmentSchemasSchemaIdRecords: oc
    .route({
      method: 'POST',
      path: '/enrichment/schemas/{schema_id}/records',
      tags: ['Enrichment Schemas'],
      summary: 'Upload CSV records',
      description:
        "Uploads a CSV file of enrichment records into an existing schema, as `multipart/form-data` or `text/csv`. The file is accepted for asynchronous processing (returns `202`) and is limited to 10 MB. The CSV columns must align with the schema's fields: missing columns result in empty values and extra columns are ignored. Records are keyed by their query-field values, so uploading a row whose query values match an existing record updates that record.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n",
      successStatus: 202,
      successDescription: 'The CSV file was accepted for asynchronous processing.',
    })
    .input(z.object({ schema_id: z.uuid(), filename: z.string().exactOptional() }))
    .output(
      z.object({
        upload_id: z
          .uuid()
          .meta({ description: 'Unique identifier for the CSV upload operation.' })
          .exactOptional(),
        schema_id: z
          .uuid()
          .meta({ description: 'The schema the CSV data is being uploaded to.' })
          .exactOptional(),
        filename: z
          .string()
          .nullable()
          .meta({ description: 'Original filename of the uploaded CSV file.' })
          .exactOptional(),
        size_bytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Size of the uploaded file in bytes.' })
          .exactOptional(),
        status: z.string().meta({ description: 'Status of the upload operation.' }).exactOptional(),
        accepted_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp when the upload was accepted.' })
          .exactOptional(),
      }),
    ),
  deleteEnrichmentSchemasSchemaIdRecordsRecordId: oc
    .route({
      method: 'DELETE',
      path: '/enrichment/schemas/{schema_id}/records/{record_id}',
      tags: ['Enrichment Schemas'],
      summary: 'Delete an enrichment record',
      description:
        'Deletes a single enrichment record by ID and returns the deleted record.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nScoped OAuth requires: `contextual_data.write`\n',
      successDescription: 'The enrichment record was deleted successfully.',
    })
    .input(z.object({ schema_id: z.uuid(), record_id: z.string() }))
    .output(z.object({ record: EnrichmentRecordSchema.exactOptional() })),
  getEscalationPolicies: oc
    .route({
      method: 'GET',
      path: '/escalation_policies',
      tags: ['Escalation Policies'],
      summary: 'List escalation policies',
      description:
        'List all of the existing escalation policies.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.read`\n',
      successDescription: 'A paginated array of escalation policy objects.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        'user_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'include[]': z
          .enum(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies'])
          .exactOptional(),
        sort_by: z.enum(['name', 'name:asc', 'name:desc']).default('name').exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ escalation_policies: z.array(EscalationPolicySchema) }),
      ),
    ),
  postEscalationPolicies: oc
    .route({
      method: 'POST',
      path: '/escalation_policies',
      tags: ['Escalation Policies'],
      summary: 'Create an escalation policy',
      description:
        'Creates a new escalation policy. At least one escalation rule must be provided.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
      successStatus: 201,
      successDescription: 'The escalation policy that was created.',
    })
    .input(z.object({ escalation_policy: EscalationPolicySchema }))
    .output(z.object({ escalation_policy: EscalationPolicySchema })),
  getEscalationPoliciesId: oc
    .route({
      method: 'GET',
      path: '/escalation_policies/{id}',
      tags: ['Escalation Policies'],
      summary: 'Get an escalation policy',
      description:
        'Get information about an existing escalation policy and its rules.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.read`\n',
      successDescription: 'The escalation policy object.',
    })
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .enum(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies'])
          .exactOptional(),
      }),
    )
    .output(z.object({ escalation_policy: EscalationPolicySchema })),
  putEscalationPoliciesId: oc
    .route({
      method: 'PUT',
      path: '/escalation_policies/{id}',
      tags: ['Escalation Policies'],
      summary: 'Update an escalation policy',
      description:
        'Updates an existing escalation policy and rules.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
      successDescription: 'The escalation policy that was updated.',
    })
    .input(z.object({ id: z.string(), escalation_policy: EscalationPolicySchema }))
    .output(z.object({ escalation_policy: EscalationPolicySchema })),
  deleteEscalationPoliciesId: oc
    .route({
      method: 'DELETE',
      path: '/escalation_policies/{id}',
      tags: ['Escalation Policies'],
      summary: 'Delete an escalation policy',
      description:
        'Deletes an existing escalation policy and rules. The escalation policy must not be in use by any services.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
      successStatus: 204,
      successDescription: 'The escalation policy was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getEscalationPoliciesIdAuditRecords: oc
    .route({
      method: 'GET',
      path: '/escalation_policies/{id}/audit/records',
      tags: ['Escalation Policies'],
      summary: 'List audit records for an escalation policy',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      successDescription: 'Records matching the query criteria.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema),
  getEventOrchestrations: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations',
      tags: ['Event Orchestrations'],
      summary: 'List Event Orchestrations',
      description:
        "List all Global Event Orchestrations on an Account.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      successDescription: 'A paginated array of Event Orchestration objects.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort_by: z
          .enum([
            'name:asc',
            'name:desc',
            'routes:asc',
            'routes:desc',
            'created_at:asc',
            'created_at:desc',
          ])
          .default('name:asc')
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          orchestrations: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'ID of the Orchestration.', readOnly: true })
                  .exactOptional(),
                self: z
                  .url()
                  .meta({
                    description: 'The API show URL at which the object is accessible',
                    readOnly: true,
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Name of the Orchestration.' })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: "A description of this Orchestration's purpose." })
                  .exactOptional(),
                team: z
                  .object({
                    id: z.string().exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'A string that determines the schema of the object',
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
                      'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
                  })
                  .exactOptional(),
                routes: z
                  .int()
                  .meta({
                    description: 'Number of different Service Orchestration being routed to',
                    readOnly: true,
                  })
                  .exactOptional(),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The date the Orchestration was created at.',
                    readOnly: true,
                  })
                  .exactOptional(),
                created_by: z
                  .object({
                    id: z.string().meta({ readOnly: true }).exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'A string that determines the schema of the object',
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
                    description: 'Reference to the user that has created the Orchestration.',
                    readOnly: true,
                  })
                  .exactOptional(),
                updated_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'The date the Orchestration was last updated.',
                    readOnly: true,
                  })
                  .exactOptional(),
                updated_by: z
                  .object({
                    id: z.string().meta({ readOnly: true }).exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'A string that determines the schema of the object',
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
                    description: 'Reference to the user that has updated the Orchestration last.',
                    readOnly: true,
                  })
                  .exactOptional(),
                version: z
                  .string()
                  .meta({ description: 'Version of the Orchestration.', readOnly: true })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    ),
  postEventOrchestrations: oc
    .route({
      method: 'POST',
      path: '/event_orchestrations',
      tags: ['Event Orchestrations'],
      summary: 'Create an Orchestration',
      description:
        "Create a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      successStatus: 201,
      successDescription: 'The Orchestration that was created.',
    })
    .input(z.object({ orchestration: OrchestrationSchema }))
    .output(z.object({ orchestration: OrchestrationSchema.exactOptional() })),
  getEventOrchestrationsId: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}',
      tags: ['Event Orchestrations'],
      summary: 'Get an Orchestration',
      description:
        "Get a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      successDescription: 'The Orchestration object.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ orchestration: OrchestrationSchema.exactOptional() })),
  putEventOrchestrationsId: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/{id}',
      tags: ['Event Orchestrations'],
      summary: 'Update an Orchestration',
      description:
        "Update a Global Event Orchestration.\n\nGlobal Event Orchestrations allow you define a set of Global Rules and Router Rules, so that when you ingest events using the Orchestration's Routing Key your events will have actions applied via the Global Rules & then routed to the correct Service by the Router Rules, based on the event's content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      successDescription: 'The Orchestration that was updated.',
    })
    .input(z.object({ id: z.string(), orchestration: OrchestrationSchema }))
    .output(z.object({ orchestration: OrchestrationSchema.exactOptional() })),
  deleteEventOrchestrationsId: oc
    .route({
      method: 'DELETE',
      path: '/event_orchestrations/{id}',
      tags: ['Event Orchestrations'],
      summary: 'Delete an Orchestration',
      description:
        "Delete a Global Event Orchestration.\n\nOnce deleted, you will no longer be able to ingest events into PagerDuty using this Orchestration's Routing Key.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      successStatus: 204,
      successDescription: 'The Orchestration was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getEventOrchestrationsIdIntegrations: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}/integrations',
      tags: ['Event Orchestrations'],
      summary: 'List Integrations for an Event Orchestration',
      description:
        'List the Integrations associated with this Event Orchestrations.\n\nYou can use a Routing Key from these Integrations to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      successDescription: 'The Integrations for this Event Orchestration.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        integrations: z.array(OrchestrationIntegrationSchema).exactOptional(),
        total: z.unknown().exactOptional(),
      }),
    ),
  postEventOrchestrationsIdIntegrations: oc
    .route({
      method: 'POST',
      path: '/event_orchestrations/{id}/integrations',
      tags: ['Event Orchestrations'],
      summary: 'Create an Integration for an Event Orchestration',
      description:
        'Create an Integration associated with this Event Orchestration.\n\nYou can then use the Routing Key from this new Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      successStatus: 201,
      successDescription: 'The Integration that was created.',
    })
    .input(
      z.object({
        id: z.string(),
        integration: z.object({
          label: z.string().meta({ description: 'Name of the Integration.' }),
        }),
      }),
    )
    .output(z.object({ integration: OrchestrationIntegrationSchema.exactOptional() })),
  getEventOrchestrationsIdIntegrationsIntegrationId: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}/integrations/{integration_id}',
      tags: ['Event Orchestrations'],
      summary: 'Get an Integration for an Event Orchestration',
      description:
        'Get an Integration associated with this Event Orchestrations.\n\nYou can use the Routing Key from this Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      successDescription: 'An Integration for this Event Orchestration.',
    })
    .input(z.object({ id: z.string(), integration_id: z.string() }))
    .output(z.object({ integration: OrchestrationIntegrationSchema.exactOptional() })),
  putEventOrchestrationsIdIntegrationsIntegrationId: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/{id}/integrations/{integration_id}',
      tags: ['Event Orchestrations'],
      summary: 'Update an Integration for an Event Orchestration',
      description:
        'Update an Integration associated with this Event Orchestrations.\n\nYou can use the Routing Key from this Integration to send events to PagerDuty!\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      successDescription: 'The Integration that was updated.',
    })
    .input(
      z.object({
        id: z.string(),
        integration_id: z.string(),
        integration: z.object({
          label: z.string().meta({ description: 'Name of the Integration.' }),
        }),
      }),
    )
    .output(z.object({ integration: OrchestrationIntegrationSchema.exactOptional() })),
  deleteEventOrchestrationsIdIntegrationsIntegrationId: oc
    .route({
      method: 'DELETE',
      path: '/event_orchestrations/{id}/integrations/{integration_id}',
      tags: ['Event Orchestrations'],
      summary: 'Delete an Integration for an Event Orchestration',
      description:
        'Delete an Integration and its associated Routing Key.\n\nOnce deleted, PagerDuty will drop all future events sent to PagerDuty using the Routing Key.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      successStatus: 204,
      successDescription: 'The Integration was deleted successfully.',
    })
    .input(z.object({ id: z.string(), integration_id: z.string() })),
  postEventOrchestrationsIdIntegrationsMigration: oc
    .route({
      method: 'POST',
      path: '/event_orchestrations/{id}/integrations/migration',
      tags: ['Event Orchestrations'],
      summary: 'Migrate an Integration from one Event Orchestration to another',
      description:
        "Move an Integration and its Routing Key from the Event Orchestration specified in the request payload, to the Event Orchestration specified in the request URL.\n\nAny future events sent to this Integration's Routing Key will be processed by this Event Orchestration's Rules.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      successDescription: 'The Integration that was migrated',
    })
    .input(
      z.object({
        id: z.string(),
        source_id: z
          .string()
          .meta({
            description:
              "The ID of the Event Orchestration you'll be moving the Integration away from",
          }),
        source_type: z
          .literal('orchestration')
          .meta({ description: 'The type of of the `source_id` object' }),
        integration_id: z
          .string()
          .meta({ description: "The ID of the Integration you'll be moving" }),
      }),
    )
    .output(
      z.object({
        integrations: z.array(OrchestrationIntegrationSchema).exactOptional(),
        total: z.unknown().exactOptional(),
      }),
    ),
  getEventOrchestrationsIdGlobal: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}/global',
      tags: ['Event Orchestrations'],
      summary: 'Get the Global Orchestration for an Event Orchestration',
      description:
        'Get the Global Orchestration for an Event Orchestration.\n\nGlobal Orchestration Rules allows you to create a set of Event Rules. These rules evaluate against all Events sent to an Event Orchestration. When a matching rule is found, it can modify and enhance the event and can route the event to another set of Global Rules within this Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      successDescription: 'The Global Orchestration Rules object.',
    })
    .input(z.object({ id: z.string() }))
    .output(OrchestrationGlobalSchema),
  putEventOrchestrationsIdGlobal: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/{id}/global',
      tags: ['Event Orchestrations'],
      summary: 'Update the Global Orchestration for an Event Orchestration',
      description:
        'Update the Global Orchestration for an Event Orchestration.\n\nGlobal Orchestration Rules allows you to create a set of Event Rules. These rules evaluate against all Events sent to an Event Orchestration. When a matching rule is found, it can modify and enhance the event and can route the event to another set of Global Rules within this Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      successDescription: 'The Global Orchestration Rules object.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        OrchestrationGlobalSchema,
        z.object({
          warnings: z
            .array(
              z.union([
                OrchestrationWarningIneligibleSchema,
                OrchestrationWarningInvalidDataSchema,
              ]),
            )
            .exactOptional(),
        }),
      ),
    ),
  getEventOrchestrationsIdRouter: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}/router',
      tags: ['Event Orchestrations'],
      summary: 'Get the Router for an Event Orchestration',
      description:
        "Get a Global Orchestration's Routing Rules.\n\nAn Orchestration Router allows you to create a set of Event Rules. The Router evaluates Events you send to this Global Orchestration against each of its rules, one at a time, and routes the event to a specific Service based on the first rule that matches. If an event doesn't match any rules, it'll be sent to service specified in as the `catch_all` or the \"Unrouted\" Orchestration if no service is specified.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      successDescription: 'The Orchestration Router object.',
    })
    .input(z.object({ id: z.string() }))
    .output(OrchestrationRouterSchema),
  putEventOrchestrationsIdRouter: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/{id}/router',
      tags: ['Event Orchestrations'],
      summary: 'Update the Router for an Event Orchestration',
      description:
        "Update a Global Orchestration's Routing Rules.\n\nAn Orchestration Router allows you to create a set of Event Rules. The Router evaluates Events you send to this Global Orchestration against each of its rules, one at a time, and routes the event to a specific Service based on the first rule that matches. If an event doesn't match any rules, it'll be sent to service specified in as the `catch_all` or the \"Unrouted\" Orchestration if no service is specified.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      successDescription: 'The Orchestration Router object.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        OrchestrationRouterSchema,
        z.object({
          warnings: z
            .array(z.union([OrchestrationWarningIneligibleSchema]))
            .meta({
              description:
                'List of applicable warnings messages for each rule using a feature not available on your account plan.',
            })
            .exactOptional(),
        }),
      ),
    ),
  getEventOrchestrationsIdUnrouted: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}/unrouted',
      tags: ['Event Orchestrations'],
      summary: 'Get the Unrouted Orchestration for an Event Orchestration',
      description:
        "Get a Global Event Orchestration's Rules for Unrouted events.\n\nAn Unrouted Orchestration allows you to create a set of Event Rules that will be evaluated against all events that don't match any rules in the Global Orchestration's Router. Events that reach the Unrouted Orchestration will never be routed to a specific Service.\n\nThe Unrouted Orchestration evaluates Events sent to it against each of its rules, beginning with the rules in the \"start\" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Unrouted Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n",
      successDescription: 'The Unrouted Orchestration object.',
    })
    .input(z.object({ id: z.string() }))
    .output(OrchestrationUnroutedSchema),
  putEventOrchestrationsIdUnrouted: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/{id}/unrouted',
      tags: ['Event Orchestrations'],
      summary: 'Update the Unrouted Orchestration for an Event Orchestration',
      description:
        "Update a Global Event Orchestration's Rules for Unrouted events.\n\nAn Unrouted Orchestration allows you to create a set of Event Rules that will be evaluated against all events that don't match any rules in the Global Orchestration's Router. Events that reach the Unrouted Orchestration will never be routed to a specific Service.\n\nThe Unrouted Orchestration evaluates Events sent to it against each of its rules, beginning with the rules in the \"start\" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Unrouted Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n",
      successDescription: 'The Unrouted Orchestration object.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        OrchestrationUnroutedSchema,
        z.object({
          warnings: z
            .array(z.union([OrchestrationWarningIneligibleSchema]))
            .meta({
              description:
                'List of applicable warnings messages for each rule using a feature not available on your account plan.',
            })
            .exactOptional(),
        }),
      ),
    ),
  getEventOrchestrationsServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/services/{service_id}',
      tags: ['Event Orchestrations'],
      summary: 'Get the Service Orchestration for a Service',
      description:
        'Get a Service Orchestration.\n\nA Service Orchestration allows you to create a set of Event Rules. The Service Orchestration evaluates Events sent to this Service against each of its rules, beginning with the rules in the "start" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Service Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The Service Orchestration object.',
    })
    .input(
      z.object({
        service_id: z.string(),
        'include[]': z.literal('migrated_metadata').exactOptional(),
      }),
    )
    .output(ServiceOrchestrationSchema),
  putEventOrchestrationsServicesServiceId: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/services/{service_id}',
      tags: ['Event Orchestrations'],
      summary: 'Update the Service Orchestration for a Service',
      description:
        'Update a Service Orchestration.\n\nA Service Orchestration allows you to create a set of Event Rules. The Service Orchestration evaluates Events sent to this Service against each of its rules, beginning with the rules in the "start" set. When a matching rule is found, it can modify and enhance the event and can route the event to another set of rules within this Service Orchestration for further processing.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The Service Orchestration object.',
    })
    .input(z.object({ service_id: z.string() }))
    .output(
      z.intersection(
        ServiceOrchestrationSchema,
        z.object({
          warnings: z
            .array(
              z.union([
                OrchestrationWarningIneligibleSchema,
                OrchestrationWarningInvalidDataSchema,
              ]),
            )
            .exactOptional(),
        }),
      ),
    ),
  getEventOrchestrationsServicesServiceIdActive: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/services/{service_id}/active',
      tags: ['Event Orchestrations'],
      summary: 'Get the Service Orchestration active status for a Service',
      description:
        "Get a Service Orchestration's active status.\n\nA Service Orchestration allows you to set an active status based on whether an event will be evaluated against a service orchestration path (true) or service ruleset (false).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n",
      successDescription: 'An object with the active status.',
    })
    .input(z.object({ service_id: z.string() }))
    .output(
      z.object({
        active: z
          .boolean()
          .meta({ description: 'The status of the service orchestration.' })
          .exactOptional(),
      }),
    ),
  putEventOrchestrationsServicesServiceIdActive: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/services/{service_id}/active',
      tags: ['Event Orchestrations'],
      summary: 'Update the Service Orchestration active status for a Service',
      description:
        "Update a Service Orchestration's active status.\n\nA Service Orchestration allows you to set an active status based on whether an event will be evaluated against a service orchestration path (true) or service ruleset (false).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n",
      successDescription: 'An object with the active status.',
    })
    .input(z.object({ service_id: z.string() }))
    .output(
      z.object({
        active: z
          .boolean()
          .meta({ description: 'The status of the service orchestration.' })
          .exactOptional(),
      }),
    ),
  getEventOrchestrationsIdCacheVariables: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}/cache_variables',
      tags: ['Event Orchestrations'],
      summary: 'List Cache Variables for a Global Event Orchestration',
      description:
        'List Cache Variables for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      successDescription: 'The Cache Variables for this Event Orchestration.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        cache_variables: z
          .array(
            z.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          )
          .exactOptional(),
      }),
    ),
  postEventOrchestrationsIdCacheVariables: oc
    .route({
      method: 'POST',
      path: '/event_orchestrations/{id}/cache_variables',
      tags: ['Event Orchestrations'],
      summary: 'Create a Cache Variable for a Global Event Orchestration',
      description:
        'Create a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      successDescription: 'The created Cache Variable for this Event Orchestration.',
    })
    .input(
      z.object({
        id: z.string(),
        cache_variable: z.xor([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    ),
  getEventOrchestrationsIdCacheVariablesCacheVariableId: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}',
      tags: ['Event Orchestrations'],
      summary: 'Get a Cache Variable for a Global Event Orchestration',
      description:
        'Get a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      successDescription: 'The fetched Cache Variable for this Event Orchestration.',
    })
    .input(z.object({ id: z.string(), cache_variable_id: z.string() }))
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    ),
  putEventOrchestrationsIdCacheVariablesCacheVariableId: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}',
      tags: ['Event Orchestrations'],
      summary: 'Update a Cache Variable for a Global Event Orchestration',
      description:
        'Update a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      successDescription: 'The updated Cache Variable for this Event Orchestration.',
    })
    .input(
      z.object({
        id: z.string(),
        cache_variable_id: z.string(),
        cache_variable: z.xor([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    ),
  deleteEventOrchestrationsIdCacheVariablesCacheVariableId: oc
    .route({
      method: 'DELETE',
      path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}',
      tags: ['Event Orchestrations'],
      summary: 'Delete a Cache Variable for a Global Event Orchestration',
      description:
        'Delete a Cache Variable for a Global Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      successStatus: 204,
      successDescription: 'The Cache Variable was deleted successfully.',
    })
    .input(z.object({ id: z.string(), cache_variable_id: z.string() })),
  getEventOrchestrationsIdCacheVariablesCacheVariableIdData: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}/data',
      tags: ['Event Orchestrations'],
      summary: 'Get Data for an External Data Cache Variable on a Global Event Orchestration',
      description:
        'Get the data for an `external_data` type Cache Variable on a Global Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      successDescription:
        'The data on an `external_data` type Cache Variable for this Event Orchestration.',
    })
    .input(z.object({ id: z.string(), cache_variable_id: z.string() }))
    .output(
      z.xor([
        z.object({
          cache_variable_data: z
            .string()
            .meta({
              description:
                'The string value to set on an external data cache variable configured with `data_type: string`.',
              examples: ['Hello World!'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
        z.object({
          cache_variable_data: z
            .number()
            .meta({
              description:
                'The number value to set on an external data cache variable configured with `data_type: number`.',
              examples: [45.678],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
        z.object({
          cache_variable_data: z
            .boolean()
            .meta({
              description:
                'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
              examples: [true],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
      ]),
    ),
  putEventOrchestrationsIdCacheVariablesCacheVariableIdData: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}/data',
      tags: ['Event Orchestrations'],
      summary: 'Update Data for an External Data Cache Variable on a Global Event Orchestration',
      description:
        'Update data for an `external_data` type Cache Variable on a Global Event Orchestration\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
    })
    .input(z.object({ id: z.string(), cache_variable_id: z.string() })),
  deleteEventOrchestrationsIdCacheVariablesCacheVariableIdData: oc
    .route({
      method: 'DELETE',
      path: '/event_orchestrations/{id}/cache_variables/{cache_variable_id}/data',
      tags: ['Event Orchestrations'],
      summary: 'Delete Data for an External Data Cache Variable on a Global Event Orchestration',
      description:
        'Delete data for an `external_data` type Cache Variable on a Global Event Orchestration\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      successStatus: 204,
      successDescription: 'The Data was deleted successfully.',
    })
    .input(z.object({ id: z.string(), cache_variable_id: z.string() })),
  getEventOrchestrationsServicesServiceIdCacheVariables: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/services/{service_id}/cache_variables',
      tags: ['Event Orchestrations'],
      summary: 'List Cache Variables for a Service Event Orchestration',
      description:
        'List Cache Variables for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The Cache Variables for this Event Orchestration.',
    })
    .input(z.object({ service_id: z.string() }))
    .output(
      z.object({
        cache_variables: z
          .array(
            z.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          )
          .exactOptional(),
      }),
    ),
  postEventOrchestrationsServicesServiceIdCacheVariables: oc
    .route({
      method: 'POST',
      path: '/event_orchestrations/services/{service_id}/cache_variables',
      tags: ['Event Orchestrations'],
      summary: 'Create a Cache Variable for a Service Event Orchestration',
      description:
        'Create a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The created Cache Variable for this Event Orchestration.',
    })
    .input(
      z.object({
        service_id: z.string(),
        cache_variable: z.xor([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    ),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}',
      tags: ['Event Orchestrations'],
      summary: 'Get a Cache Variable for a Service Event Orchestration',
      description:
        'Get a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The fetched Cache Variable for this Event Orchestration.',
    })
    .input(z.object({ service_id: z.string(), cache_variable_id: z.string() }))
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    ),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}',
      tags: ['Event Orchestrations'],
      summary: 'Update a Cache Variable for a Service Event Orchestration',
      description:
        'Update a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The updated Cache Variable for this Event Orchestration.',
    })
    .input(
      z.object({
        service_id: z.string(),
        cache_variable_id: z.string(),
        cache_variable: z.xor([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      z.object({
        cache_variable: z
          .xor([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ])
          .exactOptional(),
      }),
    ),
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableId: oc
    .route({
      method: 'DELETE',
      path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}',
      tags: ['Event Orchestrations'],
      summary: 'Delete a Cache Variable for a Service Event Orchestration',
      description:
        'Delete a Cache Variable for a Service Event Orchestration.\n\nCache Variables allow you to store event data on an Event Orchestration, which can then be used in Event Orchestration rules as part of conditions or actions.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#event-orchestrations)\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 204,
      successDescription: 'The Cache Variable was deleted successfully.',
    })
    .input(z.object({ service_id: z.string(), cache_variable_id: z.string() })),
  getEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}/data',
      tags: ['Event Orchestrations'],
      summary: 'Get Data for an External Data Cache Variable on a Service Event Orchestration',
      description:
        'Get the data for an `external_data` type Cache Variable for a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.read`\n',
      successDescription:
        'The data on an `external_data` type Cache Variable for this Event Orchestration.',
    })
    .input(z.object({ service_id: z.string(), cache_variable_id: z.string() }))
    .output(
      z.xor([
        z.object({
          cache_variable_data: z
            .string()
            .meta({
              description:
                'The string value to set on an external data cache variable configured with `data_type: string`.',
              examples: ['Hello World!'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
        z.object({
          cache_variable_data: z
            .number()
            .meta({
              description:
                'The number value to set on an external data cache variable configured with `data_type: number`.',
              examples: [45.678],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
        z.object({
          cache_variable_data: z
            .boolean()
            .meta({
              description:
                'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
              examples: [true],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date/time the cache variable data was last updated.',
              readOnly: true,
            })
            .exactOptional(),
        }),
      ]),
    ),
  putEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}/data',
      tags: ['Event Orchestrations'],
      summary: 'Update Data for an External Data Cache Variable on a Service Event Orchestration',
      description:
        'Update the data for an `external_data` type Cache Variable on a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.write`\n',
    })
    .input(z.object({ service_id: z.string(), cache_variable_id: z.string() })),
  deleteEventOrchestrationsServicesServiceIdCacheVariablesCacheVariableIdData: oc
    .route({
      method: 'DELETE',
      path: '/event_orchestrations/services/{service_id}/cache_variables/{cache_variable_id}/data',
      tags: ['Event Orchestrations'],
      summary: 'Delete Data for an External Data Cache Variable on a Service Event Orchestration',
      description:
        'Delete Data for an `external_data` type Cache Variable on a Service Event Orchestration.\n\nUse External Data type Cache Variables to store string, number, or boolean values via a dedicated API endpoint. These stored values can then be used in conditions or actions in Event Orchestration rules.\n\nFor more information see the [Knowledge Base](https://support.pagerduty.com/main/docs/event-orchestration-cache-variables)\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 204,
      successDescription: 'The Data was deleted successfully.',
    })
    .input(z.object({ service_id: z.string(), cache_variable_id: z.string() })),
  getEventOrchestrationsIdEnablements: oc
    .route({
      method: 'GET',
      path: '/event_orchestrations/{id}/enablements',
      tags: ['Event Orchestrations'],
      summary: 'List Enablements for an Event Orchestration',
      description:
        'List all feature enablement settings for an Event Orchestration. Currently, only the `aiops` enablement is supported.\n\nFor any account with the AIOps product addon, every Event Orchestration will have AIOps features enabled by default.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, a warning will be returned alongside the enablement data.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `event_orchestrations.read`\n',
      successDescription: 'The list of feature enablement settings for the Event Orchestation.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        enablements: z
          .array(FeatureEnablementSchema)
          .meta({ description: 'Array of feature enablement settings.' })
          .exactOptional(),
      }),
    ),
  putEventOrchestrationsIdEnablementsFeatureName: oc
    .route({
      method: 'PUT',
      path: '/event_orchestrations/{id}/enablements/{feature_name}',
      tags: ['Event Orchestrations'],
      summary: 'Update an Enablement for an Event Orchestration',
      description:
        'Update the feature enablement setting for a specific product addon on an Event Orchestration. This setting controls enabling or disabling the set of features contained within the addon.\nCurrently, only `aiops` is supported as a valid feature enablement.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, the setting will be updated, but a warning will be returned.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `event_orchestrations.write`\n',
      successDescription: 'The feature enablement setting was updated.',
    })
    .input(
      z.object({
        id: z.string(),
        feature_name: z.literal('aiops'),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(z.object({ enablement: FeatureEnablementSchema.exactOptional() })),
  getExtensionSchemas: oc
    .route({
      method: 'GET',
      path: '/extension_schemas',
      tags: ['Extension Schemas'],
      summary: 'List extension schemas',
      description:
        'List all extension schemas.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extension-schemas)\n\nScoped OAuth requires: `extension_schemas.read`\n',
      successDescription: 'A paginated array of extension schemas.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ extension_schemas: z.array(ExtensionSchemaSchema) }),
      ),
    ),
  getEnrichmentEventEnrichments: oc
    .route({
      method: 'GET',
      path: '/enrichment/event_enrichments',
      tags: ['Event Enrichments'],
      summary: 'List Event Enrichments',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve a list of all Event Enrichments in the account.\n",
      successDescription: 'A list of Event Enrichments for the account.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('privileges')),
          )
          .exactOptional(),
      }),
    )
    .output(EventEnrichmentsSchema),
  postEnrichmentEventEnrichments: oc
    .route({
      method: 'POST',
      path: '/enrichment/event_enrichments',
      tags: ['Event Enrichments'],
      summary: 'Create an Event Enrichment',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nCreate a new Event Enrichment.\n",
      successDescription: 'The Event Enrichment was created successfully.',
    })
    .input(z.object({ event_enrichment: EventEnrichmentSchema }))
    .output(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() })),
  getEnrichmentEventEnrichmentsDefault: oc
    .route({
      method: 'GET',
      path: '/enrichment/event_enrichments/default',
      tags: ['Event Enrichments'],
      summary: 'Get the account default Event Enrichment',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nThe default Event Enrichment gets applied to every Event Orchestration or Service that is not already associated to any other Event Enrichment\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve the account default Event Enrichment.\n",
      successDescription: 'The account default Event Enrichment.',
    })
    .output(EventEnrichmentDefaultSchema),
  putEnrichmentEventEnrichmentsDefault: oc
    .route({
      method: 'PUT',
      path: '/enrichment/event_enrichments/default',
      tags: ['Event Enrichments'],
      summary: 'Mark an Event Enrichment as the account default',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nThe default Event Enrichment gets applied to every Event Orchestration or Service that is not already associated to any other Event Enrichment\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nMark a specific Event Enrichment as the account default. Set the request body to `default: null` to clear the current default.\n",
      successDescription: 'The updated account default Event Enrichment.',
    })
    .input(z.object({ default: EventEnrichmentReferenceSchema.nullable().exactOptional() }))
    .output(EventEnrichmentDefaultSchema),
  getEnrichmentEventEnrichmentsId: oc
    .route({
      method: 'GET',
      path: '/enrichment/event_enrichments/{id}',
      tags: ['Event Enrichments'],
      summary: 'Get an Event Enrichment',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve details of a specific Event Enrichment.\n",
      successDescription: 'The Event Enrichment object.',
    })
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('privileges')),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() })),
  putEnrichmentEventEnrichmentsId: oc
    .route({
      method: 'PUT',
      path: '/enrichment/event_enrichments/{id}',
      tags: ['Event Enrichments'],
      summary: 'Update an Event Enrichment',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nUpdate an existing Event Enrichment.\n",
      successDescription: 'The updated Event Enrichment object.',
    })
    .input(z.object({ id: z.string(), event_enrichment: EventEnrichmentSchema }))
    .output(z.object({ event_enrichment: EventEnrichmentSchema.exactOptional() })),
  deleteEnrichmentEventEnrichmentsId: oc
    .route({
      method: 'DELETE',
      path: '/enrichment/event_enrichments/{id}',
      tags: ['Event Enrichments'],
      summary: 'Delete an Event Enrichment',
      description:
        'Event Enrichments allow you to automatically add contextual data to events as they\'re ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nDelete a specific Event Enrichment. The user must have "Delete" privileges for both the Event Enrichment and all of its associated items.\n',
      successStatus: 204,
      successDescription: 'The Event Enrichment was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getEnrichmentEventEnrichmentsIdAssociations: oc
    .route({
      method: 'GET',
      path: '/enrichment/event_enrichments/{id}/associations',
      tags: ['Event Enrichments'],
      summary: 'List Event Enrichment associations',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nAssociating an Event Orchestration or Service with an Event Enrichment allows for the enrichment to be evaluated when events are ingested for that Event Orchestration or Service\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRetrieve all items (Services or Event Orchestrations) associated with an Event Enrichment. If the API key lacks view access to an associated target, that item will not be returned in the results.\n",
      successDescription: 'A list of associations for the Event Enrichment.',
    })
    .input(
      z.object({
        id: z.string(),
        association_type: z.enum(['service', 'event_orchestration']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        associations: z.array(EventEnrichmentAssociationSchema).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        more: z.boolean().exactOptional(),
        total: z.int().nullable().exactOptional(),
      }),
    ),
  postEnrichmentEventEnrichmentsIdAssociations: oc
    .route({
      method: 'POST',
      path: '/enrichment/event_enrichments/{id}/associations',
      tags: ['Event Enrichments'],
      summary: 'Add Event Enrichment associations',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nAssociating an Event Orchestration or Service with an Event Enrichment allows for the enrichment to be evaluated when events are ingested for that Event Orchestration or Service\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nAdd new associations between an Event Enrichment and Services or Event Orchestrations.\n",
      successStatus: 201,
      successDescription:
        'Associations created successfully, or a multi-status response if some failed.',
    })
    .input(z.object({ id: z.string(), associations: z.array(EventEnrichmentAssociationSchema) }))
    .output(z.object({ status: z.literal('created').exactOptional() })),
  deleteEnrichmentEventEnrichmentsIdAssociations: oc
    .route({
      method: 'DELETE',
      path: '/enrichment/event_enrichments/{id}/associations',
      tags: ['Event Enrichments'],
      summary: 'Delete Event Enrichment associations',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\nAssociating an Event Orchestration or Service with an Event Enrichment allows for the enrichment to be evaluated when events are ingested for that Event Orchestration or Service\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nRemove associations between an Event Enrichment and Services or Event Orchestrations.\n",
      successDescription: 'Associations deleted successfully.',
    })
    .input(z.object({ id: z.string(), associations: z.array(EventEnrichmentAssociationSchema) }))
    .output(z.object({ status: z.literal('ok').exactOptional() })),
  getEnrichmentEventEnrichmentsIdRules: oc
    .route({
      method: 'GET',
      path: '/enrichment/event_enrichments/{id}/rules',
      tags: ['Event Enrichments'],
      summary: 'Get Event Enrichment rules',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nGet the rules associated with an Event Enrichment.\n",
      successDescription: 'The Event Enrichment rules (orchestration path).',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema.exactOptional() }),
    ),
  putEnrichmentEventEnrichmentsIdRules: oc
    .route({
      method: 'PUT',
      path: '/enrichment/event_enrichments/{id}/rules',
      tags: ['Event Enrichments'],
      summary: 'Update Event Enrichment rules',
      description:
        "Event Enrichments allow you to automatically add contextual data to events as they're ingested, so that relevant information is available throughout the event, alert, and incident lifecycle. By leveraging the Contextual Data Platform (CDP), you can define rules that extract values from events or query enrichment schemas to populate event fields.\n\n<!-- theme: warning -->\n\n> ### Early Access\n> This API is in Early Access and may change at any time. Contact your PagerDuty account team to request access.\n\nUpdate the enrichment rules for a specific Event Enrichment. Performs a full replacement of the rules set.\n",
      successDescription: 'The updated Event Enrichment rules (orchestration path).',
    })
    .input(z.object({ id: z.string(), orchestration_path: EventEnrichmentOrchestrationPathSchema }))
    .output(
      z.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema.exactOptional() }),
    ),
  getExtensionSchemasId: oc
    .route({
      method: 'GET',
      path: '/extension_schemas/{id}',
      tags: ['Extension Schemas'],
      summary: 'Get an extension vendor',
      description:
        'Get details about one specific extension vendor.\n\nA PagerDuty extension vendor represents a specific type of outbound extension such as Generic Webhook, Slack, ServiceNow.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extension-schemas)\n\nScoped OAuth requires: `extension_schemas.read`\n',
      successDescription: 'The extension vendor requested',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ extension_schema: ExtensionSchemaSchema })),
  getExtensions: oc
    .route({
      method: 'GET',
      path: '/extensions',
      tags: ['Extensions'],
      summary: 'List extensions',
      description:
        'List existing extensions.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
      successDescription: 'A paginated array of extensions.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        extension_object_id: z.string().exactOptional(),
        extension_schema_id: z.string().exactOptional(),
        'include[]': z.enum(['extension_objects', 'extension_schemas']).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ extensions: z.array(ExtensionSchema) }))),
  postExtensions: oc
    .route({
      method: 'POST',
      path: '/extensions',
      tags: ['Extensions'],
      summary: 'Create an extension',
      description:
        'Create a new Extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      successStatus: 201,
      successDescription: 'The extension that was created',
    })
    .input(z.object({ extension: ExtensionSchema }))
    .output(z.object({ extension: ExtensionSchema })),
  getExtensionsId: oc
    .route({
      method: 'GET',
      path: '/extensions/{id}',
      tags: ['Extensions'],
      summary: 'Get an extension',
      description:
        'Get details about an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
      successDescription: 'The extension that was requested.',
    })
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .enum(['extension_schemas', 'extension_objects', 'temporarily_disabled'])
          .exactOptional(),
      }),
    )
    .output(z.object({ extension: ExtensionSchema })),
  putExtensionsId: oc
    .route({
      method: 'PUT',
      path: '/extensions/{id}',
      tags: ['Extensions'],
      summary: 'Update an extension',
      description:
        'Update an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      successDescription: 'The extension that was updated.',
    })
    .input(z.object({ id: z.string(), extension: ExtensionSchema }))
    .output(z.object({ extension: ExtensionSchema })),
  deleteExtensionsId: oc
    .route({
      method: 'DELETE',
      path: '/extensions/{id}',
      tags: ['Extensions'],
      summary: 'Delete an extension',
      description:
        "Delete an existing extension.\n\nOnce the extension is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n",
      successStatus: 204,
      successDescription: 'The extension was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  postExtensionsIdEnable: oc
    .route({
      method: 'POST',
      path: '/extensions/{id}/enable',
      tags: ['Extensions'],
      summary: 'Enable an extension',
      description:
        'Enable an extension that is temporarily disabled. (This API does not require a request body.)\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      successDescription: 'The extension that was successfully enabled.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ extension: ExtensionSchema })),
  getIncidentWorkflows: oc
    .route({
      method: 'GET',
      path: '/incident_workflows',
      tags: ['Incident Workflows'],
      summary: 'List Incident Workflows',
      description:
        'List existing Incident Workflows.\n\nThis is the best method to use to list all Incident Workflows in your account. If your use case requires listing Incident Workflows associated with a particular Service, you can use the "List Triggers" method to find Incident Workflows configured to start for Incidents in a given Service.\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.read`\n',
      successDescription: 'A paginated array of Incident Workflows.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        'include[]': z.enum(['steps', 'team']).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ incident_workflows: z.array(IncidentWorkflowSchema) }),
      ),
    ),
  postIncidentWorkflows: oc
    .route({
      method: 'POST',
      path: '/incident_workflows',
      tags: ['Incident Workflows'],
      summary: 'Create an Incident Workflow',
      description:
        'Create a new Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
      successStatus: 201,
      successDescription: 'The new Incident Workflow',
    })
    .input(z.object({ incident_workflow: IncidentWorkflowSchema }))
    .output(z.object({ incident_workflow: IncidentWorkflowSchema })),
  getIncidentWorkflowsId: oc
    .route({
      method: 'GET',
      path: '/incident_workflows/{id}',
      tags: ['Incident Workflows'],
      summary: 'Get an Incident Workflow',
      description:
        'Get an existing Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.read`\n',
      successStatus: 201,
      successDescription: 'The Incident Workflow',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ incident_workflow: IncidentWorkflowSchema })),
  putIncidentWorkflowsId: oc
    .route({
      method: 'PUT',
      path: '/incident_workflows/{id}',
      tags: ['Incident Workflows'],
      summary: 'Update an Incident Workflow',
      description:
        'Update an Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
      successDescription: 'The changed Incident Workflow',
    })
    .input(z.object({ id: z.string(), incident_workflow: IncidentWorkflowSchema }))
    .output(z.object({ incident_workflow: IncidentWorkflowSchema })),
  deleteIncidentWorkflowsId: oc
    .route({
      method: 'DELETE',
      path: '/incident_workflows/{id}',
      tags: ['Incident Workflows'],
      summary: 'Delete an Incident Workflow',
      description:
        'Delete an existing Incident Workflow\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows.write`\n',
      successDescription: 'The Incident Workflow was deleted successfully',
    })
    .input(z.object({ id: z.string() })),
  postIncidentWorkflowsIdInstances: oc
    .route({
      method: 'POST',
      path: '/incident_workflows/{id}/instances',
      tags: ['Incident Workflows'],
      summary: 'Start an Incident Workflow Instance',
      description:
        'Start an Instance of an Incident Workflow. Sometimes referred to as "triggering a workflow on an incident."\n\nAn Incident Workflow is a sequence of configurable Steps and associated Triggers that can execute automated Actions for a given Incident.\n\nScoped OAuth requires: `incident_workflows:instances.write`\n',
      successStatus: 201,
      successDescription: 'The Incident Workflow Instance',
    })
    .input(
      z.object({
        id: z.string(),
        incident_workflow_instance: z.object({
          id: z
            .string()
            .meta({
              description: 'An identifier to help differentiate between workflow executions.',
              examples: ['P3SNKQS'],
            })
            .exactOptional(),
          incident: z
            .object({
              id: z.string().meta({ examples: ['Q1R2DLCB21K7NP'] }),
              type: z.literal('incident_reference').exactOptional(),
            })
            .exactOptional(),
        }),
      }),
    )
    .output(z.object({ incident_workflow_instance: IncidentWorkflowInstanceSchema })),
  getIncidentWorkflowsActions: oc
    .route({
      method: 'GET',
      path: '/incident_workflows/actions',
      tags: ['Incident Workflows'],
      summary: 'List Actions',
      description:
        'List Incident Workflow Actions\n\nScoped OAuth requires: `incident_workflows.read`\n',
      successDescription: 'A paginated array of Incident Workflow Actions',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        keyword: z
          .string()
          .meta({ examples: ['slack'] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({
          more: z
            .boolean()
            .meta({
              description: 'Indicates if there are additional records to return',
              readOnly: true,
            })
            .exactOptional(),
          actions: z.array(IncidentWorkflowActionSchema).exactOptional(),
        }),
      ),
    ),
  getIncidentWorkflowsActionsId: oc
    .route({
      method: 'GET',
      path: '/incident_workflows/actions/{id}',
      tags: ['Incident Workflows'],
      summary: 'Get an Action',
      description:
        'Get an Incident Workflow Action\n\nScoped OAuth requires: `incident_workflows.read`\n',
      successDescription: 'An Incident Workflow Action',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ action: IncidentWorkflowActionSchema.exactOptional() })),
  getIncidentWorkflowsTriggers: oc
    .route({
      method: 'GET',
      path: '/incident_workflows/triggers',
      tags: ['Incident Workflows'],
      summary: 'List Triggers',
      description:
        'List existing Incident Workflow Triggers\n\nScoped OAuth requires: `incident_workflows.read`\n',
      successDescription: 'A paginated array of Incident Workflow Triggers',
    })
    .input(
      z.object({
        workflow_id: z
          .string()
          .meta({ examples: ['P4RG7YW'] })
          .exactOptional(),
        incident_id: z
          .string()
          .meta({ examples: ['Q2LAR4ADCXC8IB'] })
          .exactOptional(),
        service_id: z
          .string()
          .meta({ examples: ['P4RG7YW'] })
          .exactOptional(),
        trigger_type: z.enum(['manual', 'conditional', 'incident_type']).exactOptional(),
        workflow_name_contains: z
          .string()
          .meta({ examples: ['High Priority'] })
          .exactOptional(),
        is_disabled: z.stringbool().exactOptional(),
        sort_by: z
          .enum([
            'workflow_id',
            'workflow_id asc',
            'workflow_id desc',
            'workflow_name',
            'workflow_name asc',
            'workflow_name desc',
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({
          more: z
            .boolean()
            .meta({
              description: 'Indicates if there are additional records to return',
              readOnly: true,
            })
            .exactOptional(),
          triggers: z.array(IncidentWorkflowTriggerSchema).exactOptional(),
        }),
      ),
    ),
  postIncidentWorkflowsTriggers: oc
    .route({
      method: 'POST',
      path: '/incident_workflows/triggers',
      tags: ['Incident Workflows'],
      summary: 'Create a Trigger',
      description:
        'Create new Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      successStatus: 201,
      successDescription: 'The newly created Incident Workflow Trigger',
    })
    .input(
      z.object({
        trigger: z.intersection(
          z.unknown(),
          z.object({
            type: z.literal('workflow_trigger').exactOptional(),
            trigger_type: z.enum(['conditional', 'manual', 'incident_type']).exactOptional(),
            condition: z
              .string()
              .meta({
                description:
                  'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
              })
              .exactOptional(),
            trigger_url: z.url().exactOptional(),
            incident_types: z
              .array(z.string())
              .meta({
                description:
                  'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
              })
              .exactOptional(),
            workflow: z
              .object({ id: z.string().exactOptional() })
              .meta({ description: 'Workflow to start when this trigger is invoked' })
              .exactOptional(),
            services: z
              .array(z.object({ id: z.string().exactOptional() }))
              .meta({
                description:
                  'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              })
              .exactOptional(),
            is_subscribed_to_all_services: z
              .boolean()
              .meta({
                description: 'Indicates that the Trigger should be associated with All Services',
              })
              .exactOptional(),
            permissions: z
              .object({
                restricted: z
                  .boolean()
                  .meta({
                    description:
                      'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                  })
                  .exactOptional(),
                team_id: z
                  .string()
                  .meta({
                    description:
                      'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
              })
              .exactOptional(),
            is_disabled: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
                deprecated: true,
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(z.object({ trigger: IncidentWorkflowTriggerSchema })),
  getIncidentWorkflowsTriggersId: oc
    .route({
      method: 'GET',
      path: '/incident_workflows/triggers/{id}',
      tags: ['Incident Workflows'],
      summary: 'Get a Trigger',
      description:
        'Retrieve an existing Incident Workflows Trigger\n\nScoped OAuth requires: `incident_workflows.read`\n',
      successDescription: 'The Incident Workflows Trigger',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ trigger: IncidentWorkflowTriggerSchema.exactOptional() })),
  putIncidentWorkflowsTriggersId: oc
    .route({
      method: 'PUT',
      path: '/incident_workflows/triggers/{id}',
      tags: ['Incident Workflows'],
      summary: 'Update a Trigger',
      description:
        'Update an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      successDescription: 'The updated Incident Workflow Trigger',
    })
    .input(
      z.object({
        id: z.string(),
        trigger: z.intersection(
          z.unknown(),
          z.object({
            type: z.literal('workflow_trigger').exactOptional(),
            trigger_type_name: z
              .string()
              .meta({ description: 'Human readable name for the trigger type', readOnly: true })
              .exactOptional(),
            condition: z
              .string()
              .meta({
                description:
                  'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
              })
              .exactOptional(),
            services: z
              .array(z.object({ id: z.string().exactOptional() }))
              .meta({
                description:
                  'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              })
              .exactOptional(),
            is_subscribed_to_all_services: z
              .boolean()
              .meta({
                description: 'Indicates that the Trigger should be associated with All Services',
              })
              .exactOptional(),
            permissions: z
              .object({
                restricted: z
                  .boolean()
                  .meta({
                    description:
                      'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                  })
                  .exactOptional(),
                team_id: z
                  .string()
                  .meta({
                    description:
                      'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
              })
              .exactOptional(),
            is_disabled: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
                deprecated: true,
              })
              .exactOptional(),
            incident_types: z
              .array(z.string())
              .meta({
                description:
                  'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(z.object({ trigger: IncidentWorkflowTriggerSchema })),
  deleteIncidentWorkflowsTriggersId: oc
    .route({
      method: 'DELETE',
      path: '/incident_workflows/triggers/{id}',
      tags: ['Incident Workflows'],
      summary: 'Delete a Trigger',
      description:
        'Delete an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      successStatus: 204,
      successDescription: 'The Incident Workflow Trigger was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  postIncidentWorkflowsTriggersIdServices: oc
    .route({
      method: 'POST',
      path: '/incident_workflows/triggers/{id}/services',
      tags: ['Incident Workflows'],
      summary: 'Associate a Trigger and Service',
      description:
        'Associate a Service with an existing Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      successStatus: 201,
      successDescription: 'The updated Incident Workflow Trigger',
    })
    .input(z.object({ id: z.string(), service: z.object({ id: z.string().exactOptional() }) }))
    .output(z.object({ trigger: IncidentWorkflowTriggerSchema })),
  deleteIncidentWorkflowsTriggersTriggerIdServicesServiceId: oc
    .route({
      method: 'DELETE',
      path: '/incident_workflows/triggers/{trigger_id}/services/{service_id}',
      tags: ['Incident Workflows'],
      summary: 'Dissociate a Trigger and Service',
      description:
        'Remove a an existing Service from an Incident Workflow Trigger\n\nScoped OAuth requires: `incident_workflows.write`\n',
      successStatus: 201,
      successDescription: 'The updated Incident Workflow Trigger',
    })
    .input(z.object({ trigger_id: z.string(), service_id: z.string() }))
    .output(z.object({ trigger: IncidentWorkflowTriggerSchema })),
  getIncidents: oc
    .route({
      method: 'GET',
      path: '/incidents',
      tags: ['Incidents'],
      summary: 'List incidents',
      description:
        'List existing incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'A paginated array of incidents.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        date_range: z.literal('all').exactOptional(),
        incident_key: z.string().exactOptional(),
        'service_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'urgencies[]': z.enum(['high', 'low']).exactOptional(),
        time_zone: z.string().exactOptional(),
        'statuses[]': z.enum(['triggered', 'acknowledged', 'resolved']).exactOptional(),
        sort_by: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.string())
                .max(2)
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        'include[]': z
          .enum([
            'acknowledgers',
            'agents',
            'assignees',
            'conference_bridge',
            'escalation_policies',
            'first_trigger_log_entries',
            'priorities',
            'services',
            'teams',
            'users',
          ])
          .exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ incidents: z.array(IncidentSchema) }))),
  postIncidents: oc
    .route({
      method: 'POST',
      path: '/incidents',
      tags: ['Incidents'],
      summary: 'Create an Incident',
      description:
        'Create an incident synchronously without a corresponding event from a monitoring service.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
      successStatus: 201,
      successDescription: 'The incident object created.',
    })
    .input(
      z.object({
        incident: z
          .object({
            type: z.literal('incident'),
            title: z
              .string()
              .meta({
                description:
                  'A succinct description of the nature, symptoms, cause, or effect of the incident.',
              }),
            service: ServiceReferenceSchema,
            priority: PriorityReferenceSchema.exactOptional(),
            urgency: z
              .enum(['high', 'low'])
              .meta({ description: 'The urgency of the incident' })
              .exactOptional(),
            body: IncidentBodySchema.exactOptional(),
            incident_key: z
              .string()
              .meta({
                description:
                  'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
              })
              .exactOptional(),
            assignments: z
              .array(z.object({ assignee: UserReferenceSchema.exactOptional() }))
              .meta({
                description:
                  'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
              })
              .exactOptional(),
            incident_type: IncidentTypeReferenceSchema.exactOptional(),
            escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
            conference_bridge: ConferenceBridgeSchema.exactOptional(),
          })
          .meta({ description: 'Details of the incident to be created.' }),
      }),
    )
    .output(z.object({ incident: IncidentSchema })),
  putIncidents: oc
    .route({
      method: 'PUT',
      path: '/incidents',
      tags: ['Incidents'],
      summary: 'Manage incidents',
      description:
        'Acknowledge, resolve, escalate or reassign one or more incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA maximum of 250 incidents may be updated at a time. If more than this number of incidents are given, the API will respond with status 413 (Request Entity Too Large).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
      successDescription: 'All of the updates succeeded.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        incidents: z
          .array(
            z.object({
              id: z.string().meta({ description: 'The id of the incident to update.' }),
              type: z
                .enum(['incident', 'incident_reference'])
                .meta({ description: 'The incident type.' }),
              status: z
                .enum(['resolved', 'acknowledged', 'triggered'])
                .meta({
                  description:
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                })
                .exactOptional(),
              resolution: z
                .string()
                .meta({
                  description:
                    "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                })
                .exactOptional(),
              title: z
                .string()
                .meta({
                  description:
                    'A succinct description of the nature, symptoms, cause, or effect of the incident.',
                })
                .exactOptional(),
              priority: z
                .xor([
                  z.object({
                    id: z.string().meta({ description: 'The ID of the priority.' }),
                    name: z
                      .string()
                      .meta({ description: 'The user-provided short name of the priority.' })
                      .exactOptional(),
                    type: z
                      .enum(['priority', 'priority_reference'])
                      .meta({ description: 'The type of the reference.' }),
                  }),
                  z
                    .string()
                    .meta({
                      description:
                        'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                    }),
                ])
                .meta({
                  description:
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                })
                .exactOptional(),
              escalation_level: z
                .int()
                .meta({
                  description: 'Escalate the incident to this level in the escalation policy.',
                })
                .exactOptional(),
              assignments: z
                .array(z.object({ assignee: UserReferenceSchema.exactOptional() }))
                .meta({ description: 'Assign the incident to these assignees.' })
                .exactOptional(),
              incident_type: IncidentTypeReferenceSchema.exactOptional(),
              escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
              urgency: z
                .enum(['high', 'low'])
                .meta({ description: 'The urgency of the incident.' })
                .exactOptional(),
              conference_bridge: ConferenceBridgeSchema.exactOptional(),
            }),
          )
          .meta({ description: 'An array of incidents, including the parameters to update.' }),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ incidents: z.array(IncidentSchema) }))),
  getIncidentsId: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}',
      tags: ['Incidents'],
      summary: 'Get an incident',
      description:
        'Show detailed information about an incident. Accepts either an incident id, or an incident number.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'The incident requested.',
    })
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .enum([
            'acknowledgers',
            'agents',
            'assignees',
            'conference_bridge',
            'custom_fields',
            'escalation_policies',
            'first_trigger_log_entries',
            'priorities',
            'services',
            'teams',
            'users',
          ])
          .exactOptional(),
      }),
    )
    .output(z.object({ incident: IncidentSchema })),
  putIncidentsId: oc
    .route({
      method: 'PUT',
      path: '/incidents/{id}',
      tags: ['Incidents'],
      summary: 'Update an incident',
      description:
        'Acknowledge, resolve, escalate or reassign an incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      successDescription: 'The incident was updated.',
    })
    .input(
      z.object({
        id: z.string(),
        incident: z
          .object({
            type: z
              .enum(['incident', 'incident_reference'])
              .meta({ description: 'The incident type.' }),
            status: z
              .enum(['resolved', 'acknowledged', 'triggered'])
              .meta({
                description:
                  'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
              })
              .exactOptional(),
            priority: z
              .xor([
                z.object({
                  id: z.string().meta({ description: 'The ID of the priority.' }),
                  name: z
                    .string()
                    .meta({ description: 'The user-provided short name of the priority.' })
                    .exactOptional(),
                  type: z
                    .enum(['priority', 'priority_reference'])
                    .meta({ description: 'The type of the reference.' }),
                }),
                z
                  .string()
                  .meta({
                    description:
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                  }),
              ])
              .meta({
                description:
                  'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
              })
              .exactOptional(),
            resolution: z
              .string()
              .meta({
                description:
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
              })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'The new title of the incident.' })
              .exactOptional(),
            escalation_level: z
              .int()
              .meta({
                description: 'Escalate the incident to this level in the escalation policy.',
              })
              .exactOptional(),
            assignments: z
              .array(z.object({ assignee: UserReferenceSchema.exactOptional() }))
              .meta({ description: 'Assign the incident to these assignees.' })
              .exactOptional(),
            incident_type: IncidentTypeReferenceSchema.exactOptional(),
            escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
            urgency: z
              .enum(['high', 'low'])
              .meta({ description: 'The urgency of the incident.' })
              .exactOptional(),
            conference_bridge: ConferenceBridgeSchema.exactOptional(),
            service: z
              .object({
                id: z.string().meta({ description: 'The ID of the service.' }),
                type: z
                  .literal('service_reference')
                  .meta({ description: 'The type of the reference.' }),
              })
              .meta({ description: 'Assign the incident to this service.' })
              .exactOptional(),
          })
          .meta({ description: 'The parameters of the incident to update.' }),
      }),
    )
    .output(z.object({ incident: IncidentSchema })),
  getIncidentsIdAlerts: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/alerts',
      tags: ['Incidents'],
      summary: 'List alerts for an incident',
      description:
        'List alerts for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: "A paginated array of the incident's alerts.",
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        alert_key: z.string().exactOptional(),
        'statuses[]': z.enum(['triggered', 'resolved']).exactOptional(),
        sort_by: z
          .enum([
            'created_at',
            'resolved_at',
            'created_at:asc',
            'created_at:desc',
            'resolved_at:asc',
            'resolved_at:desc',
          ])
          .exactOptional(),
        'include[]': z.enum(['services', 'first_trigger_log_entries', 'incidents']).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ alerts: z.array(AlertSchema) }))),
  putIncidentsIdAlerts: oc
    .route({
      method: 'PUT',
      path: '/incidents/{id}/alerts',
      tags: ['Incidents'],
      summary: 'Manage alerts',
      description:
        'Resolve multiple alerts or associate them with different incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved. An alert represents a digital signal that was emitted to PagerDuty by the monitoring systems that detected or identified the issue.\n\nA maximum of 250 alerts may be updated at a time. If more than this number of alerts are given, the API will respond with status 413 (Request Entity Too Large).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      successDescription: 'All of the updates succeeded.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        alerts: z
          .array(AlertUpdateSchema)
          .meta({
            description: 'An array of alerts, including the parameters to update for each alert.',
          }),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ alerts: z.array(AlertSchema) }))),
  getIncidentsIdAlertsAlertId: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/alerts/{alert_id}',
      tags: ['Incidents'],
      summary: 'Get an alert',
      description:
        'Show detailed information about an alert. Accepts an alert id.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nWhen a service sends an event to PagerDuty, an alert and corresponding incident is triggered in PagerDuty.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'The alert requested.',
    })
    .input(z.object({ id: z.string(), alert_id: z.string() }))
    .output(z.object({ alert: AlertSchema })),
  putIncidentsIdAlertsAlertId: oc
    .route({
      method: 'PUT',
      path: '/incidents/{id}/alerts/{alert_id}',
      tags: ['Incidents'],
      summary: 'Update an alert',
      description:
        'Resolve an alert or associate an alert with a new parent incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nWhen a service sends an event to PagerDuty, an alert and corresponding incident is triggered in PagerDuty.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      successDescription: 'The alert that was updated.',
    })
    .input(z.object({ id: z.string(), alert_id: z.string(), alert: AlertUpdateSchema }))
    .output(z.object({ alert: AlertSchema })),
  putIncidentsIdBusinessServicesBusinessServiceIdImpacts: oc
    .route({
      method: 'PUT',
      path: '/incidents/{id}/business_services/{business_service_id}/impacts',
      tags: ['Incidents'],
      summary: "Manually change an Incident's Impact on a Business Service.",
      description:
        'Change Impact of an Incident on a Business Service.\nScoped OAuth requires: `incidents.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        business_service_id: z.string(),
        relation: z.enum(['impacted', 'not_impacted']),
      }),
    )
    .output(
      z
        .object({ relation: z.enum(['impacted', 'not_impacted']).exactOptional() })
        .meta({ description: '' }),
    ),
  getIncidentsIdBusinessServicesImpacts: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/business_services/impacts',
      tags: ['Incidents'],
      summary: 'List Business Services impacted by the given Incident',
      description:
        'Retrieve a list of Business Services that are being impacted by the given Incident.\nScoped OAuth requires: `incidents.read`\n',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({ services: z.array(ImpactSchema).exactOptional() }),
      ),
    ),
  getIncidentsIdCustomFieldsValues: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/custom_fields/values',
      tags: ['Incidents'],
      summary: 'Get Custom Field Values',
      description:
        'Get custom field values for an incident.\n\n<!-- theme: warning -->\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'The list of custom field values.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ custom_fields: z.array(CustomFieldsFieldValueSchema) })),
  putIncidentsIdCustomFieldsValues: oc
    .route({
      method: 'PUT',
      path: '/incidents/{id}/custom_fields/values',
      tags: ['Incidents'],
      summary: 'Update Custom Field Values',
      description:
        'Set custom field values for an incident.\n\nScoped OAuth requires: `incidents.write`\n',
      successStatus: 201,
      successDescription: 'Custom field values were updated.',
    })
    .input(
      z.object({ id: z.string(), custom_fields: z.array(CustomFieldsEditableFieldValueSchema) }),
    )
    .output(z.object({ custom_fields: z.array(CustomFieldsFieldValueSchema) })),
  getIncidentsIdLogEntries: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/log_entries',
      tags: ['Incidents'],
      summary: 'List log entries for an incident',
      description:
        'List log entries for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA Log Entry are a record of all events on your account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: "A paginated array of the incident's log entries.",
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        is_overview: z.stringbool().default(false).exactOptional(),
        'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          log_entries: z.array(
            z.xor([
              AcknowledgeLogEntrySchema,
              AnnotateLogEntrySchema,
              AssignLogEntrySchema,
              DelegateLogEntrySchema,
              EscalateLogEntrySchema,
              ExhaustEscalationPathLogEntrySchema,
              NotifyLogEntrySchema,
              ReachAckLimitLogEntrySchema,
              ReachTriggerLimitLogEntrySchema,
              RepeatEscalationPathLogEntrySchema,
              ResolveLogEntrySchema,
              SnoozeLogEntrySchema,
              TriggerLogEntrySchema,
              UnacknowledgeLogEntrySchema,
              UrgencyChangeLogEntrySchema,
              FieldValueChangeLogEntrySchema,
              CustomFieldValueChangeLogEntrySchema,
            ]),
          ),
        }),
      ),
    ),
  putIncidentsIdMerge: oc
    .route({
      method: 'PUT',
      path: '/incidents/{id}/merge',
      tags: ['Incidents'],
      summary: 'Merge incidents',
      description:
        "Merge a list of source incidents into the target [incident](https://developer.pagerduty.com/api-reference/a47605517c19a-api-concepts#incidents).\n\nAfter the merge is performed the target incident will contain the source incidents' [alerts](https://developer.pagerduty.com/api-reference/a47605517c19a-api-concepts#alerts),\nand the source incidents will be resolved.\n\nOnly incidents that have alerts or incidents that were created manually in the UI can be merged.\n\nOpen incidents cannot be merged into a resolved incident. The target incident must be open.\n\nAn incident cannot have more than 1000 alerts. The server will return an error if merging the source incidents\nwill result in the target incident having more than 1000 alerts.\n\nScoped OAuth requires: `incidents.write`\n",
      successDescription:
        'The target incident, which now contains all the alerts from the source incident.',
    })
    .input(
      z.object({
        id: z.string(),
        source_incidents: z
          .array(IncidentReferenceSchema)
          .meta({
            description:
              'The source incidents that will be merged into the target incident and resolved.',
          }),
      }),
    )
    .output(z.object({ incident: IncidentReferenceSchema })),
  getIncidentsIdNotes: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/notes',
      tags: ['Incidents'],
      summary: 'List notes for an incident',
      description:
        'List existing notes for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'An array of notes.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ notes: z.array(IncidentNoteSchema) })),
  postIncidentsIdNotes: oc
    .route({
      method: 'POST',
      path: '/incidents/{id}/notes',
      tags: ['Incidents'],
      summary: 'Create a note on an incident',
      description:
        'Create a new note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA maximum of 2000 notes can be added to an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      successDescription: 'The new note.',
    })
    .input(
      z.object({
        id: z.string(),
        note: z.object({ content: z.string().meta({ description: 'The note content' }) }),
      }),
    )
    .output(z.object({ note: IncidentNoteSchema })),
  putIncidentsIdNotesNoteId: oc
    .route({
      method: 'PUT',
      path: '/incidents/{id}/notes/{note_id}',
      tags: ['Incidents'],
      summary: 'Update a note on an incident',
      description:
        'Update an existing note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      successDescription: 'The updated note.',
    })
    .input(
      z.object({
        id: z.string(),
        note_id: z.string(),
        note: z.object({ content: z.string().meta({ description: 'The note content' }) }),
      }),
    )
    .output(z.object({ note: IncidentNoteSchema })),
  deleteIncidentsIdNotesNoteId: oc
    .route({
      method: 'DELETE',
      path: '/incidents/{id}/notes/{note_id}',
      tags: ['Incidents'],
      summary: 'Delete a note on an incident',
      description:
        'Delete an existing note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      successStatus: 204,
      successDescription: 'Note deleted successfully.',
    })
    .input(z.object({ id: z.string(), note_id: z.string() })),
  getIncidentsIdOutlierIncident: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/outlier_incident',
      tags: ['Incidents'],
      summary: 'Get Outlier Incident',
      description:
        'Gets Outlier Incident information for a given Incident on its Service.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#outlier-incident)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription:
        'Outlier Incident information calculated over the same Service as the given Incident.',
    })
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        'additional_details[]': z.literal('incident').exactOptional(),
      }),
    )
    .output(
      z
        .object({
          outlier_incident: z
            .object({
              incident: IncidentSchema.exactOptional(),
              incident_template: z
                .object({
                  id: z.string().meta({ readOnly: true }).exactOptional(),
                  cluster_id: z
                    .string()
                    .meta({
                      description: 'The cluster the Incident Template pattern belongs to',
                      readOnly: true,
                    })
                    .exactOptional(),
                  mined_text: z
                    .string()
                    .meta({
                      description: 'The Incident Template mined pattern text',
                      readOnly: true,
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Outlier Incident information calculated over the same Service as the given Incident.',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
  getIncidentsIdPastIncidents: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/past_incidents',
      tags: ['Incidents'],
      summary: 'Get Past Incidents',
      description:
        'Past Incidents returns Incidents within the past 6 months that have similar metadata and were generated on the same Service as the parent Incident. By default, 5 Past Incidents are returned. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#past_incidents)\n\nScoped OAuth requires: `incidents.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(999),
          )
          .default(5)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          past_incidents: z
            .array(
              z.object({
                incident: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'The globally unique identifier of the incident' })
                      .exactOptional(),
                    created_at: z
                      .string()
                      .meta({ description: 'The date/time the incident was first triggered' })
                      .exactOptional(),
                    self: z
                      .string()
                      .meta({ description: 'The URL at which the object is accessible' })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({
                        description:
                          'The description of the nature, symptoms, cause, or effect of the incident',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Incident model reference' })
                  .exactOptional(),
                score: z
                  .number()
                  .meta({
                    description:
                      'The computed similarity score associated with the incident and parent incident ',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Aggregate of past incidents' })
            .exactOptional(),
          total: z
            .number()
            .meta({
              description:
                'The total number of Past Incidents if the total parameter was set in the request',
            })
            .exactOptional(),
          limit: z
            .number()
            .meta({ description: 'The maximum number of Incidents requested' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
  getIncidentsIdRelatedChangeEvents: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/related_change_events',
      tags: ['Change Events'],
      summary: 'List related Change Events for an Incident',
      description:
        'List related Change Events for an Incident, as well as the reason these changes are correlated with the incident.\n\nChange events represent service changes such as deploys, build completion, and configuration changes, providing information that is critical during incident triage or hypercare. For more information on change events, see [Change Events](https://support.pagerduty.com/docs/change-events).\n\nThe Change Correlation feature provides incident responders with recent change events that are most relevant to that incident. Change Correlation informs the responder why a particular change event was surfaced and correlated to an incident based on three key factors which include time, related service, or intelligence (machine learning).\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'The array of Change Events returned by the query.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        change_events: z
          .array(
            z.intersection(
              ChangeEventSchema,
              z.object({
                correlation_reason: z
                  .object({
                    reason: z
                      .enum(['most_recent', 'related_service', 'intelligent'])
                      .meta({
                        description:
                          'The reason a change event was determined to be related to the given incident.',
                        readOnly: true,
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
  getIncidentsIdRelatedIncidents: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/related_incidents',
      tags: ['Incidents'],
      summary: 'Get Related Incidents',
      description:
        'Returns the 20 most recent Related Incidents that are impacting other Responders and Services. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#related_incidents)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'A list of Related Incidents and their relationships.',
    })
    .input(
      z.object({ id: z.string(), 'additional_details[]': z.literal('incident').exactOptional() }),
    )
    .output(
      z
        .object({
          related_incidents: z
            .array(
              z.object({
                incident: IncidentSchema.exactOptional(),
                relationships: z
                  .array(
                    z.object({
                      type: z
                        .enum(['machine_learning_inferred', 'service_dependency'])
                        .meta({
                          description:
                            'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
                        })
                        .exactOptional(),
                      metadata: z
                        .union([
                          RelatedIncidentMachineLearningRelationshipSchema,
                          RelatedIncidentServiceDependencyRelationshipSchema,
                        ])
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description: 'A list of reasons for why the Incident is considered related.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'A list of Related Incidents and their relationships.' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
  postIncidentsIdResponderRequests: oc
    .route({
      method: 'POST',
      path: '/incidents/{id}/responder_requests',
      tags: ['Incidents'],
      summary: 'Create a responder request for an incident',
      description:
        'Send a new responder request for the specified incident. This endpoint requires the account to have access to the [responder requests](https://support.pagerduty.com/main/docs/add-responders) feature.\n\n**Account Ability Requirement**: The account must have the `coordinated_responding` ability. Returns 402 Payment Required if the ability is missing. You can use the [List Abilities API](openapiv3.json/paths/~1abilities/get) to check account abilities.\n\nA user or an escalation policy can be requested. The responder targets will be notified via their high urgency notification rules, until the target user has either accepted or declined the request.\nPrevious responder requests for a given target can be cancelled (preventing them from further notifying or escalating), with the [Cancel Responder Requests](openapiv3.json/paths/~1incidents~1{id}~1responder_requests~1cancel/put) endpoint.\n\nScoped OAuth requires: `incidents.write`\n',
      successDescription: 'The new responder request for the given incident.',
    })
    .input(
      z.object({
        id: z.string(),
        requester_id: z.string().meta({ description: 'The user id of the requester.' }),
        message: z.string().meta({ description: 'The message sent with the responder request.' }),
        responder_request_targets: z
          .any()
          .meta({ description: 'The array of targets the responder request is sent to.' }),
      }),
    )
    .output(z.object({ responder_request: ResponderRequestSchema })),
  putIncidentsIdResponderRequestsCancel: oc
    .route({
      method: 'PUT',
      path: '/incidents/{id}/responder_requests/cancel',
      tags: ['Incidents'],
      summary: 'Cancel responder requests for an incident',
      description:
        'Cancel pending responder requests for the specified incident.\n\nThis endpoint allows you to cancel responder requests for specified targets that are in a pending state. Only responders who have not yet joined or declined can be cancelled. This endpoint requires the account to have access to the [responder requests](https://support.pagerduty.com/main/docs/add-responders) feature.\n\n**Account Ability Requirement**: The account must have the `coordinated_responding` ability. Returns 402 Payment Required if the ability is missing. You can use the [List Abilities API](openapiv3.json/paths/~1abilities/get) to check account abilities.\n\n**State Constraints**: Only responders in the `pending` state can be cancelled. Responders who have already `joined` or `declined` are not affected (the result will indicate their current state).\n\n**User vs Escalation Policy Behavior**:\n- **Users**: Direct cancellation, updates state to `user_cancelled`, stops notifications\n- **Escalation Policies**: Stops the escalation process, updates state of all pending users from that escalation policy to `user_cancelled` and stops notifications\n\n**Result Values**:\n- `cancelled`: Successfully cancelled\n- `joined`: User already joined (not cancelled)\n- `declined`: User already declined (not cancelled)\n- `not_found`: Target not found or not part of any responder request\n\nScoped OAuth requires: `incidents.write`\n',
      successDescription: 'The result of cancelling responder requests for the given incident.',
    })
    .input(
      z.object({
        id: z.string(),
        requester_id: z.string().meta({ description: 'The user id of the requester.' }),
        responder_request_targets: z
          .array(
            z.object({
              type: z
                .enum(['user_reference', 'escalation_policy_reference'])
                .meta({
                  description: 'The type of target (either a user or an escalation policy)',
                }),
              id: z.string().meta({ description: 'The id of the user or escalation policy' }),
            }),
          )
          .meta({ description: 'The array of targets to cancel.' }),
      }),
    )
    .output(
      z.object({
        responder_request_targets: z
          .array(
            z.object({
              type: z
                .enum(['user_reference', 'escalation_policy_reference'])
                .meta({
                  description: 'The type of target (either a user or an escalation policy)',
                }),
              id: z.string().meta({ description: 'The id of the user or escalation policy' }),
              result: z
                .enum(['cancelled', 'joined', 'declined', 'not_found'])
                .meta({ description: 'The result of the cancellation attempt' }),
            }),
          )
          .meta({ description: 'The array of targets with their cancellation results.' }),
      }),
    ),
  getIncidentsReviews: oc
    .route({
      method: 'GET',
      path: '/incidents/reviews',
      tags: ['Post-Incident Reviews'],
      summary: 'List Post-Incident Reviews',
      description:
        'List the Post-Incident Reviews on the account, newest first by creation time.\n\nOnly Post-Incident Reviews on Incidents the caller can see are returned. Each entry is a summary; fetch the Post-Incident Review by its Incident to get its sections.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n',
      successDescription: 'A page of Post-Incident Reviews on the account.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['started', 'in_review', 'completed'])),
          )
          .exactOptional(),
        status_not: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['started', 'in_review', 'completed'])),
          )
          .exactOptional(),
        status_not_empty: z.stringbool().exactOptional(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        created_until: z.iso.datetime({ offset: true }).exactOptional(),
        has_open_action_items: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        incident_reviews: z.array(IncidentReviewListItemSchema),
        limit: z
          .int()
          .meta({ description: 'The number of results per page requested.' })
          .exactOptional(),
        more: z
          .boolean()
          .meta({ description: 'Whether more Post-Incident Reviews exist after this page.' })
          .exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description:
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
          })
          .exactOptional(),
      }),
    ),
  getIncidentsReviewsActionItems: oc
    .route({
      method: 'GET',
      path: '/incidents/reviews/action_items',
      tags: ['Post-Incident Reviews'],
      summary: 'List action items across all Post-Incident Reviews',
      description:
        "List the action items across every Post-Incident Review on the account, oldest first by creation time.\n\nOnly action items on Post-Incident Reviews the caller can see are returned. Each action item's `incident_id` identifies the Post-Incident Review it belongs to.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n",
      successDescription: "A page of action items across the account's Post-Incident Reviews.",
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        assignee: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        assignee_not: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        assignee_not_empty: z.stringbool().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status_not: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status_not_empty: z.stringbool().exactOptional(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        created_until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        action_items: z.array(IncidentReviewActionItemSchema),
        limit: z
          .int()
          .meta({ description: 'The number of results per page requested.' })
          .exactOptional(),
        more: z
          .boolean()
          .meta({ description: 'Whether more action items exist after this page.' })
          .exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description:
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
          })
          .exactOptional(),
      }),
    ),
  getIncidentsIdReview: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/review',
      tags: ['Post-Incident Reviews'],
      summary: 'Get a Post-Incident Review',
      description:
        'Get the Post-Incident Review for the specified Incident.\n\nA Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.\n\nReturns `404` if the Incident has no Post-Incident Review, or if the caller cannot see it.\n\nScoped OAuth requires: `incident_reviews.read`\n',
      successDescription: 'The Post-Incident Review for the specified Incident.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ incident_review: IncidentReviewSchema })),
  postIncidentsIdReview: oc
    .route({
      method: 'POST',
      path: '/incidents/{id}/review',
      tags: ['Post-Incident Reviews'],
      summary: 'Create a Post-Incident Review',
      description:
        "Create a Post-Incident Review for the specified Incident.\n\nAn Incident can have at most one Post-Incident Review, so this returns `400` if the Incident already has one. A caller that wants create-or-fetch behaviour should fall back to `GET` on failure.\n\nThe new Post-Incident Review follows the account's default template, which determines its sections.\n\nWhen called with a User API token, the caller owns the new Post-Incident Review. An account API key may name an owner with `owner_user_id`.\n\nReturns `400` if `owner_user_id` is not a User on the account, or if a User API token names someone other than the caller.\n\nScoped OAuth requires: `incident_reviews.write`\n",
      successStatus: 201,
      successDescription: 'The Post-Incident Review created.',
    })
    .input(
      z.object({
        id: z.string(),
        title: z.string().max(255).meta({ description: 'The title of the Post-Incident Review.' }),
        owner_user_id: z
          .string()
          .meta({
            description:
              'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ incident_review: IncidentReviewSchema })),
  putIncidentsIdReview: oc
    .route({
      method: 'PUT',
      path: '/incidents/{id}/review',
      tags: ['Post-Incident Reviews'],
      summary: 'Update a Post-Incident Review',
      description:
        'Update the Post-Incident Review for the specified Incident.\n\nThis is a partial update: an omitted field leaves the current value unchanged.\n\nMoving `status` to `completed` is rejected with `409` while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, any other change to a `completed` Post-Incident Review is rejected with `409` until it is reopened by setting `status` to another value. Completing or reopening a Post-Incident Review requires permission to complete it, or the request is rejected with `403`.\n\n`409` is also returned if the Post-Incident Review is locked, or if it uses a format this version of the API cannot edit.\n\nScoped OAuth requires: `incident_reviews.write`\n',
      successDescription: 'The Post-Incident Review updated.',
    })
    .input(
      z.object({
        id: z.string(),
        title: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The updated title of the Post-Incident Review.' })
          .exactOptional(),
        status: z
          .enum(['started', 'in_review', 'completed'])
          .meta({ description: 'The updated status of the Post-Incident Review.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ incident_review: IncidentReviewSchema })),
  getIncidentsIdReviewActionItems: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/review/action_items',
      tags: ['Post-Incident Reviews'],
      summary: 'List action items for a Post-Incident Review',
      description:
        'List the action items on the Post-Incident Review for the specified Incident, oldest first by creation time.\n\nReturns an empty list for a Post-Incident Review that has no action items, and `404` when the Incident has no Post-Incident Review, or if the caller cannot see it.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n',
      successDescription: 'An array of action items on the Post-Incident Review.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        action_items: z.array(IncidentReviewActionItemSchema),
        limit: z
          .int()
          .meta({ description: 'The number of results per page requested.' })
          .exactOptional(),
        more: z
          .boolean()
          .meta({ description: 'Whether more action items exist after this page.' })
          .exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description:
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
          })
          .exactOptional(),
      }),
    ),
  postIncidentsIdReviewMarkers: oc
    .route({
      method: 'POST',
      path: '/incidents/{id}/review/markers',
      tags: ['Post-Incident Reviews'],
      summary: 'Add a marker to a Post-Incident Review timeline',
      description:
        'Add a marker to the timeline of the Post-Incident Review for the specified Incident.\n\nA marker highlights a point of interest on the timeline. Each entry in `notes` is added as its own event attached to the new marker.\n\nReturns `404` when the Incident has no Post-Incident Review, or if the caller cannot see it, and `409` when the Post-Incident Review is `completed` and must be reopened first.\n\n`409` is also returned if the Post-Incident Review is locked, or if it uses a format this version of the API cannot edit.\n\nScoped OAuth requires: `incident_reviews.write`\n',
      successStatus: 201,
      successDescription: 'The marker created.',
    })
    .input(
      z.object({
        id: z.string(),
        title: z.string().max(255).meta({ description: 'The title of the marker.' }),
        type: z
          .string()
          .meta({
            description:
              'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
          })
          .exactOptional(),
        notes: z
          .array(z.string().min(1))
          .min(1)
          .meta({
            description:
              'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
          }),
      }),
    )
    .output(z.object({ marker: IncidentReviewMarkerSchema })),
  getIncidentsIdScribeTranscripts: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/scribe_transcripts',
      tags: ['Incidents'],
      summary: 'Get Scribe transcripts for an incident',
      description:
        'Get download links for the Scribe transcripts of the specified incident. Only Scribes that have completed are returned; a Scribe that is still in progress does not appear in the response.\n\nEach entry contains a presigned `download_url` for a single transcript format, selected with the `format` query parameter (`enhanced` by default, or `raw`). \n\nThe `download_url` is time-limited and expires after one hour, so request a new one if it has expired. `download_url` is `null` when the transcript is not available for the requested format.\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'The completed Scribe transcripts for the specified incident.',
    })
    .input(
      z.object({
        id: z.string(),
        format: z.enum(['enhanced', 'raw']).default('enhanced').exactOptional(),
      }),
    )
    .output(
      z.object({
        scribe_transcripts: z
          .array(
            z.object({
              scribe_id: z.string().meta({ description: 'The ID of the Scribe.' }),
              format: z
                .enum(['enhanced', 'raw'])
                .meta({ description: 'The transcript format that `download_url` corresponds to.' }),
              started_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time the Scribe started.' })
                .exactOptional(),
              ended_at: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'The time the Scribe ended.' })
                .exactOptional(),
              download_url: z
                .string()
                .nullable()
                .meta({
                  description:
                    'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
                }),
            }),
          )
          .meta({ description: 'The Scribe transcripts associated with the incident.' }),
      }),
    ),
  postIncidentsIdSnooze: oc
    .route({
      method: 'POST',
      path: '/incidents/{id}/snooze',
      tags: ['Incidents'],
      summary: 'Snooze an incident',
      description:
        'Snooze an incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      successStatus: 201,
      successDescription: 'The incident that was successfully snoozed.',
    })
    .input(
      z.object({
        id: z.string(),
        duration: z
          .int()
          .min(1)
          .max(604800)
          .meta({
            description:
              'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
          }),
      }),
    )
    .output(z.object({ incident: IncidentSchema })),
  postIncidentsIdStatusUpdates: oc
    .route({
      method: 'POST',
      path: '/incidents/{id}/status_updates',
      tags: ['Incidents'],
      summary: 'Create a status update on an incident',
      description:
        'Create a new status update for the specified incident. Optionally pass `subject` and `html_message` properties in the request body to override the email notification that gets sent.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
      successDescription: 'The new status update for the specified incident.',
    })
    .input(
      z.object({
        id: z.string(),
        message: z.string().meta({ description: 'The message to be posted as a status update.' }),
        subject: z
          .string()
          .meta({
            description:
              'The subject to be sent for the custom html email status update. Required if sending custom html email.',
          })
          .exactOptional(),
        html_message: z
          .string()
          .meta({
            description:
              'The html content to be sent for the custom html email status update. Required if sending custom html email.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ status_update: StatusUpdateSchema })),
  getIncidentsIdStatusUpdatesSubscribers: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/status_updates/subscribers',
      tags: ['Incidents'],
      summary: 'List Notification Subscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Incident.\n\n<!-- theme: warning -->\n> Users must be added through `POST /incident/{id}/status_updates/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        z.intersection(
          PaginationSchema,
          z.object({
            subscribers: z.array(NotificationSubscriberWithContextSchema).exactOptional(),
          }),
        ),
        z.object({
          account_id: z
            .string()
            .meta({ description: 'The ID of the account belonging to the subscriber entity' })
            .exactOptional(),
        }),
      ),
    ),
  postIncidentsIdStatusUpdatesSubscribers: oc
    .route({
      method: 'POST',
      path: '/incidents/{id}/status_updates/subscribers',
      tags: ['Incidents'],
      summary: 'Add Notification Subscribers',
      description:
        'Subscribe the given entities to Incident Status Update Notifications.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional(),
      }),
    ),
  postIncidentsIdStatusUpdatesUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/incidents/{id}/status_updates/unsubscribe',
      tags: ['Incidents'],
      summary: 'Remove Notification Subscriber',
      description:
        'Unsubscribes the matching Subscribers from Incident Status Update Notifications.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        deleted_count: z.number(),
        unauthorized_count: z.number(),
        non_existent_count: z.number(),
      }),
    ),
  getIncidentsTypes: oc
    .route({
      method: 'GET',
      path: '/incidents/types',
      tags: ['Incident Types'],
      summary: 'List incident types',
      description:
        'List the available incident types\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\nThese can be filtered by enabled or disabled types.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidentType)\n\nScoped OAuth requires: `incident_types.read`\n',
      successDescription:
        'An array of all types for the account. The default incident type will automatically return on this list.',
    })
    .input(
      z.object({
        filter: z.enum(['enabled', 'disabled', 'all']).default('enabled').exactOptional(),
      }),
    )
    .output(z.object({ incident_types: z.array(IncidentTypeSchema) })),
  postIncidentsTypes: oc
    .route({
      method: 'POST',
      path: '/incidents/types',
      tags: ['Incident Types'],
      summary: 'Create an Incident Type',
      description:
        'Create a new incident type.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidentType)\n\nScoped OAuth requires: `incident_types.write`\n',
      successStatus: 201,
      successDescription: 'The incident type object created.',
    })
    .input(
      z.object({
        incident_type: z
          .object({
            name: z
              .string()
              .max(50)
              .meta({
                description:
                  'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
              }),
            display_name: z
              .string()
              .max(50)
              .meta({
                description:
                  'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
              }),
            parent_type: z
              .string()
              .meta({
                description:
                  'The parent type of the Incident Type. Either name or id of the parent type can be used.',
              }),
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the Incident Type.' })
              .exactOptional(),
          })
          .meta({ description: 'Details of the incident type to be created.' }),
      }),
    )
    .output(z.object({ incident_type: IncidentTypeSchema })),
  getIncidentsTypesTypeIdOrName: oc
    .route({
      method: 'GET',
      path: '/incidents/types/{type_id_or_name}',
      tags: ['Incident Types'],
      summary: 'Get an Incident Type',
      description:
        'Get detailed information about a single incident type. Accepts either an incident type id, or an incident type name.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incident)\n\nScoped OAuth requires: `incident_types.read`\n',
      successDescription: 'The incident type requested.',
    })
    .input(z.object({ type_id_or_name: z.string() }))
    .output(z.object({ incident_type: IncidentTypeSchema })),
  putIncidentsTypesTypeIdOrName: oc
    .route({
      method: 'PUT',
      path: '/incidents/types/{type_id_or_name}',
      tags: ['Incident Types'],
      summary: 'Update an Incident Type',
      description:
        'Update an Incident Type.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incident)\n\nScoped OAuth requires: `incident_types.write`\n',
      successDescription: 'The incident type object updated.',
    })
    .input(
      z.object({
        type_id_or_name: z.string(),
        incident_type: z
          .object({
            display_name: z
              .string()
              .max(50)
              .meta({ description: 'The display name of the Incident Type.' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the Incident Type.' })
              .exactOptional(),
          })
          .meta({ description: 'Details of the incident type to be created.' }),
      }),
    )
    .output(z.object({ incident_type: IncidentTypeSchema })),
  getIncidentsTypesTypeIdOrNameCustomFields: oc
    .route({
      method: 'GET',
      path: '/incidents/types/{type_id_or_name}/custom_fields',
      tags: ['Incident Types'],
      summary: 'List Incident Type Custom Fields',
      description:
        'List the custom fields for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
      successDescription:
        'The custom fields for the incident type requested. Passing in include[]=field_options will return the field options for the custom field.',
    })
    .input(
      z.object({
        type_id_or_name: z.string(),
        'include[]': z.literal('field_options').exactOptional(),
      }),
    )
    .output(z.object({ fields: z.array(IncidentTypeCustomFieldWithOptionsSchema) })),
  postIncidentsTypesTypeIdOrNameCustomFields: oc
    .route({
      method: 'POST',
      path: '/incidents/types/{type_id_or_name}/custom_fields',
      tags: ['Incident Types'],
      summary: 'Create a Custom Field for an Incident Type',
      description:
        'Create a Custom Field for an Incident Type\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successStatus: 201,
      successDescription: 'The custom field object created.',
    })
    .input(
      z.object({
        type_id_or_name: z.string(),
        field: z
          .object({
            name: z.string().max(50).meta({ description: 'The name of the custom field.' }),
            display_name: z
              .string()
              .max(50)
              .meta({ description: 'The display name of the Incident Type.' }),
            data_type: z.string().meta({ description: 'The data type of the custom field.' }),
            field_type: z
              .enum(['single_value', 'single_value_fixed', 'multi_value', 'multi_value_fixed'])
              .meta({ description: 'The field type of the custom field.' }),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the custom field.' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Whether the custom field is enabled.' })
              .exactOptional(),
            default_value: z
              .string()
              .meta({ description: 'The default value of the custom field.' })
              .exactOptional(),
            field_options: z
              .array(CustomFieldsFieldOptionSchema)
              .meta({
                description:
                  'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details of the custom field to be created.' }),
      }),
    )
    .output(z.object({ field: IncidentTypeCustomFieldsSchema })),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldId: oc
    .route({
      method: 'GET',
      path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}',
      tags: ['Incident Types'],
      summary: 'Get an Incident Type Custom Field',
      description:
        'Get a custom field for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
      successDescription: 'The incident type custom field requested.',
    })
    .input(
      z.object({
        type_id_or_name: z.string(),
        field_id: z.string(),
        'include[]': z.literal('field_options').exactOptional(),
      }),
    )
    .output(z.object({ field: IncidentTypeCustomFieldWithOptionsSchema })),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldId: oc
    .route({
      method: 'PUT',
      path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}',
      tags: ['Incident Types'],
      summary: 'Update a Custom Field for an Incident Type',
      description:
        'Update a custom field for an incident type. Field Options can also be updated within the same call.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successDescription: 'The updated custom field object.',
    })
    .input(
      z.object({
        type_id_or_name: z.string(),
        field_id: z.string(),
        field: z
          .object({
            display_name: z
              .string()
              .max(50)
              .meta({ description: 'The display name of the Incident Type.' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Whether the Incident Type is enabled.' })
              .exactOptional(),
            default_value: z
              .string()
              .meta({ description: 'The default value of the custom field.' })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the custom field.' })
              .exactOptional(),
            field_options: z
              .array(CustomFieldsFieldOptionSchema)
              .meta({
                description:
                  'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details of the custom field to be updated.' }),
      }),
    )
    .output(z.object({ field: IncidentTypeCustomFieldWithOptionsSchema })),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldId: oc
    .route({
      method: 'DELETE',
      path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}',
      tags: ['Incident Types'],
      summary: 'Delete a Custom Field for an Incident Type',
      description:
        'Delete a custom field for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successStatus: 204,
      successDescription: 'The field was deleted successfully.',
    })
    .input(z.object({ type_id_or_name: z.string(), field_id: z.string() })),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: oc
    .route({
      method: 'GET',
      path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options',
      tags: ['Incident Types'],
      summary: 'List Field Options on a Custom Field',
      description:
        'List field options for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
      successDescription: 'The field option for the custom field requested.',
    })
    .input(z.object({ type_id_or_name: z.string(), field_id: z.string() }))
    .output(z.object({ field_options: z.array(CustomFieldsFieldOptionSchema) })),
  postIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: oc
    .route({
      method: 'POST',
      path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options',
      tags: ['Incident Types'],
      summary: 'Create a Field Option for a Custom Field',
      description:
        'Create a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successStatus: 201,
      successDescription: 'The field option for the custom field created.',
    })
    .input(
      z.object({
        type_id_or_name: z.string(),
        field_id: z.string(),
        field_option: z
          .object({
            data: z.object({
              data_type: z
                .string()
                .meta({ description: 'The data type of the Field Option for the Custom Field.' }),
              value: z
                .string()
                .meta({ description: 'The value of the Field Option for the Custom Field.' }),
            }),
          })
          .meta({ description: 'Details of the field option to be created.' }),
      }),
    )
    .output(z.object({ field_option: CustomFieldsEditableFieldOptionSchema })),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: oc
    .route({
      method: 'GET',
      path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}',
      tags: ['Incident Types'],
      summary: 'Get a Field Option on a Custom Field',
      description:
        'Get a field option on a custom field\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
      successDescription: 'The field option of the custom field requested.',
    })
    .input(
      z.object({ type_id_or_name: z.string(), field_option_id: z.string(), field_id: z.string() }),
    )
    .output(z.object({ field_option: CustomFieldsEditableFieldOptionSchema })),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: oc
    .route({
      method: 'PUT',
      path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}',
      tags: ['Incident Types'],
      summary: 'Update a Field Option for a Custom Field',
      description:
        'Update a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successDescription: 'The field option for the custom field updated.',
    })
    .input(
      z.object({
        type_id_or_name: z.string(),
        field_option_id: z.string(),
        field_id: z.string(),
        field_option: z
          .object({
            data: z.object({
              data_type: z
                .string()
                .meta({ description: 'The data type of the Field Option on the Custom Field.' }),
              value: z
                .string()
                .meta({ description: 'The value of the Field Option on the Custom Field.' }),
            }),
          })
          .meta({ description: 'Details of the field option on a custom field to be updated.' }),
      }),
    )
    .output(z.object({ field_option: CustomFieldsEditableFieldOptionSchema })),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: oc
    .route({
      method: 'DELETE',
      path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}',
      tags: ['Incident Types'],
      summary: 'Delete a Field Option for a Custom Field',
      description:
        'Delete a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successStatus: 204,
      successDescription: 'The field option was deleted successfully.',
    })
    .input(
      z.object({ type_id_or_name: z.string(), field_option_id: z.string(), field_id: z.string() }),
    ),
  getIncidentsCustomFields: oc
    .route({
      method: 'GET',
      path: '/incidents/custom_fields',
      tags: ['Incident Custom Fields'],
      summary: 'List Fields',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields/get)\n\nList Custom Fields on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
      deprecated: true,
      successDescription: 'A list of fields.',
    })
    .input(z.object({ 'include[]': z.literal('field_options').exactOptional() }))
    .output(z.object({ fields: z.array(CustomFieldsFieldWithOptionsSchema) })),
  postIncidentsCustomFields: oc
    .route({
      method: 'POST',
      path: '/incidents/custom_fields',
      tags: ['Incident Custom Fields'],
      summary: 'Create a Field',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields/post)\n\nCreates a new Custom Field on the Base Incident Type, along with the Field Options if provided. \\\nAn account may have up to 10 Fields.\n\nScoped OAuth requires: `custom_fields.write`\n',
      deprecated: true,
      successStatus: 201,
      successDescription: 'The field object created, along with the Field Options if provided.',
    })
    .input(z.object({ field: CustomFieldsFieldWithOptionsSchema }))
    .output(z.object({ field: CustomFieldsFieldWithOptionsSchema })),
  getIncidentsCustomFieldsFieldId: oc
    .route({
      method: 'GET',
      path: '/incidents/custom_fields/{field_id}',
      tags: ['Incident Custom Fields'],
      summary: 'Get a Field',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/get)\n\nShow detailed information about a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
      deprecated: true,
      successDescription: 'The field requested.',
    })
    .input(
      z.object({ field_id: z.string(), 'include[]': z.literal('field_options').exactOptional() }),
    )
    .output(z.object({ field: CustomFieldsFieldWithOptionsSchema })),
  putIncidentsCustomFieldsFieldId: oc
    .route({
      method: 'PUT',
      path: '/incidents/custom_fields/{field_id}',
      tags: ['Incident Custom Fields'],
      summary: 'Update a Field',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/put)\n\nUpdate a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      deprecated: true,
      successDescription: 'The field object updated.',
    })
    .input(z.object({ field_id: z.string(), field: CustomFieldsEditableFieldSchema }))
    .output(z.object({ field: CustomFieldsFieldSchema })),
  deleteIncidentsCustomFieldsFieldId: oc
    .route({
      method: 'DELETE',
      path: '/incidents/custom_fields/{field_id}',
      tags: ['Incident Custom Fields'],
      summary: 'Delete a Field',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/delete)\n\nDelete a Custom Field from the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      deprecated: true,
      successStatus: 204,
      successDescription: 'The field was deleted successfully.',
    })
    .input(z.object({ field_id: z.string() })),
  getIncidentsCustomFieldsFieldIdFieldOptions: oc
    .route({
      method: 'GET',
      path: '/incidents/custom_fields/{field_id}/field_options',
      tags: ['Incident Custom Fields'],
      summary: 'List Field Options',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options/get)\n\nList all enabled Field Options for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
      deprecated: true,
      successDescription: 'A list of field options.',
    })
    .input(z.object({ field_id: z.string() }))
    .output(z.object({ field_options: z.array(CustomFieldsFieldOptionSchema) })),
  postIncidentsCustomFieldsFieldIdFieldOptions: oc
    .route({
      method: 'POST',
      path: '/incidents/custom_fields/{field_id}/field_options',
      tags: ['Incident Custom Fields'],
      summary: 'Create a Field Option',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options/post)\n\nCreate a new Field Option for a Custom Field on the Base Incident Type. Field Options may only be created for Fields that have `field_options`. A Field may have no more than 10 enabled options.\n\nScoped OAuth requires: `custom_fields.write`\n',
      deprecated: true,
      successStatus: 201,
      successDescription: 'The field option created.',
    })
    .input(z.object({ field_id: z.string(), field_option: CustomFieldsFieldOptionSchema }))
    .output(z.object({ field_option: CustomFieldsFieldOptionSchema })),
  putIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: oc
    .route({
      method: 'PUT',
      path: '/incidents/custom_fields/{field_id}/field_options/{field_option_id}',
      tags: ['Incident Custom Fields'],
      summary: 'Update a Field Option',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options~1{field_option_id}/put)\n\nUpdate a Field Option for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      deprecated: true,
      successDescription: 'The field option object updated.',
    })
    .input(
      z.object({
        field_id: z.string(),
        field_option_id: z.string(),
        field_option: CustomFieldsEditableFieldOptionSchema,
      }),
    )
    .output(z.object({ field_option: CustomFieldsFieldOptionSchema })),
  deleteIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: oc
    .route({
      method: 'DELETE',
      path: '/incidents/custom_fields/{field_id}/field_options/{field_option_id}',
      tags: ['Incident Custom Fields'],
      summary: 'Delete a Field Option',
      description:
        '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options~1{field_option_id}/delete)\n\nDelete a Field Option for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
      deprecated: true,
      successStatus: 204,
      successDescription: 'The field option was deleted successfully.',
    })
    .input(z.object({ field_id: z.string(), field_option_id: z.string() })),
  getIpAllowLists: oc
    .route({
      method: 'GET',
      path: '/ip_allow_lists',
      tags: ['IP Allow Lists'],
      summary: 'List IP allow lists',
      description:
        'Return all IP allow lists for the account.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.read`\n',
      successDescription: 'IP allow lists retrieved successfully.',
    })
    .output(z.object({ ip_allow_lists: z.array(IpAllowListSchema).max(1) })),
  postIpAllowLists: oc
    .route({
      method: 'POST',
      path: '/ip_allow_lists',
      tags: ['IP Allow Lists'],
      summary: 'Create an IP allow list',
      description:
        "Create the account's IP allow list.\n\n`targets` is required. A `400` is returned when `targets` is missing or empty, contains duplicates, or contains a value other than `web` or `mobile`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n",
      successStatus: 201,
      successDescription: 'IP allow list created.',
    })
    .input(z.object({ ip_allow_list: IpAllowListSchema }))
    .output(z.object({ ip_allow_list: IpAllowListSchema })),
  getIpAllowListsId: oc
    .route({
      method: 'GET',
      path: '/ip_allow_lists/{id}',
      tags: ['IP Allow Lists'],
      summary: 'Get an IP allow list',
      description:
        'Return the IP allow list with the given `id`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.read`\n',
      successDescription: 'IP allow list retrieved successfully.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ ip_allow_list: IpAllowListSchema })),
  putIpAllowListsId: oc
    .route({
      method: 'PUT',
      path: '/ip_allow_lists/{id}',
      tags: ['IP Allow Lists'],
      summary: 'Update an IP allow list',
      description:
        'Update the IP allow list with the given `id`. Updates are applied per field: any field omitted from the request body is left unchanged, and a provided `cidr_entries` or `targets` array fully replaces the existing one.\n\nA `400` is returned when `targets` is empty, contains duplicates, or contains a value other than `web` or `mobile`.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n',
      successDescription: 'IP allow list updated successfully.',
    })
    .input(z.object({ id: z.string(), ip_allow_list: IpAllowListUpdateSchema }))
    .output(z.object({ ip_allow_list: IpAllowListSchema })),
  deleteIpAllowListsId: oc
    .route({
      method: 'DELETE',
      path: '/ip_allow_lists/{id}',
      tags: ['IP Allow Lists'],
      summary: 'Delete an IP allow list',
      description:
        'Delete the IP allow list with the given `id`. Subsequent `GET` and `PUT` requests for the same `id` will return `404`. The list is no longer enforced once deleted.\n\nOnly Account Owners, Global Admins, and Account API Keys can call this endpoint.\n\nScoped OAuth requires: `ip_allow_lists.write`\n',
      successStatus: 204,
      successDescription: 'IP allow list deleted successfully. No response body.',
    })
    .input(z.object({ id: z.string() })),
  getIpAllowListsIdAuditRecords: oc
    .route({
      method: 'GET',
      path: '/ip_allow_lists/{id}/audit/records',
      tags: ['IP Allow Lists'],
      summary: 'List audit records for an IP allow list',
      description:
        'The response will include audit records with changes that are made to the given IP allow list.\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      successDescription: 'Records matching the query criteria.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema),
  getLicenseAllocations: oc
    .route({
      method: 'GET',
      path: '/license_allocations',
      tags: ['Licenses'],
      summary: 'List License Allocations',
      description:
        'List the Licenses allocated to Users within your Account\n\nScoped OAuth requires: `licenses.read`\n',
      successDescription: 'License allocations to Users within your Account',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({
          license_allocations: z
            .array(
              z.object({
                user: UserReferenceSchema,
                license: z.unknown(),
                allocated_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'Indicates the date and time the License was allocated to the User',
                  }),
              }),
            )
            .exactOptional(),
        }),
        PaginationSchema,
      ),
    ),
  getLicenses: oc
    .route({
      method: 'GET',
      path: '/licenses',
      tags: ['Licenses'],
      summary: 'List Licenses',
      description:
        'List the Licenses associated with your Account\n\nScoped OAuth requires: `licenses.read`\n',
      successDescription: 'Licenses associated with your Account',
    })
    .output(z.object({ licenses: z.array(LicenseWithCountsSchema).exactOptional() })),
  getLogEntries: oc
    .route({
      method: 'GET',
      path: '/log_entries',
      tags: ['Log Entries'],
      summary: 'List log entries',
      description:
        'List all of the incident log entries across the entire account.\n\nA log of all the events that happen to an Incident, and these are exposed as Log Entries.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#log-entries)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'A paginated array of log entries.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        is_overview: z.stringbool().default(false).exactOptional(),
        'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          log_entries: z.array(
            z.xor([
              AcknowledgeLogEntrySchema,
              AnnotateLogEntrySchema,
              AssignLogEntrySchema,
              DelegateLogEntrySchema,
              EscalateLogEntrySchema,
              ExhaustEscalationPathLogEntrySchema,
              NotifyLogEntrySchema,
              ReachAckLimitLogEntrySchema,
              ReachTriggerLimitLogEntrySchema,
              RepeatEscalationPathLogEntrySchema,
              ResolveLogEntrySchema,
              SnoozeLogEntrySchema,
              TriggerLogEntrySchema,
              UnacknowledgeLogEntrySchema,
              UrgencyChangeLogEntrySchema,
            ]),
          ),
        }),
      ),
    ),
  getLogEntriesId: oc
    .route({
      method: 'GET',
      path: '/log_entries/{id}',
      tags: ['Log Entries'],
      summary: 'Get a log entry',
      description:
        'Get details for a specific incident log entry. This method provides additional information you can use to get at raw event data.\n\nA log of all the events that happen to an Incident, and these are exposed as Log Entries.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#log-entries)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription: 'A single log entry.',
    })
    .input(
      z.object({
        id: z.string(),
        time_zone: z.string().exactOptional(),
        'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
      }),
    )
    .output(
      z.object({
        log_entry: z.xor([
          AcknowledgeLogEntrySchema,
          AnnotateLogEntrySchema,
          AssignLogEntrySchema,
          DelegateLogEntrySchema,
          EscalateLogEntrySchema,
          ExhaustEscalationPathLogEntrySchema,
          NotifyLogEntrySchema,
          ReachAckLimitLogEntrySchema,
          ReachTriggerLimitLogEntrySchema,
          RepeatEscalationPathLogEntrySchema,
          ResolveLogEntrySchema,
          SnoozeLogEntrySchema,
          TriggerLogEntrySchema,
          UnacknowledgeLogEntrySchema,
          UrgencyChangeLogEntrySchema,
        ]),
      }),
    ),
  putLogEntriesIdChannel: oc
    .route({
      method: 'PUT',
      path: '/log_entries/{id}/channel',
      tags: ['Log Entries'],
      summary: 'Update log entry channel information.',
      description:
        'Update an existing incident log entry channel.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#log-entries)\n\nScoped OAuth requires: `incidents.write`\n',
      successStatus: 202,
      successDescription: 'The channel information modification was accepted.',
    })
    .input(
      z.object({
        id: z.string(),
        channel: z
          .object({
            details: z.string().meta({ description: 'New channel details' }),
            type: z
              .enum(['web_trigger', 'mobile'])
              .meta({
                description: 'Channel type. Cannot be changed and must match the present value.',
              }),
          })
          .meta({ description: 'The parameters to update.' }),
      }),
    ),
  getMaintenanceWindows: oc
    .route({
      method: 'GET',
      path: '/maintenance_windows',
      tags: ['Maintenance Windows'],
      summary: 'List maintenance windows',
      description:
        'List existing maintenance windows, optionally filtered by service and/or team, or whether they are from the past, present or future.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'A paginated array of maintenance windows.',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'service_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'include[]': z.enum(['teams', 'services', 'users']).exactOptional(),
        filter: z.enum(['past', 'future', 'ongoing', 'open', 'all']).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ maintenance_windows: z.array(MaintenanceWindowSchema) }),
      ),
    ),
  postMaintenanceWindows: oc
    .route({
      method: 'POST',
      path: '/maintenance_windows',
      tags: ['Maintenance Windows'],
      summary: 'Create a maintenance window',
      description:
        'Create a new maintenance window for the specified services. No new incidents will be created for a service that is in maintenance.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 201,
      successDescription: 'The maintenance window that was created.',
    })
    .input(z.object({ maintenance_window: MaintenanceWindowSchema }))
    .output(z.object({ maintenance_window: MaintenanceWindowSchema })),
  getMaintenanceWindowsId: oc
    .route({
      method: 'GET',
      path: '/maintenance_windows/{id}',
      tags: ['Maintenance Windows'],
      summary: 'Get a maintenance window',
      description:
        'Get an existing maintenance window.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The maintenance window that was updated.',
    })
    .input(
      z.object({
        id: z.string(),
        'include[]': z.enum(['teams', 'services', 'users']).exactOptional(),
      }),
    )
    .output(z.object({ maintenance_window: MaintenanceWindowSchema })),
  putMaintenanceWindowsId: oc
    .route({
      method: 'PUT',
      path: '/maintenance_windows/{id}',
      tags: ['Maintenance Windows'],
      summary: 'Update a maintenance window',
      description:
        'Update an existing maintenance window.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The maintenance window that was updated.',
    })
    .input(z.object({ id: z.string(), maintenance_window: MaintenanceWindowSchema }))
    .output(z.object({ maintenance_window: MaintenanceWindowSchema })),
  deleteMaintenanceWindowsId: oc
    .route({
      method: 'DELETE',
      path: '/maintenance_windows/{id}',
      tags: ['Maintenance Windows'],
      summary: 'Delete or end a maintenance window',
      description:
        "Delete an existing maintenance window if it's in the future, or end it if it's currently on-going. If the maintenance window has already ended it cannot be deleted.\n\nA Maintenance Window is used to temporarily disable one or more Services for a set period of time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#maintenance-windows)\n\nScoped OAuth requires: `services.write`\n",
      successStatus: 204,
      successDescription: 'The maintenance window was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      tags: ['Notifications'],
      summary: 'List notifications',
      description:
        'List notifications for a given time range, optionally filtered by type (sms_notification, email_notification, phone_notification, or push_notification).\n\nA Notification is created when an Incident is triggered or escalated.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#notifications)\n\nScoped OAuth requires: `users:notifications.read`\n',
      successDescription: 'A paginated array of notifications.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        filter: z
          .enum([
            'sms_notification',
            'email_notification',
            'phone_notification',
            'push_notification',
          ])
          .exactOptional(),
        'include[]': z.literal('users').exactOptional(),
      }),
    )
    .output(
      z.intersection(PaginationSchema, z.object({ notifications: z.array(NotificationSchema) })),
    ),
  deleteOauthDelegations: oc
    .route({
      method: 'DELETE',
      path: '/oauth_delegations',
      tags: ['OAuth Delegations'],
      summary: 'Delete all OAuth delegations',
      description:
        "Delete all OAuth delegations as per provided query parameters.\n\nAn OAuth delegation represents an instance of a user or account's authorization to an app (via OAuth) to access their PagerDuty account.\nCommon apps include the PagerDuty mobile app, Slack, Microsoft Teams, and third-party apps. It also represents a user session in the PagerDuty web app.\n\nDeleting an OAuth delegation will revoke that instance of an app's access to that user or account.\nTo grant access again, reauthorization/reauthentication will be required.\n\nThis endpoint supports deleting mobile app OAuth delegations for a given user, which is equivalent to signing users out of the mobile app. It also supports deleting delegations of type web, which is equivalent to signing users out of the web app.\n\nThis is a synchronous API.\n\nScoped OAuth requires: `oauth_delegations.write`\n",
      successDescription: 'The request to delete delegations has been processed.',
    })
    .input(z.object({ user_id: z.string(), type: z.enum(['mobile', 'web']) }))
    .output(
      z.object({
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    ),
  getOauthDelegationsRevocationRequestsStatus: oc
    .route({
      method: 'GET',
      path: '/oauth_delegations/revocation_requests/status',
      tags: ['OAuth Delegations'],
      summary: 'Get OAuth delegations revocation requests status',
      description:
        '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nGet the status of all OAuth delegations revocation requests for this account, specifically how many requests are still pending. As all requests are now synchronous, no pending requests will be found.\n\nThis endpoint is limited to account owners and admins.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
      deprecated: true,
    })
    .input(z.object({ requested_at_end: z.iso.datetime({ offset: true }).exactOptional() })),
  getOncalls: oc
    .route({
      method: 'GET',
      path: '/oncalls',
      tags: ['On-Calls'],
      summary: 'List all of the on-calls',
      description:
        'List the on-call entries during a given time range.\n\nAn on-call represents a contiguous unit of time for which a User will be on call for a given Escalation Policy and Escalation Rules.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#on-calls)\n\nScoped OAuth requires: `oncalls.read`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
      successDescription: 'A paginated array of on-call objects.',
    })
    .input(
      z.object({
        time_zone: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'include[]': z.enum(['escalation_policies', 'users', 'schedules']).exactOptional(),
        'user_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'escalation_policy_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'schedule_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        earliest: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ oncalls: z.array(OncallSchema) }))),
  getPausedIncidentReportsAlerts: oc
    .route({
      method: 'GET',
      path: '/paused_incident_reports/alerts',
      tags: ['Paused Incident Reports'],
      summary: 'Get Paused Incident Reporting on Alerts',
      description:
        'Returns the 5 most recent alerts that were triggered after being paused and the 5 most recent alerts that were resolved after being paused for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#paused-incident-reports)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription:
        'Paused Incident Reporting on Alerts for the Account or scoped to a Service.',
    })
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        service_id: z
          .string()
          .meta({ examples: ['P123456'] })
          .exactOptional(),
        suspended_by: z.enum(['auto_pause', 'rules']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          paused_incident_reporting_alerts: z
            .object({
              since: z
                .string()
                .meta({
                  description:
                    'The start of the date range over which the report data is represented.',
                })
                .exactOptional(),
              until: z
                .string()
                .meta({
                  description:
                    'The end of the date range over which the report data is represented.',
                })
                .exactOptional(),
              triggered_after_pause_alerts: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'The Alert ID' }).exactOptional(),
                    service_id: z
                      .string()
                      .meta({ description: "The Alert's Service ID" })
                      .exactOptional(),
                    created_at: z
                      .string()
                      .meta({ description: 'The date/time the Alert was created' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'An array of Alerts that were triggered after being paused.' })
                .exactOptional(),
              resolved_after_pause_alerts: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'The Alert ID' }).exactOptional(),
                    service_id: z
                      .string()
                      .meta({ description: "The Alert's Service ID" })
                      .exactOptional(),
                    created_at: z
                      .string()
                      .meta({ description: 'The date/time the Alert was created' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'An array of Alerts that were resolved after being paused.' })
                .exactOptional(),
            })
            .meta({
              description:
                'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
  getPausedIncidentReportsCounts: oc
    .route({
      method: 'GET',
      path: '/paused_incident_reports/counts',
      tags: ['Paused Incident Reports'],
      summary: 'Get Paused Incident Reporting counts',
      description:
        'Returns reporting counts for paused Incident usage for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#paused-incident-reports)\n\nScoped OAuth requires: `incidents.read`\n',
      successDescription:
        'Paused Incident Reporting counts for the Account or scoped to a Service.',
    })
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        service_id: z
          .string()
          .meta({ examples: ['P123456'] })
          .exactOptional(),
        suspended_by: z.enum(['auto_pause', 'rules']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          paused_incident_reporting_counts: z
            .object({
              since: z
                .string()
                .meta({
                  description:
                    'The start of the date range over which the report data is represented.',
                })
                .exactOptional(),
              until: z
                .string()
                .meta({
                  description:
                    'The end of the date range over which the report data is represented.',
                })
                .exactOptional(),
              paused_count: z
                .number()
                .meta({
                  description: 'The total number of paused Alerts for the Account or Servce.',
                })
                .exactOptional(),
              triggered_after_pause_count: z
                .number()
                .meta({
                  description:
                    'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
                })
                .exactOptional(),
              resolved_after_pause_count: z
                .number()
                .meta({
                  description:
                    'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
  getPriorities: oc
    .route({
      method: 'GET',
      path: '/priorities',
      tags: ['Priorities'],
      summary: 'List priorities',
      description:
        'List existing priorities, in order (most to least severe).\n\nA priority is a label representing the importance and impact of an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#priorities)\n\nScoped OAuth requires: `priorities.read`\n',
      successDescription: 'A paginated array of priorities.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ priorities: z.array(PrioritySchema) }))),
  getRulesets: oc
    .route({
      method: 'GET',
      path: '/rulesets',
      tags: ['Rulesets'],
      summary: 'List Rulesets',
      description:
        'List all Rulesets\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.read`\n',
      successDescription: 'A paginated array of Ruleset objects.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ rulesets: z.array(RulesetSchema).exactOptional() }),
      ),
    ),
  postRulesets: oc
    .route({
      method: 'POST',
      path: '/rulesets',
      tags: ['Rulesets'],
      summary: 'Create a Ruleset',
      description:
        'Create a new Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      successStatus: 201,
      successDescription: 'The Ruleset that was created.',
    })
    .input(
      z.object({
        ruleset: z.intersection(
          RulesetSchema,
          z.looseObject({}).refine((val) => ['name'].every((key) => key in val)),
        ),
      }),
    )
    .output(z.object({ ruleset: RulesetSchema.exactOptional() })),
  getRulesetsId: oc
    .route({
      method: 'GET',
      path: '/rulesets/{id}',
      tags: ['Rulesets'],
      summary: 'Get a Ruleset',
      description:
        'Get a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.read`\n',
      successDescription: 'The Ruleset object.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ ruleset: RulesetSchema.exactOptional() })),
  putRulesetsId: oc
    .route({
      method: 'PUT',
      path: '/rulesets/{id}',
      tags: ['Rulesets'],
      summary: 'Update a Ruleset',
      description:
        'Update a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      successDescription: 'The Ruleset that was updated.',
    })
    .input(z.object({ id: z.string(), ruleset: RulesetSchema }))
    .output(z.object({ ruleset: RulesetSchema.exactOptional() })),
  deleteRulesetsId: oc
    .route({
      method: 'DELETE',
      path: '/rulesets/{id}',
      tags: ['Rulesets'],
      summary: 'Delete a Ruleset',
      description:
        'Delete a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      successStatus: 204,
      successDescription: 'The Ruleset was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getRulesetsIdRules: oc
    .route({
      method: 'GET',
      path: '/rulesets/{id}/rules',
      tags: ['Rulesets'],
      summary: 'List Event Rules',
      description:
        "List all Event Rules on a Ruleset.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.read`\n",
      successDescription: 'A paginated array of Event Rule objects.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          rules: z
            .array(EventRuleSchema)
            .meta({ description: 'The paginated list of rules of the Ruleset.' })
            .exactOptional(),
        }),
      ),
    ),
  postRulesetsIdRules: oc
    .route({
      method: 'POST',
      path: '/rulesets/{id}/rules',
      tags: ['Rulesets'],
      summary: 'Create an Event Rule',
      description:
        "Create a new Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.write`\n",
      successStatus: 201,
      successDescription: 'The Event Rule that was created.',
    })
    .input(z.object({ id: z.string(), rule: EventRuleSchema }))
    .output(z.object({ rule: EventRuleSchema.exactOptional() })),
  getRulesetsIdRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/rulesets/{id}/rules/{rule_id}',
      tags: ['Rulesets'],
      summary: 'Get an Event Rule',
      description:
        "Get an Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.read`\n",
      successDescription: 'The Event Rule object.',
    })
    .input(z.object({ id: z.string(), rule_id: z.string() }))
    .output(z.object({ rule: EventRuleSchema.exactOptional() })),
  putRulesetsIdRulesRuleId: oc
    .route({
      method: 'PUT',
      path: '/rulesets/{id}/rules/{rule_id}',
      tags: ['Rulesets'],
      summary: 'Update an Event Rule',
      description:
        "Update an Event Rule. Note that the endpoint supports partial updates, so any number of the writable fields can be provided.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nNote: Create and Update on rules will accept 'description' or 'summary' interchangeably as an extraction action target. Get and List on rules will always return 'summary' as the target. If you are expecting 'description' please change your automation code to expect 'summary' instead.\n\nScoped OAuth requires: `event_rules.write`\n",
      successDescription: 'The Event Rule that was updated.',
    })
    .input(z.object({ id: z.string(), rule_id: z.string(), rule: EventRuleSchema.exactOptional() }))
    .output(z.object({ rule: EventRuleSchema.exactOptional() })),
  deleteRulesetsIdRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/rulesets/{id}/rules/{rule_id}',
      tags: ['Rulesets'],
      summary: 'Delete an Event Rule',
      description:
        'Delete an Event Rule.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nRulesets allow you to route events to an endpoint and create collections of Event Rules, which define sets of actions to take based on event content.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#rulesets)\n\nScoped OAuth requires: `event_rules.write`\n',
      successStatus: 204,
      successDescription: 'The Event Rule was deleted successfully.',
    })
    .input(z.object({ id: z.string(), rule_id: z.string() })),
  getSchedules: oc
    .route({
      method: 'GET',
      path: '/schedules',
      tags: ['Schedules'],
      summary: 'List schedules',
      description:
        'List the on-call schedules.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.read`\n',
      successDescription: 'A paginated array of schedule objects.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        'include[]': z
          .enum(['schedule_layers', 'overrides_subschedule', 'final_schedule'])
          .exactOptional(),
        time_zone: z.string().exactOptional(),
        include_next_oncall_for_user: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ schedules: z.array(ScheduleSchema) }))),
  postSchedules: oc
    .route({
      method: 'POST',
      path: '/schedules',
      tags: ['Schedules'],
      summary: 'Create a schedule',
      description:
        'Create a new on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      successStatus: 201,
      successDescription: 'The schedule object created.',
    })
    .input(
      z.object({
        overflow: z.stringbool().default(false).exactOptional(),
        schedule: ScheduleSchema,
      }),
    )
    .output(z.object({ schedule: ScheduleSchema })),
  getSchedulesId: oc
    .route({
      method: 'GET',
      path: '/schedules/{id}',
      tags: ['Schedules'],
      summary: 'Get a schedule',
      description:
        'Show detailed information about a schedule, including entries for each layer.\nScoped OAuth requires: `schedules.read`\n',
      successDescription: 'The schedule object.',
    })
    .input(
      z.object({
        id: z.string(),
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        overflow: z.stringbool().default(false).exactOptional(),
        include_next_oncall_for_user: z.string().exactOptional(),
      }),
    )
    .output(z.object({ schedule: ScheduleSchema })),
  putSchedulesId: oc
    .route({
      method: 'PUT',
      path: '/schedules/{id}',
      tags: ['Schedules'],
      summary: 'Update a schedule',
      description:
        'Update an existing on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      successDescription: 'The updated schedule.',
    })
    .input(
      z.object({
        id: z.string(),
        overflow: z.stringbool().default(false).exactOptional(),
        schedule: ScheduleSchema,
      }),
    )
    .output(z.object({ schedule: ScheduleSchema })),
  deleteSchedulesId: oc
    .route({
      method: 'DELETE',
      path: '/schedules/{id}',
      tags: ['Schedules'],
      summary: 'Delete a schedule',
      description:
        'Delete an on-call schedule.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      successStatus: 204,
      successDescription: 'The schedule was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getSchedulesIdAuditRecords: oc
    .route({
      method: 'GET',
      path: '/schedules/{id}/audit/records',
      tags: ['Schedules'],
      summary: 'List audit records for a schedule',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      successDescription: 'Records matching the query criteria.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema),
  getSchedulesIdOverrides: oc
    .route({
      method: 'GET',
      path: '/schedules/{id}/overrides',
      tags: ['Schedules'],
      summary: 'List overrides',
      description:
        'List overrides for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.read`\n',
      successStatus: 201,
      successDescription: 'The collection of override objects returned by the query.',
    })
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        editable: z.stringbool().exactOptional(),
        overflow: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({ overrides: z.array(OverrideSchema) })),
  postSchedulesIdOverrides: oc
    .route({
      method: 'POST',
      path: '/schedules/{id}/overrides',
      tags: ['Schedules'],
      summary: 'Create one or more overrides',
      description:
        'Create one or more overrides, each for a specific user covering a specified time range. If you create an override on top of an existing override, the last created override will have priority.\n\nA Schedule determines the time periods that users are On-Call.\n\nNote: An older implementation of this endpoint only supported creating a single ocverride per request. That functionality is still supported, but deprecated and may be removed in the future.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      successStatus: 201,
      successDescription:
        'A list of overrides requested and a status code indicating whether they were created or rejected',
    })
    .input(z.object({ id: z.string(), overrides: z.array(OverrideSchema).exactOptional() }))
    .output(
      z
        .array(
          z.object({
            status: z
              .number()
              .meta({
                description:
                  'HTTP Status Code reflecting the result of creating this specific override, e.g. 201 for success, 400 for invalid parameters.',
              })
              .exactOptional(),
            errors: z
              .array(z.string())
              .meta({
                description:
                  'If present, an array of strings representing human-readable explanations for errors found.',
              })
              .exactOptional(),
            override: OverrideSchema,
          }),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
    ),
  deleteSchedulesIdOverridesOverrideId: oc
    .route({
      method: 'DELETE',
      path: '/schedules/{id}/overrides/{override_id}',
      tags: ['Schedules'],
      summary: 'Delete an override',
      description:
        'Remove an override.\n\nYou cannot remove a past override.\n\nIf the override start time is before the current time, but the end time is after the current time, the override will be truncated to the current time.\n\nIf the override is truncated, the status code will be 200 OK, as opposed to a 204 No Content for a successful delete.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      successDescription: 'The override was truncated.',
    })
    .input(z.object({ id: z.string(), override_id: z.string() })),
  getSchedulesIdUsers: oc
    .route({
      method: 'GET',
      path: '/schedules/{id}/users',
      tags: ['Schedules'],
      summary: 'List users on call.',
      description:
        'List all of the users on call in a given schedule for a given time range.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `users.read`\n',
      successDescription: 'The users on the given schedule.',
    })
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.object({ users: z.array(UserSchema).meta({ readOnly: true }) })),
  postSchedulesPreview: oc
    .route({
      method: 'POST',
      path: '/schedules/preview',
      tags: ['Schedules'],
      summary: 'Preview a schedule',
      description:
        'Preview what an on-call schedule would look like without saving it.\n\nA Schedule determines the time periods that users are On-Call.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#schedules)\n\nScoped OAuth requires: `schedules.write`\n',
      successDescription: 'What the schedule will look like if posted.',
    })
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        overflow: z.stringbool().default(false).exactOptional(),
        schedule: ScheduleSchema,
      }),
    )
    .output(z.object({ schedule: ScheduleSchema })),
  postServiceDependenciesAssociate: oc
    .route({
      method: 'POST',
      path: '/service_dependencies/associate',
      tags: ['Service Dependencies'],
      summary: 'Associate service dependencies',
      description:
        'Create new dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nA service can have a maximum of 2,000 dependencies with a depth limit of 100. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'An array of service relationships that were successfully associated.',
    })
    .input(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the dependent service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the supporting service.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of all service dependencies to be created.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the technical service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the technical service.',
                })
                .exactOptional(),
              id: z.string().exactOptional(),
              type: z.string().exactOptional(),
            }),
          )
          .meta({ description: "List of all the technical service's dependencies" })
          .exactOptional(),
      }),
    ),
  getServiceDependenciesBusinessServicesId: oc
    .route({
      method: 'GET',
      path: '/service_dependencies/business_services/{id}',
      tags: ['Service Dependencies'],
      summary: 'Get Business Service dependencies',
      description:
        'Get all immediate dependencies of any Business Service.\n\nBusiness Services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'An array of service relationships.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the Business Service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the Business Service.',
                })
                .exactOptional(),
              id: z.string().exactOptional(),
              type: z.string().exactOptional(),
            }),
          )
          .meta({ description: "List of all the Business Service's dependencies." })
          .exactOptional(),
      }),
    ),
  postServiceDependenciesDisassociate: oc
    .route({
      method: 'POST',
      path: '/service_dependencies/disassociate',
      tags: ['Service Dependencies'],
      summary: 'Disassociate service dependencies',
      description:
        'Disassociate dependencies between two services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'An array of service relationships that were successfully disassociated.',
    })
    .input(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the dependent service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the supporting service.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of all service dependencies to be deleted.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the technical service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the technical service.',
                })
                .exactOptional(),
              id: z.string().exactOptional(),
              type: z.string().exactOptional(),
            }),
          )
          .meta({ description: "List of all the technical service's dependencies" })
          .exactOptional(),
      }),
    ),
  getServiceDependenciesTechnicalServicesId: oc
    .route({
      method: 'GET',
      path: '/service_dependencies/technical_services/{id}',
      tags: ['Service Dependencies'],
      summary: 'Get technical service dependencies',
      description:
        'Get all immediate dependencies of any technical service.\nTechnical services are also known as `services`.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'An array of service relationships.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        relationships: z
          .array(
            z.object({
              supporting_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description: 'The reference to the service that supports the technical service.',
                })
                .exactOptional(),
              dependent_service: z
                .object({ id: z.string().exactOptional(), type: z.string().exactOptional() })
                .meta({
                  description:
                    'The reference to the service that is dependent on the technical service.',
                })
                .exactOptional(),
              id: z.string().exactOptional(),
              type: z.string().exactOptional(),
            }),
          )
          .meta({ description: "List of all the technical service's dependencies" })
          .exactOptional(),
      }),
    ),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services',
      tags: ['Services'],
      summary: 'List services',
      description:
        'List existing Services.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'A paginated array of services.',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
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
    .output(z.intersection(PaginationSchema, z.object({ services: z.array(ServiceSchema) }))),
  postServices: oc
    .route({
      method: 'POST',
      path: '/services',
      tags: ['Services'],
      summary: 'Create a service',
      description:
        'Create a new service.\n\nIf `status` is included in the request, it must have a value of `active` when creating a new service. If a different status is required, make a second request to update the service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nThere is a limit of 25,000 services per account. If the limit is reached, the API will respond with an error. There is also a limit of 100,000 open Incidents per Service. If the limit is reached and `auto_resolve_timeout` is disabled (set to 0 or null), the `auto_resolve_timeout` property will automatically be set to  84600 (1 day).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 201,
      successDescription: 'The service that was created',
    })
    .input(z.object({ service: ServiceSchema }))
    .output(z.object({ service: ServiceSchema })),
  getServicesId: oc
    .route({
      method: 'GET',
      path: '/services/{id}',
      tags: ['Services'],
      summary: 'Get a service',
      description:
        'Get details about an existing service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The service requested.',
    })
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
    .output(z.object({ service: ServiceSchema })),
  putServicesId: oc
    .route({
      method: 'PUT',
      path: '/services/{id}',
      tags: ['Services'],
      summary: 'Update a service',
      description:
        'Update an existing service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nThere is a limit of 100,000 open Incidents per Service. If the limit is reached and you disable `auto_resolve_timeout` (set to 0 or null), the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The service that was updated.',
    })
    .input(z.object({ id: z.string(), service: ServiceSchema }))
    .output(z.object({ service: ServiceSchema })),
  deleteServicesId: oc
    .route({
      method: 'DELETE',
      path: '/services/{id}',
      tags: ['Services'],
      summary: 'Delete a service',
      description:
        "Delete an existing service.\n\nOnce the service is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n",
      successStatus: 204,
      successDescription: 'The service was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getServicesIdAuditRecords: oc
    .route({
      method: 'GET',
      path: '/services/{id}/audit/records',
      tags: ['Services'],
      summary: 'List audit records for a service',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      successDescription: 'Records matching the query criteria.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema),
  getServicesIdChangeEvents: oc
    .route({
      method: 'GET',
      path: '/services/{id}/change_events',
      tags: ['Change Events'],
      summary: 'List Change Events for a service',
      description:
        'List all of the existing Change Events for a service.\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The array of Change Events returned by the query.',
    })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'integration_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ change_events: z.array(ChangeEventSchema).exactOptional() })),
  postServicesIdIntegrations: oc
    .route({
      method: 'POST',
      path: '/services/{id}/integrations',
      tags: ['Services'],
      summary: 'Create a new integration',
      description:
        'Create a new integration belonging to a Service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 201,
      successDescription: 'The integration that was created.',
    })
    .input(z.object({ id: z.string(), integration: IntegrationSchema }))
    .output(z.object({ integration: IntegrationSchema })),
  getServicesIdIntegrationsIntegrationId: oc
    .route({
      method: 'GET',
      path: '/services/{id}/integrations/{integration_id}',
      tags: ['Services'],
      summary: 'View an integration',
      description:
        'Get details about an integration belonging to a service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The integration that was requested.',
    })
    .input(
      z.object({
        id: z.string(),
        integration_id: z.string(),
        'include[]': z.enum(['services', 'vendors']).exactOptional(),
      }),
    )
    .output(z.object({ integration: IntegrationSchema })),
  putServicesIdIntegrationsIntegrationId: oc
    .route({
      method: 'PUT',
      path: '/services/{id}/integrations/{integration_id}',
      tags: ['Services'],
      summary: 'Update an existing integration',
      description:
        'Update an integration belonging to a Service.\n\nA service may represent an application, component, or team you wish to open incidents against.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#services)\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The integration that was updated.',
    })
    .input(z.object({ id: z.string(), integration_id: z.string(), integration: IntegrationSchema }))
    .output(z.object({ integration: IntegrationSchema })),
  getServicesIdRules: oc
    .route({
      method: 'GET',
      path: '/services/{id}/rules',
      tags: ['Services'],
      summary: "List Service's Event Rules",
      description:
        'List Event Rules on a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'A paginated array of Event Rule objects.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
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
    ),
  postServicesIdRules: oc
    .route({
      method: 'POST',
      path: '/services/{id}/rules',
      tags: ['Services'],
      summary: 'Create an Event Rule on a Service',
      description:
        'Create a new Event Rule on a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 201,
      successDescription: 'The Event Rule that was created.',
    })
    .input(z.object({ id: z.string(), rule: ServiceEventRuleSchema }))
    .output(z.object({ rule: ServiceEventRuleSchema.exactOptional() })),
  postServicesIdRulesConvert: oc
    .route({
      method: 'POST',
      path: '/services/{id}/rules/convert',
      tags: ['Services'],
      summary: "Convert a Service's Event Rules into Event Orchestration Rules",
      description:
        "Convert this Service's Event Rules into functionally equivalent Event Orchestration Rules.\n\nSending a request to this API endpoint has several effects:\n\n1. Automatically creates Event Orchestration Rules for this Service that will behave identically as this Service's currently configured Event Rules.\n2. Makes all existing Event Rules for this Service read-only. All future updates need to be made via the newly created Event Orchestration rules.\n\nSending a request to this API endpoint will **not** change how future events will be processed. If past events for this Service have been evaluated via Event Rules then new events sent to this Service will also continue to be evaluated via the (now read-only) Event Rules. To change this Service so that new events start being evaluated via the newly created Event Orchestration Rules use the [Update the Service Orchestration active status for a Service API](https://developer.pagerduty.com/api-reference/855659be83d9e-update-the-service-orchestration-active-status-for-a-service).\n\n> ### End-of-life\n> Event Rules will end-of-life soon. We highly recommend that you use this API to [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n",
      successDescription: 'The Event Orchestration Rules were successfully created',
    })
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
    ),
  getServicesIdRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/services/{id}/rules/{rule_id}',
      tags: ['Services'],
      summary: 'Get an Event Rule from a Service',
      description:
        'Get an Event Rule from a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The Event Rule object.',
    })
    .input(z.object({ id: z.string(), rule_id: z.string() }))
    .output(z.object({ rule: ServiceEventRuleSchema.exactOptional() })),
  putServicesIdRulesRuleId: oc
    .route({
      method: 'PUT',
      path: '/services/{id}/rules/{rule_id}',
      tags: ['Services'],
      summary: 'Update an Event Rule on a Service',
      description:
        'Update an Event Rule on a Service. Note that the endpoint supports partial updates, so any number of the writable fields can be provided.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The Event Rule that was updated.',
    })
    .input(
      z.object({
        id: z.string(),
        rule_id: z.string(),
        rule: ServiceEventRuleSchema.exactOptional(),
      }),
    )
    .output(z.object({ rule: ServiceEventRuleSchema.exactOptional() })),
  deleteServicesIdRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/services/{id}/rules/{rule_id}',
      tags: ['Services'],
      summary: 'Delete an Event Rule from a Service',
      description:
        'Delete an Event Rule from a Service.\n<!-- theme: warning -->\n> ### End-of-life\n> Rulesets and Event Rules will end-of-life soon. We highly recommend that you [migrate to Event Orchestration](https://support.pagerduty.com/docs/migrate-to-event-orchestration) as soon as possible so you can take advantage of the new functionality, such as improved UI, rule creation, APIs and Terraform support, advanced conditions, and rule nesting.\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 204,
      successDescription: 'The Event Rule was deleted successfully.',
    })
    .input(z.object({ id: z.string(), rule_id: z.string() })),
  getServicesCustomFields: oc
    .route({
      method: 'GET',
      path: '/services/custom_fields',
      tags: ['Service Custom Fields'],
      summary: 'List Fields',
      description:
        'List Custom Fields available for Services.\n\nScoped OAuth requires: `custom_fields.read`\n',
      successDescription: 'A list of fields.',
    })
    .input(z.object({ 'include[]': z.literal('field_options').exactOptional() }))
    .output(z.object({ fields: z.array(ServiceCustomFieldsFieldReadModelSchema).exactOptional() })),
  postServicesCustomFields: oc
    .route({
      method: 'POST',
      path: '/services/custom_fields',
      tags: ['Service Custom Fields'],
      summary: 'Create a Field',
      description:
        'Creates a new Custom Field for Services, along with the Field Options if provided.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successStatus: 201,
      successDescription: 'The field object created, along with the Field Options if provided.',
    })
    .input(z.object({ field: ServiceCustomFieldsFieldCreateModelSchema }))
    .output(z.object({ field: ServiceCustomFieldsFieldReadModelSchema })),
  getServicesCustomFieldsFieldId: oc
    .route({
      method: 'GET',
      path: '/services/custom_fields/{field_id}',
      tags: ['Service Custom Fields'],
      summary: 'Get a Field',
      description:
        'Show detailed information about a Custom Field for Services.\n\nScoped OAuth requires: `custom_fields.read`\n',
      successDescription: 'The field requested.',
    })
    .input(
      z.object({ field_id: z.string(), 'include[]': z.literal('field_options').exactOptional() }),
    )
    .output(z.object({ field: ServiceCustomFieldsFieldReadModelSchema.exactOptional() })),
  putServicesCustomFieldsFieldId: oc
    .route({
      method: 'PUT',
      path: '/services/custom_fields/{field_id}',
      tags: ['Service Custom Fields'],
      summary: 'Update a Field',
      description:
        'Update a Custom Field for Services.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successDescription: 'The field object updated.',
    })
    .input(z.object({ field_id: z.string(), field: ServiceCustomFieldsFieldUpdateModelSchema }))
    .output(z.object({ field: ServiceCustomFieldsFieldReadModelSchema.exactOptional() })),
  deleteServicesCustomFieldsFieldId: oc
    .route({
      method: 'DELETE',
      path: '/services/custom_fields/{field_id}',
      tags: ['Service Custom Fields'],
      summary: 'Delete a Field',
      description:
        'Delete a Custom Field from Services.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successStatus: 204,
      successDescription: 'The field was deleted successfully.',
    })
    .input(z.object({ field_id: z.string() })),
  getServicesCustomFieldsFieldIdFieldOptions: oc
    .route({
      method: 'GET',
      path: '/services/custom_fields/{field_id}/field_options',
      tags: ['Service Custom Fields'],
      summary: 'List Field Options',
      description:
        'List all options for a given field.\n\nScoped OAuth requires: `custom_fields.read`\n',
      successDescription: 'List of field options.',
    })
    .input(z.object({ field_id: z.string() }))
    .output(
      z.object({
        field_options: z.array(ServiceCustomFieldsFieldOptionReadModelSchema).exactOptional(),
      }),
    ),
  postServicesCustomFieldsFieldIdFieldOptions: oc
    .route({
      method: 'POST',
      path: '/services/custom_fields/{field_id}/field_options',
      tags: ['Service Custom Fields'],
      summary: 'Create a Field Option',
      description:
        'Create a new option for the given field.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successStatus: 201,
      successDescription: 'The field option created.',
    })
    .input(
      z.object({
        field_id: z.string(),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(
      z.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema.exactOptional() }),
    ),
  getServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: oc
    .route({
      method: 'GET',
      path: '/services/custom_fields/{field_id}/field_options/{field_option_id}',
      tags: ['Service Custom Fields'],
      summary: 'Get a Field Option',
      description:
        'Get a field option for a given field.\n\nScoped OAuth requires: `custom_fields.read`\n',
      successDescription: 'The requested field option.',
    })
    .input(z.object({ field_id: z.string(), field_option_id: z.string() }))
    .output(
      z.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema.exactOptional() }),
    ),
  putServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: oc
    .route({
      method: 'PUT',
      path: '/services/custom_fields/{field_id}/field_options/{field_option_id}',
      tags: ['Service Custom Fields'],
      summary: 'Update a Field Option',
      description:
        'Update a field option for a given field.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successDescription: 'The field option updated.',
    })
    .input(
      z.object({
        field_id: z.string(),
        field_option_id: z.string(),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(
      z.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema.exactOptional() }),
    ),
  deleteServicesCustomFieldsFieldIdFieldOptionsFieldOptionId: oc
    .route({
      method: 'DELETE',
      path: '/services/custom_fields/{field_id}/field_options/{field_option_id}',
      tags: ['Service Custom Fields'],
      summary: 'Delete a Field Option',
      description: 'Delete a field option.\n\nScoped OAuth requires: `custom_fields.write`\n',
      successStatus: 204,
      successDescription: 'The field option was deleted successfully.',
    })
    .input(z.object({ field_id: z.string(), field_option_id: z.string() })),
  getServicesIdCustomFieldsValues: oc
    .route({
      method: 'GET',
      path: '/services/{id}/custom_fields/values',
      tags: ['Services'],
      summary: 'Get Custom Field Values',
      description:
        'Get custom field values for a service.\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The list of custom field values.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        custom_fields: z.array(ServiceCustomFieldsFieldValueReadModelSchema).exactOptional(),
      }),
    ),
  putServicesIdCustomFieldsValues: oc
    .route({
      method: 'PUT',
      path: '/services/{id}/custom_fields/values',
      tags: ['Services'],
      summary: 'Update Custom Field Values',
      description:
        'Set custom field values for a service.\n\nScoped OAuth requires: `services.write`\n',
      successStatus: 201,
      successDescription: 'The custom field values were updated.',
    })
    .input(
      z.object({
        id: z.string(),
        custom_fields: z.array(ServiceCustomFieldsFieldValueUpdateModelSchema),
      }),
    )
    .output(z.object({ custom_fields: z.array(ServiceCustomFieldsFieldValueReadModelSchema) })),
  getServicesIdEnablements: oc
    .route({
      method: 'GET',
      path: '/services/{id}/enablements',
      tags: ['Services'],
      summary: 'Get Enablements for a Service',
      description:
        'List all feature enablement settings for a service. Currently, only the `aiops` enablement is supported.\n\nFor any account with the AIOps product addon, every service will have AIOps features enabled by default.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, a warning will be returned alongside the enablement data.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `services.read`\n',
      successDescription: 'The list of feature enablement settings for the service.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        enablements: z
          .array(FeatureEnablementSchema)
          .meta({ description: 'Array of feature enablement settings.' })
          .exactOptional(),
      }),
    ),
  putServicesIdEnablementsFeatureName: oc
    .route({
      method: 'PUT',
      path: '/services/{id}/enablements/{feature_name}',
      tags: ['Services'],
      summary: 'Update an Enablement for a Service',
      description:
        'Update the feature enablement setting for a specific product addon on a service. This setting controls enabling or disabling the set of features contained within the addon.\nCurrently, only `aiops` is supported as a valid feature enablement.\n\n**Warning conditions**:\n- If the account is not entitled to use AIOps features, the setting will be updated, but a warning will be returned.\n\nFor PDRP customers, this feature is branded **Signal Intelligence** in the PagerDuty product UI. The API field names and values (e.g. `aiops`) are unchanged.\n\nScoped OAuth requires: `services.write`\n',
      successDescription: 'The feature enablement setting was updated.',
    })
    .input(
      z.object({
        id: z.string(),
        feature_name: z.literal('aiops'),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(z.object({ enablement: FeatureEnablementSchema.exactOptional() })),
  getSessionConfigurations: oc
    .route({
      method: 'GET',
      path: '/session_configurations',
      tags: ['Session Configurations'],
      summary: "Get an account's session configurations",
      description:
        'Retrieves session configurations for a PagerDuty account. Returns an array containing\nthe requested configurations. If a specific type is requested, the array contains one item.\nIf no type is specified, the array contains all available configurations (mobile and web).\nIf no configurations exist, a 404 Not Found error will be returned.\n\nA Session Configuration needs to be created before it can be retrieved and used.\n\nScoped OAuth requires: `session_configurations.read`\n',
      successDescription: 'Session Configurations retrieved successfully',
    })
    .input(z.object({ type: z.enum(['mobile', 'web']).exactOptional() }))
    .output(
      z.object({
        session_configurations: z.array(
          z.object({
            type: z
              .enum(['mobile', 'web'])
              .meta({
                description: 'The session configuration type (mobile or web)',
                examples: ['web'],
              }),
            absolute_session_ttl: z
              .int()
              .min(600)
              .max(18144000)
              .meta({ description: 'Absolute session time to live in seconds', examples: [3600] }),
            idle_session_ttl: z
              .int()
              .min(60)
              .max(86400)
              .meta({ description: 'Idle session time to live in seconds', examples: [1800] }),
          }),
        ),
      }),
    ),
  putSessionConfigurations: oc
    .route({
      method: 'PUT',
      path: '/session_configurations',
      tags: ['Session Configurations'],
      summary: "Configure an account's session configurations",
      description:
        'Creates or updates session configurations for a PagerDuty Account. The configurations will take effect immediately for new sessions, while existing sessions for the specified `types` are immediately revoked.\n\nScoped OAuth requires: `session_configurations.write`\n',
      successDescription: 'Session Configurations updated successfully',
    })
    .input(
      z.object({
        type: z.enum(['mobile', 'web']),
        session_configuration: z.object({
          absolute_session_ttl: z
            .int()
            .min(600)
            .max(18144000)
            .meta({ description: 'Absolute session time to live in seconds', examples: [3600] }),
          idle_session_ttl: z
            .int()
            .min(60)
            .max(15552000)
            .meta({ description: 'Idle session time to live in seconds', examples: [600] }),
        }),
      }),
    )
    .output(
      z.object({
        session_configurations: z.array(
          z.object({
            type: z
              .enum(['mobile', 'web'])
              .meta({
                description: 'The session configuration type (mobile or web)',
                examples: ['web'],
              }),
            absolute_session_ttl: z
              .int()
              .min(600)
              .max(18144000)
              .meta({ description: 'Absolute session time to live in seconds', examples: [3600] }),
            idle_session_ttl: z
              .int()
              .min(60)
              .max(86400)
              .meta({ description: 'Idle session time to live in seconds', examples: [1800] }),
          }),
        ),
      }),
    ),
  deleteSessionConfigurations: oc
    .route({
      method: 'DELETE',
      path: '/session_configurations',
      tags: ['Session Configurations'],
      summary: "Delete an account's session configurations.",
      description:
        "Deletes the session configurations for a PagerDuty account that was previously set.\nThe type parameter is required and specifies which configurations to delete.\nA single type ('mobile' or 'web') or comma-separated list may be passed in.\n\nScoped OAuth requires: `session_configurations.write`\n",
      successStatus: 204,
      successDescription: 'Session Configurations deleted successfully',
    })
    .input(z.object({ type: z.enum(['mobile', 'web']) })),
  getStandards: oc
    .route({
      method: 'GET',
      path: '/standards',
      tags: ['Standards'],
      summary: 'List Standards',
      description: 'Get all standards of an account.\n\nScoped OAuth requires: `standards.read`\n',
    })
    .input(
      z.object({
        active: z.stringbool().exactOptional(),
        resource_type: z.literal('technical_service').exactOptional(),
      }),
    )
    .output(z.object({ standards: z.array(StandardSchema).exactOptional() })),
  putStandardsId: oc
    .route({
      method: 'PUT',
      path: '/standards/{id}',
      tags: ['Standards'],
      summary: 'Update a standard',
      description: 'Updates a standard\n\nScoped OAuth requires: `standards.write`\n',
    })
    .input(z.object({ id: z.string() }))
    .output(StandardSchema),
  getStandardsScoresResourceType: oc
    .route({
      method: 'GET',
      path: '/standards/scores/{resource_type}',
      tags: ['Standards'],
      summary: "List resources' standards scores",
      description:
        'List standards applied to a set of resources\n\nScoped OAuth requires: `standards.read`\n',
    })
    .input(
      z.object({
        resource_type: z.literal('technical_services'),
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    )
    .output(z.object({ resources: z.array(StandardAppliedSchema).exactOptional() })),
  getStandardsScoresResourceTypeId: oc
    .route({
      method: 'GET',
      path: '/standards/scores/{resource_type}/{id}',
      tags: ['Standards'],
      summary: "List a resource's standards scores",
      description:
        'List standards applied to a specific resource\n\nScoped OAuth requires: `standards.read`\n',
    })
    .input(z.object({ id: z.string(), resource_type: z.literal('technical_services') }))
    .output(StandardAppliedSchema),
  getStatusDashboards: oc
    .route({
      method: 'GET',
      path: '/status_dashboards',
      tags: ['Status Dashboards'],
      summary: 'List Status Dashboards',
      description:
        "Get all your account's custom Status Dashboard views.\n\nScoped OAuth requires: `status_dashboards.read`\n",
    })
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({ status_dashboards: z.array(StatusDashboardSchema).exactOptional() }),
      ),
    ),
  getStatusDashboardsId: oc
    .route({
      method: 'GET',
      path: '/status_dashboards/{id}',
      tags: ['Status Dashboards'],
      summary: 'Get a single Status Dashboard by `id`',
      description:
        'Get a Status Dashboard by its PagerDuty `id`.\n\nScoped OAuth requires: `status_dashboards.read`\n',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ status_dashboard: StatusDashboardSchema.exactOptional() })),
  getStatusDashboardsIdServiceImpacts: oc
    .route({
      method: 'GET',
      path: '/status_dashboards/{id}/service_impacts',
      tags: ['Status Dashboards'],
      summary: 'Get impacted Business Services for a Status Dashboard by `id`.',
      description:
        'Get impacted Business Services for a Status Dashboard by `id`\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the specified Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get Impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sorted response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\nScoped OAuth requires: `status_dashboards.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          LiveListResponseSchema,
          z.object({ services: z.array(ImpactSchema).exactOptional() }),
        ),
        z.object({
          additional_fields: z
            .object({ total_impacted_count: z.int().exactOptional() })
            .exactOptional(),
        }),
      ),
    ),
  getStatusDashboardsUrlSlugsUrlSlug: oc
    .route({
      method: 'GET',
      path: '/status_dashboards/url_slugs/{url_slug}',
      tags: ['Status Dashboards'],
      summary: 'Get a single Status Dashboard by `url_slug`',
      description:
        'Get a Status Dashboard by its PagerDuty `url_slug`.  A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\nScoped OAuth requires: `status_dashboards.read`\n',
    })
    .input(z.object({ url_slug: z.string() }))
    .output(z.object({ status_dashboard: StatusDashboardSchema.exactOptional() })),
  getStatusDashboardsUrlSlugsUrlSlugServiceImpacts: oc
    .route({
      method: 'GET',
      path: '/status_dashboards/url_slugs/{url_slug}/service_impacts',
      tags: ['Status Dashboards'],
      summary: 'Get impacted Business Services for a  Status Dashboard by `url_slug`',
      description:
        'Get Business Service Impacts for the Business Services on a Status Dashboard by its `url_slug`. A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sored response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\nScoped OAuth requires: `status_dashboards.read`\n',
    })
    .input(
      z.object({
        url_slug: z.string(),
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          LiveListResponseSchema,
          z.object({ services: z.array(ImpactSchema).exactOptional() }),
        ),
        z.object({
          additional_fields: z
            .object({ total_impacted_count: z.int().exactOptional() })
            .exactOptional(),
        }),
      ),
    ),
  getStatusPages: oc
    .route({
      method: 'GET',
      path: '/status_pages',
      tags: ['Status Pages'],
      summary: 'List Status Pages',
      description: 'List Status Pages.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(
      z.object({
        status_page_type: z.enum(['public', 'private', 'audience_specific']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ status_pages: z.array(StatusPageSchema).exactOptional() }),
      ),
    ),
  getStatusPagesIdImpacts: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/impacts',
      tags: ['Status Pages'],
      summary: 'List Status Page Impacts',
      description:
        'List Impacts for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ impacts: z.array(StatusPageImpactSchema).exactOptional() }),
      ),
    ),
  getStatusPagesIdImpactsImpactId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/impacts/{impact_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Impact',
      description:
        'Get an Impact for a Status Page by Status Page ID and Impact ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(z.object({ id: z.string(), impact_id: z.string() }))
    .output(z.object({ impact: StatusPageImpactSchema.exactOptional() })),
  getStatusPagesIdServices: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/services',
      tags: ['Status Pages'],
      summary: 'List Status Page Services',
      description:
        'List Services for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ services: z.array(StatusPageServiceSchema).exactOptional() }),
      ),
    ),
  getStatusPagesIdServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/services/{service_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Service',
      description:
        'Get a Service for a Status Page by Status Page ID and Service ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(z.object({ id: z.string(), service_id: z.string() }))
    .output(z.object({ service: StatusPageServiceSchema.exactOptional() })),
  getStatusPagesIdSeverities: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/severities',
      tags: ['Status Pages'],
      summary: 'List Status Page Severities',
      description:
        'List Severities for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ severities: z.array(StatusPageSeveritySchema).exactOptional() }),
      ),
    ),
  getStatusPagesIdSeveritiesSeverityId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/severities/{severity_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Severity',
      description:
        'Get a Severity for a Status Page by Status Page ID and Severity ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(z.object({ id: z.string(), severity_id: z.string() }))
    .output(z.object({ severity: StatusPageSeveritySchema.exactOptional() })),
  getStatusPagesIdStatuses: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/statuses',
      tags: ['Status Pages'],
      summary: 'List Status Page Statuses',
      description:
        'List Statuses for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ statuses: z.array(StatusPageStatusSchema).exactOptional() }),
      ),
    ),
  getStatusPagesIdStatusesStatusId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/statuses/{status_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Status',
      description:
        'Get a Status for a Status Page by Status Page ID and Status ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(z.object({ id: z.string(), status_id: z.string() }))
    .output(z.object({ status: StatusPageStatusSchema.exactOptional() })),
  getStatusPagesIdPosts: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/posts',
      tags: ['Status Pages'],
      summary: 'List Status Page Posts',
      description:
        'List Posts for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        reviewed_status: z.enum(['approved', 'not_reviewed']).exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ posts: z.array(StatusPagePostSchema).exactOptional() }),
      ),
    ),
  postStatusPagesIdPosts: oc
    .route({
      method: 'POST',
      path: '/status_pages/{id}/posts',
      tags: ['Status Pages'],
      summary: 'Create a Status Page Post',
      description:
        'Create a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      successStatus: 201,
    })
    .input(z.object({ id: z.string(), post: StatusPagePostPostRequestSchema }))
    .output(z.object({ post: StatusPagePostSchema.exactOptional() })),
  getStatusPagesIdPostsPostId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/posts/{post_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Post',
      description:
        'Get a Post for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('status_page_post_update')),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ post: StatusPagePostSchema.exactOptional() })),
  putStatusPagesIdPostsPostId: oc
    .route({
      method: 'PUT',
      path: '/status_pages/{id}/posts/{post_id}',
      tags: ['Status Pages'],
      summary: 'Update a Status Page Post',
      description:
        'Update a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    })
    .input(z.object({ id: z.string(), post_id: z.string(), post: StatusPagePostPutRequestSchema }))
    .output(z.object({ post: StatusPagePostSchema.exactOptional() })),
  deleteStatusPagesIdPostsPostId: oc
    .route({
      method: 'DELETE',
      path: '/status_pages/{id}/posts/{post_id}',
      tags: ['Status Pages'],
      summary: 'Delete a Status Page Post',
      description:
        'Delete a Post for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      successStatus: 204,
    })
    .input(z.object({ id: z.string(), post_id: z.string() })),
  getStatusPagesIdPostsPostIdPostUpdates: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/posts/{post_id}/post_updates',
      tags: ['Status Pages'],
      summary: 'List Status Page Post Updates',
      description:
        'List Post Updates for a Status Page by Status Page ID and Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        reviewed_status: z.enum(['approved', 'not_reviewed']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ post_updates: z.array(StatusPagePostUpdateSchema).exactOptional() }),
      ),
    ),
  postStatusPagesIdPostsPostIdPostUpdates: oc
    .route({
      method: 'POST',
      path: '/status_pages/{id}/posts/{post_id}/post_updates',
      tags: ['Status Pages'],
      summary: 'Create a Status Page Post Update',
      description:
        'Create a Post Update for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(z.object({ post_update: StatusPagePostUpdateSchema.exactOptional() })),
  getStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/posts/{post_id}/post_updates/{post_update_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Post Update',
      description:
        'Get a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(z.object({ id: z.string(), post_id: z.string(), post_update_id: z.string() }))
    .output(z.object({ post_update: StatusPagePostUpdateSchema.exactOptional() })),
  putStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: oc
    .route({
      method: 'PUT',
      path: '/status_pages/{id}/posts/{post_id}/post_updates/{post_update_id}',
      tags: ['Status Pages'],
      summary: 'Update a Status Page Post Update',
      description:
        'Update a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        post_update_id: z.string(),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(z.object({ post_update: StatusPagePostUpdateSchema.exactOptional() })),
  deleteStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: oc
    .route({
      method: 'DELETE',
      path: '/status_pages/{id}/posts/{post_id}/post_updates/{post_update_id}',
      tags: ['Status Pages'],
      summary: 'Delete a Status Page Post Update',
      description:
        'Delete a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      successStatus: 204,
    })
    .input(z.object({ id: z.string(), post_id: z.string(), post_update_id: z.string() })),
  getStatusPagesIdPostsPostIdPostmortem: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/posts/{post_id}/postmortem',
      tags: ['Status Pages'],
      summary: 'Get a Post Postmortem',
      description:
        'Get a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(z.object({ id: z.string(), post_id: z.string() }))
    .output(z.object({ postmortem: StatusPagePostmortemSchema.exactOptional() })),
  putStatusPagesIdPostsPostIdPostmortem: oc
    .route({
      method: 'PUT',
      path: '/status_pages/{id}/posts/{post_id}/postmortem',
      tags: ['Status Pages'],
      summary: 'Create or Update a Post Postmortem',
      description:
        'Create or Update a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        post_id: z.string(),
        postmortem: StatusPagePostmortemRequestSchema,
      }),
    )
    .output(z.object({ postmortem: StatusPagePostmortemSchema.exactOptional() })),
  deleteStatusPagesIdPostsPostIdPostmortem: oc
    .route({
      method: 'DELETE',
      path: '/status_pages/{id}/posts/{post_id}/postmortem',
      tags: ['Status Pages'],
      summary: 'Delete a Post Postmortem',
      description:
        'Delete a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      successStatus: 204,
    })
    .input(z.object({ id: z.string(), post_id: z.string() })),
  getStatusPagesIdSubscriptions: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/subscriptions',
      tags: ['Status Pages'],
      summary: 'List Status Page Subscriptions',
      description:
        'List Subscriptions for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(
      z.object({
        id: z.string(),
        status: z.enum(['active', 'pending', 'suspended']).exactOptional(),
        channel: z.enum(['webhook', 'email', 'slack']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({ subscriptions: z.array(StatusPageSubscriptionSchema).exactOptional() }),
      ),
    ),
  postStatusPagesIdSubscriptions: oc
    .route({
      method: 'POST',
      path: '/status_pages/{id}/subscriptions',
      tags: ['Status Pages'],
      summary: 'Create a Status Page Subscription',
      description:
        'Create a Subscription for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.string(),
        subscription: z
          .object({
            channel: z
              .enum(['webhook', 'email'])
              .meta({ description: 'The channel of the Subscription.' }),
            contact: z
              .string()
              .meta({ description: "The subscriber's contact - email address or webhook URL." }),
            status_page: z
              .object({
                id: z.string().meta({ description: 'The id of the status page.' }),
                type: z
                  .string()
                  .meta({ description: 'A string that determines the schema of the object.' }),
              })
              .meta({ description: 'Status Page' }),
            subscribable_object: z
              .object({
                id: z
                  .string()
                  .meta({
                    description: 'The ID of the subscribed entity for a given subscription.',
                  })
                  .exactOptional(),
                type: z
                  .enum(['status_page', 'status_page_service', 'status_page_post'])
                  .meta({
                    description: 'The type of the subscribed entity for a given subscription.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The subscribed entity for a given subscription.' }),
            type: z
              .string()
              .meta({ description: 'A string that determines the schema of the object.' }),
          })
          .meta({ description: 'Request schema for creating a StatusPageSubscription.' }),
      }),
    )
    .output(z.object({ subscription: StatusPageSubscriptionSchema.exactOptional() })),
  getStatusPagesIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/subscriptions/{subscription_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Subscription',
      description:
        'Get a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(z.object({ id: z.string(), subscription_id: z.string() }))
    .output(z.object({ subscription: StatusPageSubscriptionSchema.exactOptional() })),
  deleteStatusPagesIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/status_pages/{id}/subscriptions/{subscription_id}',
      tags: ['Status Pages'],
      summary: 'Delete a Status Page Subscription',
      description:
        'Delete a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.write`\n',
      successStatus: 204,
    })
    .input(z.object({ id: z.string(), subscription_id: z.string() })),
  getSreAgentMemories: oc
    .route({
      method: 'GET',
      path: '/sre_agent/memories',
      tags: ['SRE Agent'],
      summary: 'List SRE Agent memories',
      description:
        'Search SRE Agent memories for the account.\n\nMemories are knowledge learned by the SRE Agent, including service runbooks, service profiles,\nincident playbooks, and incident summaries. Filter by service ID, incident ID, or memory type to retrieve\nrelevant memories.\n\nScoped OAuth requires: `incident.read`\n',
      successDescription: 'An array of SRE Agent memories.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        service_id: z.string().exactOptional(),
        incident_id: z.string().exactOptional(),
        type: z.enum(['runbook', 'service_profile', 'incident_playbook']).exactOptional(),
      }),
    )
    .output(z.object({ memories: z.array(SREMemorySchema) })),
  putSreAgentMemoriesId: oc
    .route({
      method: 'PUT',
      path: '/sre_agent/memories/{id}',
      tags: ['SRE Agent'],
      summary: 'Update an SRE Agent memory',
      description:
        'Update an existing SRE Agent memory. Changes to the runbook may not update in a currently ongoing conversation, but will be available to new conversations. To modify the runbook for an in progress conversation update the runbook via the agent instead.\n\nScoped OAuth requires: `sre_agent.write`\n',
      successDescription: 'The SRE Agent memory that was updated.',
    })
    .input(
      z.object({
        id: z.string(),
        memory: z.object({
          content: z.string().meta({ description: 'The content of the SRE memory.' }),
        }),
      }),
    )
    .output(z.object({ memory: SREMemorySchema })),
  deleteSreAgentMemoriesId: oc
    .route({
      method: 'DELETE',
      path: '/sre_agent/memories/{id}',
      tags: ['SRE Agent'],
      summary: 'Delete an SRE Agent memory',
      description:
        'Permanently delete an SRE Agent memory. Deleting a runbook may not delete it immediately from a currently running conversation, but will remove it from all future conversations. To modify an in progress conversation ask the agent to delete the runbook instead.\n\nScoped OAuth requires: `sre_agent.write`\n',
      successStatus: 204,
      successDescription: 'The SRE Agent memory was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'List tags',
      description:
        "List all of your account's tags.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n",
      successDescription: 'An array of tags names.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ tags: z.array(TagSchema) }))),
  postTags: oc
    .route({
      method: 'POST',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Create a tag',
      description:
        'Create a Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
      successStatus: 201,
      successDescription: 'The tag that was created.',
    })
    .input(z.object({ tag: TagSchema }))
    .output(z.object({ tag: TagSchema })),
  getTagsId: oc
    .route({
      method: 'GET',
      path: '/tags/{id}',
      tags: ['Tags'],
      summary: 'Get a tag',
      description:
        'Get details about an existing Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
      successDescription: 'The tag requested.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ tag: TagSchema })),
  deleteTagsId: oc
    .route({
      method: 'DELETE',
      path: '/tags/{id}',
      tags: ['Tags'],
      summary: 'Delete a tag',
      description:
        'Remove an existing Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.write`\n',
      successStatus: 204,
      successDescription: 'The tag was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getTagsIdEntityType: oc
    .route({
      method: 'GET',
      path: '/tags/{id}/{entity_type}',
      tags: ['Tags'],
      summary: 'Get connected entities',
      description:
        'Get related Users, Teams or Escalation Policies for the Tag.\n\nA Tag is applied to Escalation Policies, Teams or Users and can be used to filter them.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#tags)\n\nScoped OAuth requires: `tags.read`\n',
      successDescription: 'An array of connected entities.',
    })
    .input(
      z.object({
        id: z.string(),
        entity_type: z.enum(['users', 'teams', 'escalation_policies']),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          users: z.array(EntityReferenceSchema).exactOptional(),
          teams: z.array(EntityReferenceSchema).exactOptional(),
          escalation_policies: z.array(EntityReferenceSchema).exactOptional(),
        }),
      ),
    ),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['Teams'],
      summary: 'List teams',
      description:
        'List teams of your PagerDuty account, optionally filtered by a search query.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
      successDescription: 'A paginated array of teams.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ teams: z.array(TeamSchema) }))),
  postTeams: oc
    .route({
      method: 'POST',
      path: '/teams',
      tags: ['Teams'],
      summary: 'Create a team',
      description:
        'Create a new Team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      successStatus: 201,
      successDescription: 'The team that was created.',
    })
    .input(z.object({ team: TeamSchema }))
    .output(z.object({ team: TeamSchema })),
  getTeamsId: oc
    .route({
      method: 'GET',
      path: '/teams/{id}',
      tags: ['Teams'],
      summary: 'Get a team',
      description:
        'Get details about an existing team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
      successDescription: 'The team requested.',
    })
    .input(z.object({ id: z.string(), 'include[]': z.literal('privileges').exactOptional() }))
    .output(z.object({ team: TeamSchema })),
  putTeamsId: oc
    .route({
      method: 'PUT',
      path: '/teams/{id}',
      tags: ['Teams'],
      summary: 'Update a team',
      description:
        'Update an existing team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      successDescription: 'The team that was updated.',
    })
    .input(z.object({ id: z.string(), team: TeamSchema }))
    .output(z.object({ team: TeamSchema })),
  deleteTeamsId: oc
    .route({
      method: 'DELETE',
      path: '/teams/{id}',
      tags: ['Teams'],
      summary: 'Delete a team',
      description:
        'Remove an existing team.\n\nSucceeds only if the team has no associated Escalation Policies, Services, Schedules and Subteams.\n\nAll associated unresovled incidents will be reassigned to another team (if specified) or will loose team association, thus becoming account-level (with visibility implications).\n\nNote that the incidents reassignment process is asynchronous and has no guarantee to complete before the API call return.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      successStatus: 204,
      successDescription: 'The team was deleted successfully.',
    })
    .input(z.object({ id: z.string(), reassignment_team: z.string().exactOptional() })),
  getTeamsIdAuditRecords: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/audit/records',
      tags: ['Teams'],
      summary: 'List audit records for a team',
      description:
        'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      successDescription: 'Records matching the query criteria.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema),
  putTeamsIdEscalationPoliciesEscalationPolicyId: oc
    .route({
      method: 'PUT',
      path: '/teams/{id}/escalation_policies/{escalation_policy_id}',
      tags: ['Teams'],
      summary: 'Add an escalation policy to a team',
      description:
        'Add an escalation policy to a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      successStatus: 204,
      successDescription: 'The escalation policy was added to the team.',
    })
    .input(z.object({ id: z.string(), escalation_policy_id: z.string() })),
  deleteTeamsIdEscalationPoliciesEscalationPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/teams/{id}/escalation_policies/{escalation_policy_id}',
      tags: ['Teams'],
      summary: 'Remove an escalation policy from a team',
      description:
        'Remove an escalation policy from a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      successStatus: 204,
      successDescription: 'The escalation policy was removed from the team.',
    })
    .input(z.object({ id: z.string(), escalation_policy_id: z.string() })),
  getTeamsIdMembers: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/members',
      tags: ['Teams'],
      summary: 'List members of a team',
      description:
        'Get information about members on a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
      successDescription: 'A paginated array of users within the requested team.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'include[]': z.literal('users').exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          members: z
            .array(
              z.object({
                user: UserReferenceSchema.exactOptional(),
                role: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    ),
  getTeamsIdNotificationSubscriptions: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/notification_subscriptions',
      tags: ['Teams'],
      summary: 'List Team Notification Subscriptions',
      description:
        'Retrieve a list of Notification Subscriptions the given Team has.\n\n<!-- theme: warning -->\n> Teams must be added through `POST /teams/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          subscriptions: z.array(
            z.object({
              subscription: NotificationSubscriptionSchema.exactOptional(),
              subscribable_name: z
                .string()
                .nullable()
                .meta({ description: 'The name of the subscribable' })
                .exactOptional(),
            }),
          ),
        }),
      ),
    ),
  postTeamsIdNotificationSubscriptions: oc
    .route({
      method: 'POST',
      path: '/teams/{id}/notification_subscriptions',
      tags: ['Teams'],
      summary: 'Create Team Notification Subscriptions',
      description:
        'Create new Notification Subscriptions for the given Team.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        subscribables: z
          .array(NotificationSubscribableSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional(),
      }),
    ),
  postTeamsIdNotificationSubscriptionsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/teams/{id}/notification_subscriptions/unsubscribe',
      tags: ['Teams'],
      description:
        'Unsubscribe the given Team from Notifications on the matching Subscribable entities.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        subscribables: z
          .array(NotificationSubscribableSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        deleted_count: z.number(),
        unauthorized_count: z.number(),
        non_existent_count: z.number(),
      }),
    ),
  putTeamsIdUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/teams/{id}/users/{user_id}',
      tags: ['Teams'],
      summary: 'Add a user to a team',
      description:
        'Add a user to a team. Attempting to add a user with the `read_only_user` role will return a 400 error.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      successStatus: 204,
      successDescription: 'The user was added to the team.',
    })
    .input(
      z.object({
        id: z.string(),
        user_id: z.string(),
        role: z
          .enum(['observer', 'responder', 'manager'])
          .meta({ description: 'The role of the user on the team.' })
          .exactOptional(),
      }),
    ),
  deleteTeamsIdUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/teams/{id}/users/{user_id}',
      tags: ['Teams'],
      summary: 'Remove a user from a team',
      description:
        'Remove a user from a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
      successStatus: 204,
      successDescription: 'The user was removed to the team.',
    })
    .input(z.object({ id: z.string(), user_id: z.string() })),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      summary: 'List templates',
      description:
        'Get a list of all the template on an account\n\nScoped OAuth requires: `templates.read`\n',
      successDescription: 'A paginated array of templates.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        template_type: z.string().default('status_update').exactOptional(),
        sort_by: z
          .enum([
            'name',
            'name:asc',
            'name:desc',
            'created_at',
            'created_at:asc',
            'created_at:desc',
          ])
          .default('created_at:asc')
          .exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ templates: z.array(TemplateSchema) }))),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['Templates'],
      summary: 'Create a template',
      description: 'Create a new template\n\nScoped OAuth requires: `templates.write`\n',
      successStatus: 201,
      successDescription: 'Template successfully created',
    })
    .input(z.object({ template: EditableTemplateSchema }))
    .output(z.object({ template: TemplateSchema })),
  getTemplatesId: oc
    .route({
      method: 'GET',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Get a template',
      description:
        'Get a single template on the account\n\nScoped OAuth requires: `templates.read`\n',
      successDescription: 'Successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ template: TemplateSchema })),
  putTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Update a template',
      description: 'Update an existing template\n\nScoped OAuth requires: `templates.write`\n',
      successDescription: 'Successful operation',
    })
    .input(z.object({ id: z.string(), template: EditableTemplateSchema }))
    .output(z.object({ template: TemplateSchema })),
  deleteTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Delete a template',
      description:
        'Delete a specific of templates on the account\n\nScoped OAuth requires: `templates.write`\n',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ id: z.string() })),
  postTemplatesIdRender: oc
    .route({
      method: 'POST',
      path: '/templates/{id}/render',
      tags: ['Templates'],
      summary: 'Render a template',
      description:
        'Render a template. This endpoint has a variable request body depending on the template type. For the `status_update` template type, the caller will provide the incident id, and a status update message.\n\nScoped OAuth requires: `templates.read`\n',
      successDescription: 'Successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(RenderedTemplateSchema),
  getTemplatesFields: oc
    .route({
      method: 'GET',
      path: '/templates/fields',
      tags: ['Templates'],
      summary: 'List template fields',
      description:
        'Get a list of fields that can be used on the account templates.\n\nScoped OAuth requires: `templates.read`\n',
      successDescription: 'An array of template fields.',
    })
    .output(
      z.object({
        fields: z.array(
          z.object({
            data_type: z
              .enum(['boolean', 'integer', 'float', 'string', 'datetime', 'url'])
              .meta({ description: 'The kind of data the template field is allowed to contain.' })
              .exactOptional(),
            default_value: z
              .string()
              .nullable()
              .meta({ description: 'The default value of the template field.' })
              .exactOptional(),
            description: z
              .string()
              .nullable()
              .meta({ description: 'A short description of the template field.' })
              .exactOptional(),
            domain_name: z
              .object({ order: z.int().exactOptional(), summary: z.string().exactOptional() })
              .exactOptional(),
            example: z
              .string()
              .nullable()
              .meta({ description: 'An example value for the template field.' })
              .exactOptional(),
            keyword: z.string().nullable().exactOptional(),
            summary: z
              .string()
              .meta({ description: 'A short summary of the template field.' })
              .exactOptional(),
            type: z
              .enum(['standard_field', 'custom_field'])
              .meta({ description: 'The type of template field.' })
              .exactOptional(),
          }),
        ),
      }),
    ),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'List users',
      description:
        'List users of your PagerDuty account, optionally filtered by a search query.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      successDescription: 'A paginated array of users.',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'include[]': z
          .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains'])
          .exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ users: z.array(UserSchema) }))),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Create a user',
      description:
        'Create a new user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      successStatus: 201,
      successDescription: 'The user that was created.',
    })
    .input(
      z.object({
        user: z.intersection(
          UserSchema,
          z.object({
            license: z
              .intersection(
                z.any().meta({ description: 'The License assigned to the User' }),
                LicenseReferenceSchema,
              )
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(z.object({ user: UserSchema })),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Get a user',
      description:
        'Get details about an existing user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      successDescription: 'The user requested.',
    })
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls'])
          .exactOptional(),
      }),
    )
    .output(z.object({ user: UserSchema })),
  putUsersId: oc
    .route({
      method: 'PUT',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'Update an existing user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      successDescription: 'The user that was updated.',
    })
    .input(
      z.object({
        id: z.string(),
        user: z.intersection(
          UserSchema,
          z.object({
            license: z
              .intersection(
                z.any().meta({ description: 'The License assigned to the User' }),
                LicenseReferenceSchema,
              )
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(z.object({ user: UserSchema })),
  deleteUsersId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Remove an existing user.\n\nReturns 400 if the user has assigned incidents unless your [pricing plan](https://www.pagerduty.com/pricing) has the `offboarding` feature and the account is [configured](https://support.pagerduty.com/docs/offboarding#section-additional-configurations) appropriately.\n\nNote that the incidents reassignment process is asynchronous and has no guarantee to complete before the api call return.\n\n[*Learn more about `offboarding` feature*](https://support.pagerduty.com/docs/offboarding).\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      successStatus: 204,
      successDescription: 'The user was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getUsersIdAuditRecords: oc
    .route({
      method: 'GET',
      path: '/users/{id}/audit/records',
      tags: ['Users'],
      summary: 'List audit records for a user',
      description:
        'The response will include audit records with changes that are made to the identified user not changes made by the identified user.\n\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      successDescription: 'Records matching the query criteria.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema),
  getUsersIdContactMethods: oc
    .route({
      method: 'GET',
      path: '/users/{id}/contact_methods',
      tags: ['Users'],
      summary: "List a user's contact methods",
      description:
        'List contact methods of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n',
      successDescription: 'A list of contact methods.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        contact_methods: z
          .array(
            z.xor([
              PhoneContactMethodSchema,
              PushContactMethodSchema,
              EmailContactMethodSchema,
              WhatsAppContactMethodSchema,
            ]),
          )
          .exactOptional(),
      }),
    ),
  postUsersIdContactMethods: oc
    .route({
      method: 'POST',
      path: '/users/{id}/contact_methods',
      tags: ['Users'],
      summary: 'Create a user contact method',
      description:
        'Create a new contact method for the User.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n',
      successStatus: 201,
      successDescription: 'The contact method that was created.',
    })
    .input(
      z.object({
        id: z.string(),
        contact_method: z.xor([
          PhoneContactMethodSchema,
          PushContactMethodSchema,
          EmailContactMethodSchema,
          WhatsAppContactMethodSchema,
        ]),
      }),
    )
    .output(
      z.object({
        contact_method: z
          .xor([PhoneContactMethodSchema, PushContactMethodSchema, EmailContactMethodSchema])
          .exactOptional(),
      }),
    ),
  getUsersIdContactMethodsContactMethodId: oc
    .route({
      method: 'GET',
      path: '/users/{id}/contact_methods/{contact_method_id}',
      tags: ['Users'],
      summary: "Get a user's contact method",
      description:
        "Get details about a User's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n",
      successDescription: "The user's contact method requested.",
    })
    .input(z.object({ id: z.string(), contact_method_id: z.string() }))
    .output(
      z.object({
        contact_method: z
          .xor([PhoneContactMethodSchema, PushContactMethodSchema, EmailContactMethodSchema])
          .exactOptional(),
      }),
    ),
  putUsersIdContactMethodsContactMethodId: oc
    .route({
      method: 'PUT',
      path: '/users/{id}/contact_methods/{contact_method_id}',
      tags: ['Users'],
      summary: "Update a user's contact method",
      description:
        "Update a User's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      successDescription: "The user's contact method that was updated.",
    })
    .input(
      z.object({
        id: z.string(),
        contact_method_id: z.string(),
        contact_method: z.xor([
          PhoneContactMethodSchema,
          PushContactMethodSchema,
          EmailContactMethodSchema,
          WhatsAppContactMethodSchema,
        ]),
      }),
    )
    .output(
      z.object({
        contact_method: z
          .xor([PhoneContactMethodSchema, PushContactMethodSchema, EmailContactMethodSchema])
          .exactOptional(),
      }),
    ),
  deleteUsersIdContactMethodsContactMethodId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/contact_methods/{contact_method_id}',
      tags: ['Users'],
      summary: "Delete a user's contact method",
      description:
        "Remove a user's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      successStatus: 204,
      successDescription: 'The contact method was deleted successfully.',
    })
    .input(z.object({ id: z.string(), contact_method_id: z.string() })),
  getUsersIdOauthDelegations: oc
    .route({
      method: 'GET',
      path: '/users/{id}/oauth_delegations',
      tags: ['Users'],
      summary: "List a user's delegations",
      description:
        'Get a list of OAuth delegations for a specific user.\n\nThis endpoint replaces the deprecated `/users/{id}/sessions` endpoint.\n\n**Required OAuth Scope:** For Scoped OAuth requests, this operation requires the `oauth_delegations.read` scope.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
      successDescription: 'Delegations retrieved sucessfully',
    })
    .input(
      z.object({
        id: z.string(),
        delegation_type: z.enum(['mobile', 'web', 'integration']).exactOptional(),
        status: z.enum(['issued', 'revoked']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(UserOAuthDelegationsSchema),
  getUsersIdOauthDelegationsDelegationId: oc
    .route({
      method: 'GET',
      path: '/users/{id}/oauth_delegations/{delegation_id}',
      tags: ['Users'],
      summary: "Get a user's delegation",
      description:
        'Get details about a specific OAuth delegation.\n\nThis endpoint replaces the deprecated `/users/{id}/sessions/{session_id}` endpoint.\n\n**Required OAuth Scope:** For Scoped OAuth requests, this operation requires the `oauth_delegations.read` scope.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
      successDescription: 'Delegation retrieved successfully',
    })
    .input(z.object({ id: z.string(), delegation_id: z.string() }))
    .output(OAuthDelegationSchema),
  getUsersIdLicense: oc
    .route({
      method: 'GET',
      path: '/users/{id}/license',
      tags: ['Users'],
      summary: 'Get the License allocated to a User',
      description:
        'Get the License allocated to a User\n\nScoped OAuth requires: `licenses.read`\n',
      successDescription: 'The License allocated to the User',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ license: z.unknown() })),
  getUsersIdNotificationRules: oc
    .route({
      method: 'GET',
      path: '/users/{id}/notification_rules',
      tags: ['Users'],
      summary: "List a user's notification rules",
      description:
        'List notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n',
      successDescription: 'A list of notification rules.',
    })
    .input(
      z.object({
        id: z.string(),
        'include[]': z.literal('contact_methods').exactOptional(),
        urgency: z.enum(['high', 'low', 'all']).exactOptional(),
      }),
    )
    .output(z.object({ notification_rules: z.array(NotificationRuleSchema) })),
  postUsersIdNotificationRules: oc
    .route({
      method: 'POST',
      path: '/users/{id}/notification_rules',
      tags: ['Users'],
      summary: 'Create a user notification rule',
      description:
        'Create a new notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n',
      successStatus: 201,
      successDescription: 'The notification rule that was created.',
    })
    .input(z.object({ id: z.string(), notification_rule: NotificationRuleSchema }))
    .output(z.object({ notification_rule: NotificationRuleSchema })),
  getUsersIdNotificationRulesNotificationRuleId: oc
    .route({
      method: 'GET',
      path: '/users/{id}/notification_rules/{notification_rule_id}',
      tags: ['Users'],
      summary: "Get a user's notification rule",
      description:
        "Get details about a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n",
      successDescription: "The user's notification rule requested.",
    })
    .input(
      z.object({
        id: z.string(),
        notification_rule_id: z.string(),
        'include[]': z.literal('contact_methods').exactOptional(),
      }),
    )
    .output(z.object({ notification_rule: NotificationRuleSchema })),
  putUsersIdNotificationRulesNotificationRuleId: oc
    .route({
      method: 'PUT',
      path: '/users/{id}/notification_rules/{notification_rule_id}',
      tags: ['Users'],
      summary: "Update a user's notification rule",
      description:
        "Update a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      successDescription: "The user's notification rule that was updated.",
    })
    .input(
      z.object({
        id: z.string(),
        notification_rule_id: z.string(),
        notification_rule: NotificationRuleSchema,
      }),
    )
    .output(z.object({ notification_rule: NotificationRuleSchema.exactOptional() })),
  deleteUsersIdNotificationRulesNotificationRuleId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/notification_rules/{notification_rule_id}',
      tags: ['Users'],
      summary: "Delete a user's notification rule",
      description:
        "Remove a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
      successStatus: 204,
      successDescription: 'The notification rule was deleted successfully.',
    })
    .input(z.object({ id: z.string(), notification_rule_id: z.string() })),
  getUsersIdNotificationSubscriptions: oc
    .route({
      method: 'GET',
      path: '/users/{id}/notification_subscriptions',
      tags: ['Users'],
      summary: 'List Notification Subscriptions',
      description:
        'Retrieve a list of Notification Subscriptions the given User has.\n\n<!-- theme: warning -->\n> Users must be added through `POST /users/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          subscriptions: z.array(
            z.object({
              subscription: NotificationSubscriptionSchema.exactOptional(),
              subscribable_name: z
                .string()
                .nullable()
                .meta({ description: 'The name of the subscribable' })
                .exactOptional(),
            }),
          ),
        }),
      ),
    ),
  postUsersIdNotificationSubscriptions: oc
    .route({
      method: 'POST',
      path: '/users/{id}/notification_subscriptions',
      tags: ['Users'],
      summary: 'Create Notification Subcriptions',
      description:
        'Create new Notification Subscriptions for the given User.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        subscribables: z
          .array(NotificationSubscribableSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional(),
      }),
    ),
  postUsersIdNotificationSubscriptionsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/users/{id}/notification_subscriptions/unsubscribe',
      tags: ['Users'],
      summary: 'Remove Notification Subscriptions',
      description:
        'Unsubscribe the given User from Notifications on the matching Subscribable entities.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(
      z.object({
        id: z.string(),
        subscribables: z
          .array(NotificationSubscribableSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        deleted_count: z.number(),
        unauthorized_count: z.number(),
        non_existent_count: z.number(),
      }),
    ),
  getUsersIdOncallHandoffNotificationRules: oc
    .route({
      method: 'GET',
      path: '/users/{id}/oncall_handoff_notification_rules',
      tags: ['Users'],
      summary: "List a User's Handoff Notification Rules",
      description:
        'List Handoff Notification Rules of your PagerDuty User.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      successDescription: 'A list of Handoff Notification Rules.',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({ oncall_handoff_notification_rules: z.array(HandoffNotificationRuleSchema) }),
    ),
  postUsersIdOncallHandoffNotificationRules: oc
    .route({
      method: 'POST',
      path: '/users/{id}/oncall_handoff_notification_rules',
      tags: ['Users'],
      summary: 'Create a User Handoff Notification Rule',
      description:
        'Create a new Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      successStatus: 201,
      successDescription: 'The Handoff Notification Rule that was created.',
    })
    .input(
      z.object({ id: z.string(), oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
    )
    .output(z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
  getUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: oc
    .route({
      method: 'GET',
      path: '/users/{id}/oncall_handoff_notification_rules/{oncall_handoff_notification_rule_id}',
      tags: ['Users'],
      summary: "Get a user's handoff notification rule",
      description:
        "Get details about a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n",
      successDescription: "The user's handoff notification rule requested.",
    })
    .input(z.object({ id: z.string(), oncall_handoff_notification_rule_id: z.string() }))
    .output(z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
  putUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: oc
    .route({
      method: 'PUT',
      path: '/users/{id}/oncall_handoff_notification_rules/{oncall_handoff_notification_rule_id}',
      tags: ['Users'],
      summary: "Update a User's Handoff Notification Rule",
      description:
        "Update a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      successDescription: "The User's Handoff Notification Rule that was updated.",
    })
    .input(
      z.object({
        id: z.string(),
        oncall_handoff_notification_rule_id: z.string(),
        oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
      }),
    )
    .output(
      z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema.exactOptional() }),
    ),
  deleteUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/oncall_handoff_notification_rules/{oncall_handoff_notification_rule_id}',
      tags: ['Users'],
      summary: "Delete a User's Handoff Notification rule",
      description:
        "Remove a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      successStatus: 204,
      successDescription: 'The handoff notification rule was deleted successfully.',
    })
    .input(z.object({ id: z.string(), oncall_handoff_notification_rule_id: z.string() })),
  getUsersIdSessions: oc
    .route({
      method: 'GET',
      path: '/users/{id}/sessions',
      tags: ['Users'],
      summary: "List a user's active sessions",
      description:
        '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated, please use the [List OAuth Delegations endpoint](https://developer.pagerduty.com/api-reference/4f8e257df4468-list-a-user-s-delegations) instead.\n\nList active sessions of a PagerDuty user.\n\nBeginning November 2021, active sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.read`\n',
      deprecated: true,
      successDescription: "A list of the user's active sessions.",
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ user_sessions: z.array(UserSessionSchema) })),
  deleteUsersIdSessions: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/sessions',
      tags: ['Users'],
      summary: 'Delete all user sessions',
      description:
        '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nDelete all user sessions.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nIf you are interested in deleting mobile app sessions, refer to the Delete OAuth Delegations endpoint.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.write`\n',
      deprecated: true,
      successStatus: 204,
      successDescription: 'The user sessions were all deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  getUsersIdSessionsTypeSessionId: oc
    .route({
      method: 'GET',
      path: '/users/{id}/sessions/{type}/{session_id}',
      tags: ['Users'],
      summary: "Get a user's session",
      description:
        "<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated, please use the [Get OAuth Delegation endpoint](https://developer.pagerduty.com/api-reference/3e32112cd7324-get-a-user-s-delegation) instead.\nGet details about a user's session.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.read`\n",
      deprecated: true,
      successDescription: "The user's session requested.",
    })
    .input(z.object({ id: z.string(), type: z.string(), session_id: z.string() }))
    .output(z.object({ user_session: UserSessionSchema })),
  deleteUsersIdSessionsTypeSessionId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/sessions/{type}/{session_id}',
      tags: ['Users'],
      summary: "Delete a user's session",
      description:
        "<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nDelete a user's session.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.write`\n",
      deprecated: true,
      successStatus: 204,
      successDescription: 'The user session was deleted successfully.',
    })
    .input(z.object({ id: z.string(), type: z.string(), session_id: z.string() })),
  getUsersIdStatusUpdateNotificationRules: oc
    .route({
      method: 'GET',
      path: '/users/{id}/status_update_notification_rules',
      tags: ['Users'],
      summary: "List a user's status update notification rules",
      description:
        'List status update notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
      successDescription: 'A list of status update notification rules.',
    })
    .input(z.object({ id: z.string(), 'include[]': z.literal('contact_methods').exactOptional() }))
    .output(
      z.object({ status_update_notification_rules: z.array(StatusUpdateNotificationRuleSchema) }),
    ),
  postUsersIdStatusUpdateNotificationRules: oc
    .route({
      method: 'POST',
      path: '/users/{id}/status_update_notification_rules',
      tags: ['Users'],
      summary: 'Create a user status update notification rule',
      description:
        'Create a new status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
      successStatus: 201,
      successDescription: 'The status update notification rule that was created.',
    })
    .input(
      z.object({
        id: z.string(),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(z.object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema })),
  getUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: oc
    .route({
      method: 'GET',
      path: '/users/{id}/status_update_notification_rules/{status_update_notification_rule_id}',
      tags: ['Users'],
      summary: "Get a user's status update notification rule",
      description:
        "Get details about a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n",
      successDescription: "The user's status update notification rule requested.",
    })
    .input(
      z.object({
        id: z.string(),
        status_update_notification_rule_id: z.string(),
        'include[]': z.literal('contact_methods').exactOptional(),
      }),
    )
    .output(z.object({ notification_rule: StatusUpdateNotificationRuleSchema })),
  putUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: oc
    .route({
      method: 'PUT',
      path: '/users/{id}/status_update_notification_rules/{status_update_notification_rule_id}',
      tags: ['Users'],
      summary: "Update a user's status update notification rule",
      description:
        "Update a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      successDescription: "The user's status update notification rule that was updated.",
    })
    .input(
      z.object({
        id: z.string(),
        status_update_notification_rule_id: z.string(),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(z.object({ notification_rule: StatusUpdateNotificationRuleSchema.exactOptional() })),
  deleteUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}/status_update_notification_rules/{status_update_notification_rule_id}',
      tags: ['Users'],
      summary: "Delete a user's status update notification rule",
      description:
        "Remove a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      successStatus: 204,
      successDescription: 'The status update notification rule was deleted successfully.',
    })
    .input(z.object({ id: z.string(), status_update_notification_rule_id: z.string() })),
  postUsersIdRegeneratePrivateUrlKey: oc
    .route({
      method: 'POST',
      path: '/users/{id}/regenerate_private_url_key',
      tags: ['Users'],
      summary: "Regenerate a user's calendar feed URL key",
      description:
        "Regenerate the private URL key used to construct a user's personal iCal calendar feed URLs\n(`http_cal_url` and `web_cal_url`). The old key is immediately invalidated; callers should\nupdate any stored feed subscriptions with the new key.\n\nA user may only regenerate their own key. Account admins may regenerate on behalf of any user.\n\nThe calendar feed URLs act as bearer credentials: anyone with the URL can read that user's\non-call calendar without further authentication. Rotate the key here whenever a URL may\nhave been exposed (for example, if it was shared outside the intended audience or if an\nadmin with `can_update_user` retrieved it via `GET /users/{id}?include[]=calendar_urls`).\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and\nother data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
      successDescription: "The user's new private URL key.",
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        private_url_key: z
          .string()
          .meta({ description: 'The newly generated private URL key for calendar feed URLs.' }),
      }),
    ),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Get the current user',
      description:
        'Get details about the current user.\n\nThis endpoint can only be used with a [user-level API key](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or a key generated through an OAuth flow. This will not work if the request is made with an account-level access token.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n',
      successDescription: 'The requesting user.',
    })
    .input(
      z.object({
        'include[]': z
          .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls'])
          .exactOptional(),
      }),
    )
    .output(z.object({ user: UserSchema })),
  getVendors: oc
    .route({
      method: 'GET',
      path: '/vendors',
      tags: ['Vendors'],
      summary: 'List vendors',
      description:
        'List all vendors.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#vendors)\n\nScoped OAuth requires: `vendors.read`\n',
      successDescription: 'A paginated array of vendors.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ vendors: z.array(VendorSchema) }))),
  getV3Schedules: oc
    .route({
      method: 'GET',
      path: '/v3/schedules',
      tags: ['Schedules_v3'],
      summary: 'List schedules',
      description:
        "<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a paginated list of schedule references. Returns lightweight\nobjects without embedded rotations or events.\n\nEach result is filtered by the caller's read permission; schedules the\ncaller cannot read are silently excluded.\n",
      successDescription: 'Schedules retrieved successfully',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        query: z.string().exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        schedules: z.array(V3ScheduleReferenceSchema),
        limit: z
          .int()
          .meta({ examples: [100] })
          .exactOptional(),
        offset: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        more: z
          .boolean()
          .meta({
            description: 'Whether additional results exist beyond this page',
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
  postV3Schedules: oc
    .route({
      method: 'POST',
      path: '/v3/schedules',
      tags: ['Schedules_v3'],
      summary: 'Create a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new on-call schedule with basic metadata. Rotations and events\nmust be added via separate API calls after creation.\n\n**Rejected fields:** `rotations` and `escalation_policies` are not\naccepted in the request body and will result in a 400 error.\n',
      successStatus: 201,
      successDescription: 'Schedule created successfully',
    })
    .input(CreateScheduleRequestSchema)
    .output(ScheduleResponseSchema),
  getV3SchedulesId: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}',
      tags: ['Schedules_v3'],
      summary: 'Get a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a schedule by ID including rotations and events. Optionally\ninclude the computed final schedule for a time range.\n\nUse `include[]=final_schedule` to get computed on-call assignments.\nUse `since` and `until` to specify the time range.\n',
      successDescription: 'Schedule retrieved successfully',
    })
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        time_zone: z.string().exactOptional(),
        overflow: z.stringbool().default(false).exactOptional(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['final_schedule', 'users'])),
          )
          .exactOptional(),
      }),
    )
    .output(ScheduleResponseSchema),
  putV3SchedulesId: oc
    .route({
      method: 'PUT',
      path: '/v3/schedules/{id}',
      tags: ['Schedules_v3'],
      summary: 'Update a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate schedule metadata (name, description, time zone). `time_zone`\nis required; `name` and `description` are optional and keep their\ncurrent values when omitted.\n\nTo modify rotations or events, use their respective endpoints.\n\n**Rejected fields:** `rotations` and `escalation_policies` are not\naccepted and will result in a 400 error.\n',
      successDescription: 'Schedule updated successfully',
    })
    .input(
      z.object({
        id: z.string(),
        schedule: z
          .object({
            name: z
              .string()
              .min(1)
              .max(255)
              .meta({ examples: ['Updated Schedule Name'] })
              .exactOptional(),
            time_zone: z.string().meta({ examples: ['America/Los_Angeles'] }),
            description: z
              .string()
              .max(1024)
              .meta({ examples: ['Updated description'] })
              .exactOptional(),
            teams: z
              .array(z.object({ id: z.string(), type: z.literal('team_reference') }))
              .meta({ description: 'Teams to associate with this schedule' })
              .exactOptional(),
          })
          .meta({
            description:
              '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
          }),
      }),
    )
    .output(ScheduleResponseSchema),
  deleteV3SchedulesId: oc
    .route({
      method: 'DELETE',
      path: '/v3/schedules/{id}',
      tags: ['Schedules_v3'],
      summary: 'Delete a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a schedule and all associated rotations and events.\n\nIf the schedule is referenced by an active escalation policy, the\ndeletion will be rejected.\n',
      successStatus: 204,
      successDescription: 'Schedule deleted successfully',
    })
    .input(z.object({ id: z.string() })),
  getV3SchedulesIdAuditRecords: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}/audit/records',
      tags: ['Schedules_v3'],
      summary: 'List audit records for a schedule',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
      successDescription: 'Records matching the query criteria.',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema),
  getV3SchedulesIdCustomShifts: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}/custom_shifts',
      tags: ['Schedules_v3'],
      summary: 'List custom shifts',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve custom shifts for a schedule within a time range.\n\n**`since` and `until` are required.**\n\nReturns every custom shift that overlaps the window.\n',
      successDescription: 'Custom shifts retrieved successfully',
    })
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        time_zone: z.string().exactOptional(),
        overflow: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.object({ custom_shifts: z.array(CustomShiftSchema) })),
  postV3SchedulesIdCustomShifts: oc
    .route({
      method: 'POST',
      path: '/v3/schedules/{id}/custom_shifts',
      tags: ['Schedules_v3'],
      summary: 'Create custom shifts',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate one or more custom shifts for a schedule. Custom shifts are\nad-hoc one-off coverage periods that exist outside of rotation events.\n\nEach custom shift requires exactly one assignment.\n',
      successStatus: 201,
      successDescription: 'Custom shifts created successfully',
    })
    .input(
      z.object({
        id: z.string(),
        custom_shifts: z
          .array(
            z.object({
              type: z.literal('custom_shift'),
              start_time: z.iso.datetime({ offset: true }),
              end_time: z.iso.datetime({ offset: true }),
              assignments: z
                .array(z.object({ type: z.literal('shift_assignment'), member: ShiftMemberSchema }))
                .length(1),
            }),
          )
          .min(1),
      }),
    )
    .output(z.object({ custom_shifts: z.array(CustomShiftSchema) })),
  getV3SchedulesIdCustomShiftsCustomShiftId: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}/custom_shifts/{custom_shift_id}',
      tags: ['Schedules_v3'],
      summary: 'Get a custom shift',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a single custom shift by ID.\n',
      successDescription: 'Custom shift retrieved successfully',
    })
    .input(z.object({ id: z.string(), custom_shift_id: z.string() }))
    .output(z.object({ custom_shift: CustomShiftSchema })),
  putV3SchedulesIdCustomShiftsCustomShiftId: oc
    .route({
      method: 'PUT',
      path: '/v3/schedules/{id}/custom_shifts/{custom_shift_id}',
      tags: ['Schedules_v3'],
      summary: 'Update a custom shift',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing custom shift.\n\nIf the shift has already started, only `end_time` can be modified.\n',
      successDescription: 'Custom shift updated successfully',
    })
    .input(
      z.object({
        id: z.string(),
        custom_shift_id: z.string(),
        custom_shift: z
          .object({
            type: z.literal('custom_shift'),
            start_time: z.iso.datetime({ offset: true }),
            end_time: z.iso.datetime({ offset: true }),
            assignments: z
              .array(z.object({ type: z.literal('shift_assignment'), member: ShiftMemberSchema }))
              .length(1),
          })
          .meta({
            description:
              'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
          }),
      }),
    )
    .output(z.object({ custom_shift: CustomShiftSchema })),
  deleteV3SchedulesIdCustomShiftsCustomShiftId: oc
    .route({
      method: 'DELETE',
      path: '/v3/schedules/{id}/custom_shifts/{custom_shift_id}',
      tags: ['Schedules_v3'],
      summary: 'Delete a custom shift',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a custom shift by ID. When the shift is not started, it deletes the shift entirely. If the shift is already started, it sets the end_time to now. It returns Bad Request when shift is already ended.\n',
      successStatus: 204,
      successDescription: 'Custom shift deleted successfully',
    })
    .input(z.object({ id: z.string(), custom_shift_id: z.string() })),
  getV3SchedulesIdOverrides: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}/overrides',
      tags: ['Schedules_v3'],
      summary: 'List overrides',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve overrides for a schedule within a time range.\n\n**`since` and `until` are required.**\n\nReturns every override that overlaps the window.\n',
      successDescription: 'Overrides retrieved successfully',
    })
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        time_zone: z.string().exactOptional(),
        overflow: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.object({ overrides: z.array(OverrideShiftSchema) })),
  postV3SchedulesIdOverrides: oc
    .route({
      method: 'POST',
      path: '/v3/schedules/{id}/overrides',
      tags: ['Schedules_v3'],
      summary: 'Create overrides',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate one or more overrides for a schedule. An override temporarily\nreplaces a scheduled on-call member with a different member for a\nspecific time period.\n\nEach override must reference either a `rotation_id` or a\n`custom_shift_id` (not both). The overriding member must belong to\nthe account.\n\n**Note:** The create response wraps the result in an `overrides` array.\nSingle-resource endpoints (get, update) wrap in `override` (singular).\n',
      successStatus: 201,
      successDescription: 'Overrides created successfully',
    })
    .input(
      z.object({
        id: z.string(),
        overrides: z
          .array(
            z.object({
              type: z.literal('override_shift').meta({ description: 'Optional.' }).exactOptional(),
              rotation_id: z
                .string()
                .meta({ description: 'Mutually exclusive with custom_shift_id' })
                .exactOptional(),
              custom_shift_id: z
                .string()
                .meta({ description: 'Mutually exclusive with rotation_id' })
                .exactOptional(),
              start_time: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Must be within one year from now. A value in the past is set\nto the current time.\n',
                }),
              end_time: z.iso.datetime({ offset: true }),
              overridden_member: ShiftMemberSchema,
              overriding_member: ShiftMemberSchema,
            }),
          )
          .min(1),
      }),
    )
    .output(z.object({ overrides: z.array(OverrideShiftSchema) })),
  getV3SchedulesIdOverridesOverrideId: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}/overrides/{override_id}',
      tags: ['Schedules_v3'],
      summary: 'Get an override',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a single override by ID.\n',
      successDescription: 'Override retrieved successfully',
    })
    .input(z.object({ id: z.string(), override_id: z.string() }))
    .output(z.object({ override: OverrideShiftSchema })),
  putV3SchedulesIdOverridesOverrideId: oc
    .route({
      method: 'PUT',
      path: '/v3/schedules/{id}/overrides/{override_id}',
      tags: ['Schedules_v3'],
      summary: 'Update an override',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing override.\n\nOnce the override has started, only `end_time` can be changed.\n',
      successDescription: 'Override updated successfully',
    })
    .input(
      z.object({
        id: z.string(),
        override_id: z.string(),
        override: z.object({
          type: z.literal('override_shift'),
          start_time: z.iso.datetime({ offset: true }),
          end_time: z.iso.datetime({ offset: true }),
          overridden_member: ShiftMemberSchema.exactOptional(),
          overriding_member: ShiftMemberSchema,
        }),
      }),
    )
    .output(z.object({ override: OverrideShiftSchema })),
  deleteV3SchedulesIdOverridesOverrideId: oc
    .route({
      method: 'DELETE',
      path: '/v3/schedules/{id}/overrides/{override_id}',
      tags: ['Schedules_v3'],
      summary: 'Delete an override',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete an override by ID.\n',
      successStatus: 204,
      successDescription: 'Override deleted successfully',
    })
    .input(z.object({ id: z.string(), override_id: z.string() })),
  getV3SchedulesIdRotations: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}/rotations',
      tags: ['Schedules_v3'],
      summary: 'List rotations',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve all rotations for a schedule.\n',
      successDescription: 'Rotations retrieved successfully',
    })
    .input(
      z.object({
        id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        rotations: z.array(RotationSchema),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        more: z.boolean().exactOptional(),
      }),
    ),
  postV3SchedulesIdRotations: oc
    .route({
      method: 'POST',
      path: '/v3/schedules/{id}/rotations',
      tags: ['Schedules_v3'],
      summary: 'Create a rotation',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new empty rotation for a schedule. After creating a rotation,\nadd events to define the on-call pattern.\n\n**Note:** Rotations have no configuration of their own — all scheduling\nlogic (recurrence, assignment strategy, members) is specified on events.\nThe request body must be empty or `{}`.\n',
      successStatus: 201,
      successDescription: 'Rotation created successfully',
    })
    .input(z.object({ id: z.string() }))
    .output(RotationResponseSchema),
  getV3SchedulesIdRotationsRotationId: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}/rotations/{rotation_id}',
      tags: ['Schedules_v3'],
      summary: 'Get a rotation',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a rotation by ID including all its events.\n',
      successDescription: 'Rotation retrieved successfully',
    })
    .input(z.object({ id: z.string(), rotation_id: z.string() }))
    .output(RotationResponseSchema),
  deleteV3SchedulesIdRotationsRotationId: oc
    .route({
      method: 'DELETE',
      path: '/v3/schedules/{id}/rotations/{rotation_id}',
      tags: ['Schedules_v3'],
      summary: 'Delete a rotation',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a rotation and all its events.\n\nOn deletion, past events are preserved in the audit history, the current\nactive event is truncated to the deletion time, and future events are\nremoved.\n',
      successStatus: 204,
      successDescription: 'Rotation deleted successfully',
    })
    .input(z.object({ id: z.string(), rotation_id: z.string() })),
  getV3SchedulesIdRotationsRotationIdEvents: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}/rotations/{rotation_id}/events',
      tags: ['Schedules_v3'],
      summary: 'List events',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve all events for a rotation, ordered by start time.\n',
      successDescription: 'Events retrieved successfully',
    })
    .input(
      z.object({
        id: z.string(),
        rotation_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        events: z.array(EventSchema),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        more: z.boolean().exactOptional(),
      }),
    ),
  postV3SchedulesIdRotationsRotationIdEvents: oc
    .route({
      method: 'POST',
      path: '/v3/schedules/{id}/rotations/{rotation_id}/events',
      tags: ['Schedules_v3'],
      summary: 'Create an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new event that defines when and how users are on-call within\na rotation.\n\n**Constraints:**\n- Maximum 5 events per rotation\n- Events within a rotation cannot overlap\n- `effective_since` must be in the future (past values are clamped to now)\n- All users referenced in `assignment_strategy.members` must exist and\n  belong to the account\n',
      successStatus: 201,
      successDescription: 'Event created successfully',
    })
    .input(
      z.object({
        id: z.string(),
        rotation_id: z.string(),
        event: z.object({
          name: z.string().max(255),
          start_time: ZonedDateTimeSchema,
          end_time: ZonedDateTimeSchema,
          effective_since: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
            }),
          effective_until: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description: 'When this event stops producing shifts. Omit or null for indefinite.',
            })
            .exactOptional(),
          recurrence: z
            .array(z.string())
            .meta({
              description:
                'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
            }),
          assignment_strategy: EventAssignmentStrategySchema,
        }),
      }),
    )
    .output(EventResponseSchema),
  getV3SchedulesIdRotationsRotationIdEventsEventId: oc
    .route({
      method: 'GET',
      path: '/v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}',
      tags: ['Schedules_v3'],
      summary: 'Get an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a specific event by ID.\n',
      successDescription: 'Event retrieved successfully',
    })
    .input(z.object({ id: z.string(), rotation_id: z.string(), event_id: z.string() }))
    .output(EventResponseSchema),
  putV3SchedulesIdRotationsRotationIdEventsEventId: oc
    .route({
      method: 'PUT',
      path: '/v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}',
      tags: ['Schedules_v3'],
      summary: 'Update an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing event.\n\n**Restrictions based on event timing:**\n- **Past events** (effective_until in the past): Cannot be modified\n- **Active events** (currently producing shifts): Can only update\n  `effective_until`\n- **Future events** (effective_since in the future): All fields can\n  be updated\n',
      successDescription: 'Event updated successfully',
    })
    .input(
      z.object({
        id: z.string(),
        rotation_id: z.string(),
        event_id: z.string(),
        event: z.object({
          name: z.string().max(255),
          start_time: ZonedDateTimeSchema,
          end_time: ZonedDateTimeSchema,
          effective_since: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Can be at most 12 months in the future.\n' }),
          effective_until: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          recurrence: z
            .array(z.string())
            .meta({
              description:
                'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
            }),
          assignment_strategy: EventAssignmentStrategySchema,
        }),
      }),
    )
    .output(EventResponseSchema),
  deleteV3SchedulesIdRotationsRotationIdEventsEventId: oc
    .route({
      method: 'DELETE',
      path: '/v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}',
      tags: ['Schedules_v3'],
      summary: 'Delete an event',
      description:
        '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete an event from a rotation.\n',
      successStatus: 204,
      successDescription: 'Event deleted successfully',
    })
    .input(z.object({ id: z.string(), rotation_id: z.string(), event_id: z.string() })),
  getVendorsId: oc
    .route({
      method: 'GET',
      path: '/vendors/{id}',
      tags: ['Vendors'],
      summary: 'Get a vendor',
      description:
        'Get details about one specific vendor.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#vendors)\n\nScoped OAuth requires: `vendors.read`\n',
      successDescription: 'The vendor requested',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ vendor: z.array(VendorSchema) })),
  getWebhookSubscriptions: oc
    .route({
      method: 'GET',
      path: '/webhook_subscriptions',
      tags: ['Webhooks'],
      summary: 'List webhook subscriptions',
      description:
        'List existing webhook subscriptions.\n\nThe `filter_type` and `filter_id` query parameters may be used to only show subscriptions\nfor a particular _service_ or _team_.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n\nScoped OAuth requires: `webhook_subscriptions.read`\n',
      successDescription: 'A set of webhook subscriptions matching the request.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        filter_type: z.enum(['account', 'service', 'team']).exactOptional(),
        filter_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.object({ webhook_subscriptions: z.array(WebhookSubscriptionSchema) }),
        PaginationSchema,
      ),
    ),
  postWebhookSubscriptions: oc
    .route({
      method: 'POST',
      path: '/webhook_subscriptions',
      tags: ['Webhooks'],
      summary: 'Create a webhook subscription',
      description:
        'Creates a new webhook subscription.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      successDescription: 'The webhook subscription that was created.',
    })
    .input(z.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .output(z.object({ webhook_subscription: WebhookSubscriptionSchema })),
  getWebhookSubscriptionsId: oc
    .route({
      method: 'GET',
      path: '/webhook_subscriptions/{id}',
      tags: ['Webhooks'],
      summary: 'Get a webhook subscription',
      description:
        'Gets details about an existing webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.read`\n',
      successDescription: 'The webhook subscription that was requested.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ webhook_subscription: WebhookSubscriptionSchema })),
  putWebhookSubscriptionsId: oc
    .route({
      method: 'PUT',
      path: '/webhook_subscriptions/{id}',
      tags: ['Webhooks'],
      summary: 'Update a webhook subscription',
      description:
        'Updates an existing webhook subscription.\n\nOnly the fields being updated need to be included on the request.  This operation does not\nsupport updating the `delivery_method` of the webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      successDescription: 'The updated webhook subscription.',
    })
    .input(
      z.object({
        id: z.string(),
        webhook_subscription: z
          .object({
            description: z
              .string()
              .meta({ description: 'A short description of the webhook subscription.' })
              .exactOptional(),
            events: z
              .array(z.string())
              .min(1)
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description: 'The set of outbound event types the subscription will receive.',
              })
              .exactOptional(),
            filter: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
                  })
                  .exactOptional(),
                type: z
                  .enum(['account_reference', 'service_reference', 'team_reference'])
                  .meta({ description: 'The type of object being used as the filter.' })
                  .exactOptional(),
              })
              .exactOptional(),
            active: z
              .boolean()
              .meta({
                description:
                  'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
              })
              .exactOptional(),
            oauth_client_id: z
              .string()
              .nullable()
              .meta({
                description:
                  'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ webhook_subscription: WebhookSubscriptionSchema })),
  deleteWebhookSubscriptionsId: oc
    .route({
      method: 'DELETE',
      path: '/webhook_subscriptions/{id}',
      tags: ['Webhooks'],
      summary: 'Delete a webhook subscription',
      description:
        'Deletes a webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      successStatus: 204,
      successDescription: 'The webhook subscription was deleted successfully.',
    })
    .input(z.object({ id: z.string() })),
  postWebhookSubscriptionsIdEnable: oc
    .route({
      method: 'POST',
      path: '/webhook_subscriptions/{id}/enable',
      tags: ['Webhooks'],
      summary: 'Enable a webhook subscription',
      description:
        "Enable a webhook subscription that is temporarily disabled. (This API does not require a request body.)\n\nWebhook subscriptions can become temporarily disabled when the subscription's delivery method is repeatedly rejected by the server.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n",
      successDescription: 'The webhook subscription that was successfully enabled.',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ webhook_subscription: WebhookSubscriptionSchema })),
  postWebhookSubscriptionsIdPing: oc
    .route({
      method: 'POST',
      path: '/webhook_subscriptions/{id}/ping',
      tags: ['Webhooks'],
      summary: 'Test a webhook subscription',
      description:
        'Test a webhook subscription.\n\nFires a test event against the webhook subscription.  If properly configured,\nthis will deliver the `pagey.ping` webhook event to the destination.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(z.object({ id: z.string() })),
  getWebhookSubscriptionsOauthClients: oc
    .route({
      method: 'GET',
      path: '/webhook_subscriptions/oauth_clients',
      tags: ['Webhooks'],
      summary: 'List OAuth clients',
      description:
        'List all OAuth clients for webhook subscriptions. Maximum of 10 clients per account.\n\nRequires admin or owner role permissions.\n',
      successDescription: 'A list of OAuth clients',
    })
    .output(z.object({ oauth_clients: z.array(OAuthClientSchema).exactOptional() })),
  postWebhookSubscriptionsOauthClients: oc
    .route({
      method: 'POST',
      path: '/webhook_subscriptions/oauth_clients',
      tags: ['Webhooks'],
      summary: 'Create an OAuth client',
      description:
        'Create a new OAuth client for webhook subscriptions. The client credentials will be validated by attempting to obtain an access token before creation.\n\nRequires admin or owner role permissions.\n\nMaximum of 10 OAuth clients per account.\n',
      successStatus: 201,
      successDescription: 'OAuth client created successfully',
    })
    .input(CreateOAuthClientRequestSchema)
    .output(z.object({ oauth_client: OAuthClientSchema.exactOptional() })),
  getWebhookSubscriptionsOauthClientsId: oc
    .route({
      method: 'GET',
      path: '/webhook_subscriptions/oauth_clients/{id}',
      tags: ['Webhooks'],
      summary: 'Get an OAuth client',
      description:
        'Get details of a specific OAuth client by ID.\n\nRequires admin or owner role permissions.\n',
      successDescription: 'OAuth client details',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ oauth_client: OAuthClientSchema.exactOptional() })),
  putWebhookSubscriptionsOauthClientsId: oc
    .route({
      method: 'PUT',
      path: '/webhook_subscriptions/oauth_clients/{id}',
      tags: ['Webhooks'],
      summary: 'Update an OAuth client',
      description:
        'Update an existing OAuth client. Any change will trigger token validation with the OAuth server.\n\nRequires admin or owner role permissions.\n',
      successDescription: 'OAuth client updated successfully',
    })
    .input(
      z.object({
        id: z.string(),
        oauth_client: z.object({
          name: z
            .string()
            .max(255)
            .meta({
              description: 'A human-readable name for the OAuth client',
              examples: ['Updated ServiceNow Integration'],
            })
            .exactOptional(),
          client_id: z
            .string()
            .max(255)
            .meta({
              description: 'The OAuth client ID provided by the OAuth server',
              examples: ['oauth-client-id'],
            })
            .exactOptional(),
          client_secret: z
            .string()
            .max(255)
            .meta({
              description: 'The OAuth client secret provided by the OAuth server',
              examples: ['oauth-secret-id'],
            })
            .exactOptional(),
          scope: z
            .string()
            .max(255)
            .meta({
              description: 'The OAuth scopes requested for this client',
              examples: ['read write admin'],
            })
            .exactOptional(),
          token_url: z
            .url()
            .max(255)
            .meta({
              description: 'The OAuth token endpoint URL',
              examples: ['https://foo.oauth-server.com/oauth_token.do'],
            })
            .exactOptional(),
          grant_type: z
            .literal('client_credentials')
            .meta({
              description: 'The OAuth grant type (currently only client_credentials is supported)',
              examples: ['client_credentials'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(z.object({ oauth_client: OAuthClientSchema.exactOptional() })),
  deleteWebhookSubscriptionsOauthClientsId: oc
    .route({
      method: 'DELETE',
      path: '/webhook_subscriptions/oauth_clients/{id}',
      tags: ['Webhooks'],
      summary: 'Delete an OAuth client',
      description:
        'Delete an OAuth client. This will also remove the OAuth client association from any webhook subscriptions using it.\n\nRequires admin or owner role permissions.\n',
      successStatus: 204,
      successDescription: 'OAuth client deleted successfully',
    })
    .input(z.object({ id: z.string() })),
  getWorkflowsIntegrations: oc
    .route({
      method: 'GET',
      path: '/workflows/integrations',
      tags: ['Workflow Integrations'],
      summary: 'List Workflow Integrations',
      description:
        'List available Workflow Integrations.\n\nScoped OAuth requires: `workflow_integrations.read`\n',
      successDescription: 'A paginated list of Workflow Integrations.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        include_deprecated: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({
          integrations: z.array(WorkflowIntegrationSchema),
          limit: z.int().exactOptional(),
          next_cursor: z.string().nullable().exactOptional(),
        }),
      ),
    ),
  getWorkflowsIntegrationsId: oc
    .route({
      method: 'GET',
      path: '/workflows/integrations/{id}',
      tags: ['Workflow Integrations'],
      summary: 'Get Workflow Integration',
      description:
        'Get details about a Workflow Integration.\n\nScoped OAuth requires: `workflow_integrations.read`\n',
      successDescription: 'The Workflow Integration requested.',
    })
    .input(z.object({ id: z.string() }))
    .output(WorkflowIntegrationSchema),
  getWorkflowsIntegrationsConnections: oc
    .route({
      method: 'GET',
      path: '/workflows/integrations/connections',
      tags: ['Workflow Integrations'],
      summary: 'List all Workflow Integration Connections',
      description:
        'List all Workflow Integration Connections.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
      successDescription: 'A paginated list of Workflow Integration Connections.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['PagerDuty'] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({
          connections: z.array(WorkflowIntegrationConnectionSchema),
          limit: z.int().exactOptional(),
          next_cursor: z.string().nullable().exactOptional(),
        }),
      ),
    ),
  getWorkflowsIntegrationsIntegrationIdConnections: oc
    .route({
      method: 'GET',
      path: '/workflows/integrations/{integration_id}/connections',
      tags: ['Workflow Integrations'],
      summary: 'List Workflow Integration Connections',
      description:
        'List all Workflow Integration Connections for a specific Workflow Integration.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
      successDescription: 'A paginated list of Workflow Integration Connections.',
    })
    .input(
      z.object({
        integration_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['PagerDuty'] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({
          connections: z.array(WorkflowIntegrationConnectionSchema),
          limit: z.int().exactOptional(),
          next_cursor: z.string().nullable().exactOptional(),
        }),
      ),
    ),
  postWorkflowsIntegrationsIntegrationIdConnections: oc
    .route({
      method: 'POST',
      path: '/workflows/integrations/{integration_id}/connections',
      tags: ['Workflow Integrations'],
      summary: 'Create Workflow Integration Connection',
      description:
        'Create a new Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
      successStatus: 201,
      successDescription: 'The Workflow Integration Connection that was created.',
    })
    .input(
      z.object({
        integration_id: z.string(),
        id: z
          .string()
          .meta({ description: 'The ID of the connection', readOnly: true })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of the connection', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'The name given to the connection' }),
        service_url: z
          .string()
          .meta({ description: 'The URL of the service that this connection is associated with' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description: 'The ID of the external system that this connection is used to connect to',
          })
          .exactOptional(),
        external_id_label: z
          .string()
          .meta({
            description:
              'The label of the external system that this connection is used to connect to',
          })
          .exactOptional(),
        scopes: z
          .array(z.string().meta({ description: 'The scopes that this connection has access to' }))
          .exactOptional(),
        is_default: z
          .boolean()
          .meta({
            description:
              'Whether or not this connection is the default connection for this integration',
          })
          .exactOptional(),
        health: z
          .object({
            is_healthy: z
              .boolean()
              .meta({ description: 'Whether or not the connection is healthy', readOnly: true })
              .exactOptional(),
            health_message: z
              .string()
              .meta({
                description: 'A message describing the health of the connection',
                readOnly: true,
              })
              .exactOptional(),
            last_checked_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The timestamp of the last health check', readOnly: true })
              .exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        configuration: z
          .object({})
          .meta({
            description:
              "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          })
          .exactOptional(),
        secrets: z
          .object({})
          .meta({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
        teams: z
          .array(
            z.object({
              team_id: z.string().meta({ description: 'The ID of the team' }).exactOptional(),
              type: z.literal('team_reference').exactOptional(),
            }),
          )
          .meta({
            description: 'The teams whose managers are allowed to use or edit this connection',
          })
          .exactOptional(),
        apps: z
          .array(
            z.object({
              app_id: z.string().meta({ description: 'The ID of the app' }).exactOptional(),
              type: z.literal('pd_app_reference').exactOptional(),
            }),
          )
          .meta({ description: 'The app IDs for this connection' })
          .exactOptional(),
      }),
    )
    .output(WorkflowIntegrationConnectionSchema),
  getWorkflowsIntegrationsIntegrationIdConnectionsId: oc
    .route({
      method: 'GET',
      path: '/workflows/integrations/{integration_id}/connections/{id}',
      tags: ['Workflow Integrations'],
      summary: 'Get Workflow Integration Connection',
      description:
        'Get details about a Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
      successDescription: 'The Workflow Integration Connection requested.',
    })
    .input(z.object({ integration_id: z.string(), id: z.string() }))
    .output(WorkflowIntegrationConnectionSchema),
  deleteWorkflowsIntegrationsIntegrationIdConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/integrations/{integration_id}/connections/{id}',
      tags: ['Workflow Integrations'],
      summary: 'Delete Workflow Integration Connection',
      description:
        'Delete a Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
      successStatus: 204,
      successDescription: 'The Workflow Integration Connection was deleted successfully.',
    })
    .input(z.object({ integration_id: z.string(), id: z.string() })),
  patchWorkflowsIntegrationsIntegrationIdConnectionsId: oc
    .route({
      method: 'PATCH',
      path: '/workflows/integrations/{integration_id}/connections/{id}',
      tags: ['Workflow Integrations'],
      summary: 'Update Workflow Integration Connection',
      description:
        'Update an existing Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
      successDescription: 'The updated Workflow Integration Connection.',
    })
    .input(
      z.object({
        integration_id: z.string(),
        id: z.string(),
        type: z
          .string()
          .meta({ description: 'The type of the connection', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'The name given to the connection' }),
        service_url: z
          .string()
          .meta({ description: 'The URL of the service that this connection is associated with' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description: 'The ID of the external system that this connection is used to connect to',
          })
          .exactOptional(),
        external_id_label: z
          .string()
          .meta({
            description:
              'The label of the external system that this connection is used to connect to',
          })
          .exactOptional(),
        scopes: z
          .array(z.string().meta({ description: 'The scopes that this connection has access to' }))
          .exactOptional(),
        is_default: z
          .boolean()
          .meta({
            description:
              'Whether or not this connection is the default connection for this integration',
          })
          .exactOptional(),
        health: z
          .object({
            is_healthy: z
              .boolean()
              .meta({ description: 'Whether or not the connection is healthy', readOnly: true })
              .exactOptional(),
            health_message: z
              .string()
              .meta({
                description: 'A message describing the health of the connection',
                readOnly: true,
              })
              .exactOptional(),
            last_checked_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The timestamp of the last health check', readOnly: true })
              .exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        configuration: z
          .object({})
          .meta({
            description:
              "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          })
          .exactOptional(),
        secrets: z
          .object({})
          .meta({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
        teams: z
          .array(
            z.object({
              team_id: z.string().meta({ description: 'The ID of the team' }).exactOptional(),
              type: z.literal('team_reference').exactOptional(),
            }),
          )
          .meta({
            description: 'The teams whose managers are allowed to use or edit this connection',
          })
          .exactOptional(),
        apps: z
          .array(
            z.object({
              app_id: z.string().meta({ description: 'The ID of the app' }).exactOptional(),
              type: z.literal('pd_app_reference').exactOptional(),
            }),
          )
          .meta({ description: 'The app IDs for this connection' })
          .exactOptional(),
      }),
    )
    .output(WorkflowIntegrationConnectionSchema),
  getRecommendationsEventOrchestrationsRules: oc
    .route({
      method: 'GET',
      path: '/recommendations/event_orchestrations/rules',
      tags: ['Recommendations'],
      summary: 'List recommended rules',
      description:
        "List AI-generated recommended rules available for an account's Service Event Orchestrations.\n\nResults can be filtered by service or team. Use cursor-based pagination to retrieve large result sets.\n\nNote: `service_id` and `service_ids[]` cannot be used together in the same request.\n\nScoped OAuth requires: `recommendations.read`\n",
      successDescription:
        "A list of recommended rules for the account's Service Event Orchestrations.",
    })
    .input(
      z.object({
        service_id: z.string().exactOptional(),
        'service_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'actions[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['suppress', 'severity', 'priority']))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(25)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        recommended_rules: z.array(RecommendedRuleSchema).exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor to retrieve the next page of results. Null if there are no more results.',
          })
          .exactOptional(),
      }),
    ),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismiss: oc
    .route({
      method: 'POST',
      path: '/recommendations/event_orchestrations/services/{service_id}/rules/{recommendation_id}/dismiss',
      tags: ['Recommendations'],
      summary: 'Dismiss a recommended rule',
      description:
        'Dismiss a recommended rule for a service, recording feedback on whether the recommendation was useful.\n\nScoped OAuth requires: `recommendations.write`\n',
      successDescription: 'Successful response confirming the action was applied.',
    })
    .input(
      z.object({
        service_id: z.string(),
        recommendation_id: z.string(),
        decision: z.object({
          feedback: z
            .enum(['positive', 'negative'])
            .meta({
              description:
                'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
            }),
        }),
      }),
    )
    .output(z.object({ status: z.literal('ok').exactOptional() })),
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAccept: oc
    .route({
      method: 'POST',
      path: '/recommendations/event_orchestrations/services/{service_id}/rules/{recommendation_id}/accept',
      tags: ['Recommendations'],
      summary: 'Accept a recommended rule',
      description:
        "Accept a recommended rule and apply it to the service's Event Orchestration.\n\nScoped OAuth requires: `recommendations.write`\n",
      successDescription: 'Successful response confirming the action was applied.',
    })
    .input(z.object({ service_id: z.string(), recommendation_id: z.string() }))
    .output(z.object({ status: z.literal('ok').exactOptional() })),
  deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/recommendations/event_orchestrations/services/{service_id}/accepted_rules/{rule_id}',
      tags: ['Recommendations'],
      summary: 'Delete an accepted rule',
      description:
        "Remove a previously accepted recommended rule from a service's Event Orchestration.\n\nScoped OAuth requires: `recommendations.write`\n",
      successDescription: 'Successful response confirming the action was applied.',
    })
    .input(z.object({ service_id: z.string(), rule_id: z.string() }))
    .output(z.object({ status: z.literal('ok').exactOptional() })),
}
