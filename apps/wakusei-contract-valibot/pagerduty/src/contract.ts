import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
        id: v.string(),
        add: v.optional(
          v.pipe(
            v.array(
              v.object({
                type: v.picklist(['tag', 'tag_reference']),
                label: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(191)),
                    v.description('The label of the tag. Should be used when type is "tag".'),
                  ),
                ),
                id: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The id of the tag. Should be used when type is "tag_reference".',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                ),
              }),
            ),
            v.description(
              'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
            ),
          ),
        ),
        remove: v.optional(
          v.pipe(
            v.array(
              v.object({
                type: v.literal('tag_reference'),
                id: v.pipe(
                  v.string(),
                  v.description('The id of the tag'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Array of tag references to remove from the entity.'),
          ),
        ),
      }),
    )
    .output(v.object({})),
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
      v.object({
        entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ tags: v.array(TagSchema) })])),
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
      v.object({
        abilities: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('A single ability, as a name.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          v.description('The set of abilities your account has.'),
        ),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'include[]': v.optional(v.literal('services')),
        'service_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        filter: v.optional(v.picklist(['full_page_addon', 'incident_show_addon'])),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ addons: v.array(AddonReferenceSchema) })])),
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
    .input(v.object({ addon: AddonSchema }))
    .output(v.object({ addon: AddonReferenceSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ addon: AddonSchema })),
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
    .input(v.object({ id: v.string(), addon: AddonSchema }))
    .output(v.object({ addon: AddonSchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'service_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(
      v.object({
        alert_grouping_settings: v.pipe(
          v.array(AlertGroupingSettingSchema),
          v.description('The list of alert grouping settings your account has.'),
        ),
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
    .input(v.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(v.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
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
    .input(v.object({ id: v.string(), alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(v.object({ alert_grouping_setting: AlertGroupingSettingSchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.intersect([
        v.partial(
          v.object({
            data: v.array(
              v.partial(
                v.object({
                  mean_assignment_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
                    ),
                  ),
                  mean_engaged_seconds: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
                    ),
                  ),
                  mean_engaged_user_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
                    ),
                  ),
                  mean_seconds_to_engage: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
                    ),
                  ),
                  mean_seconds_to_first_ack: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Mean time between the start of an incident, and the first responder to acknowledge.',
                    ),
                  ),
                  mean_seconds_to_mobilize: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
                    ),
                  ),
                  mean_seconds_to_resolve: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Mean time from when an incident was triggered until it was resolved.',
                    ),
                  ),
                  mean_user_defined_engaged_seconds: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                    ),
                  ),
                  p50_seconds_to_first_ack: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Median time between the start of an incident, and the first responder to acknowledge.',
                    ),
                  ),
                  p50_seconds_to_resolve: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Median time from when an incident was triggered until it was resolved.',
                    ),
                  ),
                  p75_seconds_to_first_ack: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '75th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                    ),
                  ),
                  p75_seconds_to_resolve: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '75th percentile for the time when an incident was triggered until it was resolved.',
                    ),
                  ),
                  p90_seconds_to_first_ack: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '90th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                    ),
                  ),
                  p90_seconds_to_resolve: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '90th percentile for the time when an incident was triggered until it was resolved.',
                    ),
                  ),
                  p95_seconds_to_first_ack: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '95th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                    ),
                  ),
                  p95_seconds_to_resolve: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '95th percentile for the time when an incident was triggered until it was resolved.',
                    ),
                  ),
                  range_start: v.pipe(
                    v.string(),
                    v.description(
                      'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
                    ),
                  ),
                  service_id: v.pipe(
                    v.string(),
                    v.description(
                      'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
                    ),
                  ),
                  service_name: v.pipe(
                    v.string(),
                    v.description(
                      'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
                    ),
                  ),
                  team_id: v.pipe(
                    v.string(),
                    v.description(
                      'ID of the team to which the incident was assigned. Not included when aggregating by all.',
                    ),
                  ),
                  team_name: v.pipe(
                    v.string(),
                    v.description(
                      'Name of the team to which the incident was assigned. Not included when aggregating by all.',
                    ),
                  ),
                  total_business_hour_interruptions: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
                    ),
                  ),
                  total_engaged_seconds: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
                    ),
                  ),
                  total_escalation_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
                    ),
                  ),
                  total_incident_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total number of incidents that were created.'),
                  ),
                  total_incidents_acknowledged: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
                    ),
                  ),
                  total_incidents_auto_resolved: v.pipe(
                    v.any(),
                    v.description(
                      'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
                    ),
                  ),
                  total_incidents_manual_escalated: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total count of incidents that were manually escalated.'),
                  ),
                  total_incidents_reassigned: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total count of incidents that were reassigned.'),
                  ),
                  total_incidents_timeout_escalated: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The total count of incidents that were escalated due to timeouts.',
                    ),
                  ),
                  total_interruptions: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of unique interruptions.'),
                  ),
                  total_notifications: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The total count of incident notifications sent via email, SMS, phone call and push.',
                    ),
                  ),
                  total_off_hour_interruptions: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
                    ),
                  ),
                  total_sleep_hour_interruptions: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
                    ),
                  ),
                  total_snoozed_seconds: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total number of seconds incidents were snoozed.'),
                  ),
                  total_user_defined_engaged_seconds: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                    ),
                  ),
                  up_time_pct: v.pipe(
                    v.number(),
                    v.description(
                      'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        AnalyticsModelSchema,
      ]),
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
      v.intersect([
        v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsEscalationPolicySchema) })),
        AnalyticsModelSchema,
      ]),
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
      v.intersect([
        v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsEscalationPolicySchema) })),
        AnalyticsModelSchema,
      ]),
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
      v.intersect([
        v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
        AnalyticsModelSchema,
      ]),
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
      v.intersect([
        v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
        AnalyticsModelSchema,
      ]),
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
      v.intersect([
        v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
        AnalyticsModelSchema,
      ]),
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
      v.intersect([
        v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
        AnalyticsModelSchema,
      ]),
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
      v.intersect([
        v.partial(
          v.object({
            data: v.array(
              v.partial(
                v.object({
                  feature_id: v.pipe(
                    v.string(),
                    v.description('Which feature of PD Advance was used.'),
                  ),
                  total_credits_used: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('How many credits were used by this feature.'),
                  ),
                  total_use_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('How many times this feature was used.'),
                  ),
                  total_proactive_credits_used: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'How many of the credits used were initiated by PD Advance rather than a user.',
                    ),
                  ),
                  total_proactive_use_count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'How many times this feature was initiated by PD Advance rather than a user.',
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        AnalyticsPdAdvanceUsageFilterSchema,
      ]),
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
      v.intersect([
        v.partial(v.object({ data: v.array(AnalyticsResponderMetricsSchema) })),
        AnalyticsResponderFilterSchema,
      ]),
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
      v.intersect([
        v.partial(v.object({ data: v.array(AnalyticsResponderMetricsSchema) })),
        AnalyticsResponderFilterSchema,
      ]),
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
      v.partial(
        v.object({
          data: v.array(AnalyticsUserMetricsSchema),
          filters: v.partial(
            v.object({
              created_at_start: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The start of the date range used for filtering'),
              ),
              created_at_end: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The end of the date range used for filtering'),
              ),
              team_ids: v.pipe(
                v.array(v.string()),
                v.description('The team IDs used for filtering'),
              ),
            }),
          ),
          time_zone: v.pipe(v.string(), v.description('The time zone used for the results')),
        }),
      ),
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
      v.partial(
        v.object({
          filters: v.pipe(
            v.partial(
              v.object({
                created_at_start: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
                  ),
                  v.metadata({ examples: ['2023-05-01T00:00:00-04:00'] }),
                ),
                created_at_end: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  ),
                  v.metadata({ examples: ['2023-06-01T00:00:00-04:00'] }),
                ),
                updated_after: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
                  ),
                ),
                urgency: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  ),
                  v.metadata({ examples: ['high'] }),
                ),
                major: v.pipe(
                  v.boolean(),
                  v.description(
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                team_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  ),
                  v.metadata({ examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']] }),
                ),
                service_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of service IDs. Only results related to these services will be returned.',
                  ),
                  v.metadata({ examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']] }),
                ),
                priority_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The priority_ids filter applied to the results.'),
                  v.metadata({ examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']] }),
                ),
                priority_names: v.pipe(
                  v.array(v.string()),
                  v.description('The priority_names filter applied to the results.'),
                  v.metadata({ examples: [['P1', 'P2', 'P3']] }),
                ),
                incident_type_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  ),
                  v.metadata({ examples: [['PIJ90N7', 'PKL73Z2']] }),
                ),
              }),
            ),
            v.description(
              'Filters the result, only show incidents that match the conditions passed in the filter.',
            ),
          ),
          starting_after: v.pipe(
            v.string(),
            v.description(
              'A cursor to indicate the reference point that the results should follow',
            ),
          ),
          ending_before: v.pipe(
            v.string(),
            v.description(
              'A cursor to indicate the reference point that the results should precede',
            ),
          ),
          order: v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
            ),
          ),
          order_by: v.pipe(
            v.picklist(['created_at', 'seconds_to_resolve']),
            v.description("The column to use for ordering the results. Defaults to 'created_at'."),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)),
            v.description(
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            ),
            v.metadata({ examples: [20] }),
          ),
          time_zone: v.pipe(
            v.string(),
            v.description('The time zone to use for the results.'),
            v.metadata({ examples: ['Etc/UTC'] }),
          ),
        }),
      ),
    )
    .output(
      v.object({
        first: v.pipe(
          v.string(),
          v.description('Cursor to identify the first object in the response.'),
        ),
        last: v.pipe(
          v.string(),
          v.description('Cursor to identify the last object in the response.'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of results to include in the batch.'),
        ),
        more: v.pipe(
          v.boolean(),
          v.description('Indicates if there are more resources available than were returned.'),
        ),
        order: v.pipe(
          v.picklist(['asc', 'desc']),
          v.description(
            'The order in which the results were sorted;  asc for ascending, desc for descending.',
          ),
        ),
        order_by: v.pipe(
          v.picklist(['created_at', 'seconds_to_resolve', 'updated_at']),
          v.description('The column that was used for ordering the results.'),
        ),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                created_at_start: v.pipe(
                  v.string(),
                  v.description(
                    'The lower boundary for the created_at range filter applied to the results.',
                  ),
                ),
                created_at_end: v.pipe(
                  v.string(),
                  v.description(
                    'The upper boundary for the created_at range filter applied to the results.',
                  ),
                ),
                urgency: v.pipe(
                  v.picklist(['high', 'low']),
                  v.description('The urgency filter applied to the results.'),
                ),
                major: v.pipe(
                  v.boolean(),
                  v.description(
                    'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
                  ),
                ),
                team_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The team_ids filter applied to the results.'),
                ),
                service_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The service_ids filter applied to the results.'),
                ),
                priority_ids: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(5)),
                  v.description('The priority_ids filter applied to the results.'),
                ),
                priority_names: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(5)),
                  v.description('The priority_names filter applied to the results.'),
                ),
                incident_type_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The incident_type_ids filter applied to the results.'),
                ),
              }),
            ),
            v.description('A collection of filters that were applied to the results.'),
          ),
        ),
        time_zone: v.pipe(v.string(), v.description('The time zone that the results are in.')),
        data: v.array(AnalyticsRawIncidentSchema),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)),
            v.description(
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
            ),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.literal('requested_at'),
            v.description('The column to use for ordering the results.'),
          ),
        ),
        time_zone: v.optional(
          v.pipe(
            v.string(),
            v.description('The time zone to use for the results.'),
            v.metadata({ examples: ['Etc/UTC'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          incident_id: v.pipe(
            v.string(),
            v.description('The Incident ID passed into the request.'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to include in the batch.'),
          ),
          order: v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              'The order in which the results were sorted; asc for ascending, desc for descending.',
            ),
          ),
          order_by: v.pipe(
            v.literal('requested_at'),
            v.description('The column that was used for ordering the results.'),
          ),
          time_zone: v.pipe(v.string(), v.description('The time zone that the results are in.')),
          responses: v.array(AnalyticsRawIncidentResponsesSchema),
        }),
      ),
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
      v.object({
        responder_id: v.string(),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                created_at_start: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
                  ),
                  v.metadata({ examples: ['2023-05-01T00:00:00-04:00'] }),
                ),
                created_at_end: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                  ),
                  v.metadata({ examples: ['2023-06-01T00:00:00-04:00'] }),
                ),
                urgency: v.pipe(
                  v.string(),
                  v.description(
                    'Filters the result, showing only the incidents where urgency matches the filter value.',
                  ),
                  v.metadata({ examples: ['high'] }),
                ),
                major: v.pipe(
                  v.boolean(),
                  v.description(
                    'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                team_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                  ),
                  v.metadata({ examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']] }),
                ),
                service_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of service IDs. Only results related to these services will be returned.',
                  ),
                  v.metadata({ examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']] }),
                ),
                priority_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The priority_ids filter applied to the results.'),
                  v.metadata({ examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']] }),
                ),
                priority_names: v.pipe(
                  v.array(v.string()),
                  v.description('The priority_names filter applied to the results.'),
                  v.metadata({ examples: [['P1', 'P2', 'P3']] }),
                ),
                incident_type_ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                  ),
                  v.metadata({ examples: [['PIJ90N7', 'PKL73Z2']] }),
                ),
              }),
            ),
            v.description(
              'Filters the result, only show incidents that match the conditions passed in the filter.',
            ),
          ),
        ),
        starting_after: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A cursor to indicate the reference point that the results should follow',
            ),
          ),
        ),
        ending_before: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A cursor to indicate the reference point that the results should precede',
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
            ),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.literal('incident_created_at'),
            v.description(
              'The column to use for ordering the results. Defaults to `incident_created_at`.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)),
            v.description(
              'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        time_zone: v.optional(
          v.pipe(
            v.string(),
            v.description('The time zone to use for the results.'),
            v.metadata({ examples: ['Etc/UTC'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          first: v.pipe(
            v.string(),
            v.description('Cursor to identify the first object in the response.'),
          ),
          last: v.pipe(
            v.string(),
            v.description('Cursor to identify the last object in the response.'),
          ),
          responder_id: v.pipe(
            v.string(),
            v.description('The Responder ID passed into the request.'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to include in the batch.'),
          ),
          order: v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              'The order in which the results were sorted; asc for ascending, desc for descending.',
            ),
          ),
          order_by: v.pipe(
            v.literal('incident_created_at'),
            v.description('The column that was used for ordering the results.'),
          ),
          time_zone: v.pipe(v.string(), v.description('The time zone that the results are in.')),
          filters: v.pipe(
            v.partial(
              v.object({
                created_at_start: v.pipe(
                  v.string(),
                  v.description(
                    'The lower boundary for the created_at range filter applied to the results.',
                  ),
                ),
                created_at_end: v.pipe(
                  v.string(),
                  v.description(
                    'The upper boundary for the created_at range filter applied to the results.',
                  ),
                ),
                urgency: v.pipe(
                  v.picklist(['high', 'low']),
                  v.description('The urgency filter applied to the results.'),
                ),
                major: v.pipe(
                  v.boolean(),
                  v.description(
                    'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
                  ),
                ),
                team_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The team_ids filter applied to the results.'),
                ),
                service_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The service_ids filter applied to the results.'),
                ),
                priority_ids: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(5)),
                  v.description('The priority_ids filter applied to the results.'),
                ),
                priority_names: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(5)),
                  v.description('The priority_names filter applied to the results.'),
                ),
                incident_type_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The incident_type_ids filter applied to the results.'),
                ),
              }),
            ),
            v.description('A collection of filters that were applied to the results.'),
          ),
          data: v.array(AnalyticsRawResponderIncidentsSchema),
        }),
      ),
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
      v.object({
        first: v.optional(
          v.pipe(v.string(), v.description('Cursor to identify the first object in the response.')),
        ),
        last: v.optional(
          v.pipe(v.string(), v.description('Cursor to identify the last object in the response.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to include in the batch.'),
          ),
        ),
        more: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if there are more resources available than were returned.'),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc']),
            v.description(
              'The order in which the results were sorted; asc for ascending, desc for descending.',
            ),
          ),
        ),
        order_by: v.pipe(
          v.optional(v.string(), 'name'),
          v.description('The column that was used for ordering the results.'),
        ),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                created_at_start: v.pipe(
                  v.string(),
                  v.description(
                    'The lower boundary for the created_at range filter applied to the results.',
                  ),
                ),
                created_at_end: v.pipe(
                  v.string(),
                  v.description(
                    'The upper boundary for the created_at range filter applied to the results.',
                  ),
                ),
                team_ids: v.pipe(
                  v.array(v.string()),
                  v.description('The team_ids filter applied to the results.'),
                ),
                roles: v.pipe(
                  v.array(v.string()),
                  v.description('The roles filter applied to the results.'),
                ),
              }),
            ),
            v.description('A collection of filters that were applied to the results.'),
          ),
        ),
        time_zone: v.optional(
          v.pipe(v.string(), v.description('The time zone that the results are in.')),
        ),
        data: v.optional(v.array(AnalyticsRawUserSchema)),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
        'root_resource_types[]': v.optional(
          v.pipe(
            v.picklist([
              'users',
              'teams',
              'schedules',
              'escalation_policies',
              'services',
              'ip_allow_lists',
            ]),
            v.metadata({ examples: ['users'] }),
          ),
        ),
        actor_type: v.optional(
          v.pipe(
            v.picklist(['user_reference', 'api_key_reference', 'app_reference']),
            v.metadata({ examples: ['user_reference'] }),
          ),
        ),
        actor_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P123456'] }))),
        method_type: v.optional(
          v.pipe(
            v.picklist(['browser', 'oauth', 'api_token', 'identity_provider', 'other']),
            v.description(
              'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
            ),
          ),
        ),
        method_truncated_token: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3xyz'] }))),
        'actions[]': v.optional(
          v.pipe(
            v.picklist(['create', 'update', 'delete']),
            v.description('The action executed on the aggregate\n'),
          ),
        ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        runner_id: v.optional(v.string()),
        classification: v.optional(AutomationActionsActionClassificationEnumSchema),
        team_id: v.optional(v.string()),
        service_id: v.optional(v.string()),
        action_type: v.optional(
          v.pipe(
            v.picklist(['script', 'process_automation']),
            v.metadata({ examples: ['process_automation'] }),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        v.object({
          actions: v.array(
            v.union([
              v.intersect([
                AutomationActionsScriptActionSchema,
                v.object({ action_type: v.literal('script') }),
              ]),
              v.intersect([
                AutomationActionsProcessAutomationJobActionSchema,
                v.object({ action_type: v.literal('process_automation') }),
              ]),
            ]),
          ),
        }),
        v.partial(v.object({ privileges: AutomationActionsUserPermissionsSchema })),
        CursorPaginationSchema,
      ]),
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
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionPostBodySchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionPostBodySchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
        ]),
      }),
    )
    .output(
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionWithTeamsSchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionWithTeamsSchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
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
      v.object({
        id: v.string(),
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionPutBodySchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionPutBodySchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
        ]),
      }),
    )
    .output(
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionWithTeamsSchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        invocation: v.object({
          metadata: v.object({ incident_id: v.string(), alert_id: v.optional(v.string()) }),
        }),
      }),
    )
    .output(
      v.object({ invocation: v.intersect([AutomationActionsInvocationSchema, v.object({})]) }),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ services: v.array(ServiceReferenceSchema) }))),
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
    .input(v.object({ id: v.string(), service: ServiceReferenceSchema }))
    .output(v.object({ service: ServiceReferenceSchema })),
  getAutomationActionsActionsIdServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/services/{service_id}',
      tags: ['Automation Actions'],
      summary: 'Get the details of an Automation Action / service relation',
      description: 'Gets the details of a Automation Action / service relation',
      successDescription: 'Service reference',
    })
    .input(v.object({ id: v.string(), service_id: v.string() }))
    .output(v.partial(v.object({ service: ServiceReferenceSchema }))),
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
    .input(v.object({ id: v.string(), service_id: v.string() })),
  getAutomationActionsActionsIdTeams: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/teams',
      tags: ['Automation Actions'],
      summary: 'Get all team references associated with an Automation Action',
      description: 'Gets all team references associated with an Automation Action',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ teams: v.array(TeamReferenceSchema) }))),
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
    .input(v.object({ id: v.string(), team: TeamReferenceSchema }))
    .output(v.object({ team: TeamReferenceSchema })),
  getAutomationActionsActionsIdTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/teams/{team_id}',
      tags: ['Automation Actions'],
      summary: 'Get the details of an Automation Action / team relation',
      description: 'Gets the details of an Automation Action / team relation',
    })
    .input(v.object({ id: v.string(), team_id: v.string() }))
    .output(v.partial(v.object({ team: TeamReferenceSchema }))),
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
    .input(v.object({ id: v.string(), team_id: v.string() })),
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
      v.object({
        invocation_state: v.optional(
          v.pipe(
            v.picklist([
              'prepared',
              'created',
              'sent',
              'queued',
              'running',
              'aborted',
              'completed',
              'error',
              'unknown',
            ]),
            v.description(
              'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
            ),
            v.metadata({ examples: ['sent'] }),
          ),
        ),
        not_invocation_state: v.optional(AutomationActionsInvocationStateSchemaParamsSchema),
        incident_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] }))),
        action_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })),
        ),
      }),
    )
    .output(
      v.object({
        invocations: v.pipe(
          v.array(AutomationActionsInvocationSchema),
          v.description(
            'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
          ),
        ),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ invocation: AutomationActionsInvocationSchema })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        'include[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.literal('associated_actions'),
                v.metadata({ examples: ['associated_actions'] }),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        v.partial(v.object({ runners: v.array(AutomationActionsRunnerSchema) })),
        v.partial(v.object({ privileges: AutomationActionsUserPermissionsSchema })),
        CursorPaginationSchema,
      ]),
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
      v.object({
        runner: v.union([
          v.intersect([
            AutomationActionsRunnerSidecarPostBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerSidecarPostBody') }),
          ]),
          v.intersect([
            AutomationActionsRunnerRunbookPostBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerRunbookPostBody') }),
          ]),
        ]),
      }),
    )
    .output(
      v.object({
        runner: v.intersect([
          AutomationActionsRunnerSchema,
          v.partial(
            v.object({
              secret: v.pipe(
                v.string(),
                v.description('Secret used for authentication of sidecar runner_types'),
              ),
            }),
          ),
        ]),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ runner: AutomationActionsRunnerSchema })),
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
      v.object({
        id: v.string(),
        runner: v.union([
          v.intersect([
            AutomationActionsRunnerSidecarBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerSidecarBody') }),
          ]),
          v.intersect([
            AutomationActionsRunnerRunbookBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerRunbookBody') }),
          ]),
        ]),
      }),
    )
    .output(v.object({ runner: AutomationActionsRunnerSchema })),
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
    .input(v.object({ id: v.string() })),
  getAutomationActionsRunnersIdTeams: oc
    .route({
      method: 'GET',
      path: '/automation_actions/runners/{id}/teams',
      tags: ['Automation Actions'],
      summary: 'Get all team references associated with a runner',
      description: 'Gets all team references associated with a runner',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ teams: v.array(TeamReferenceSchema) }))),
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
    .input(v.object({ id: v.string(), team: TeamReferenceSchema }))
    .output(v.object({ team: TeamReferenceSchema })),
  getAutomationActionsRunnersIdTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/runners/{id}/teams/{team_id}',
      tags: ['Automation Actions'],
      summary: 'Get the details of a runner / team relation',
      description: 'Gets the details of a runner / team relation',
    })
    .input(v.object({ id: v.string(), team_id: v.string() }))
    .output(v.partial(v.object({ team: TeamReferenceSchema }))),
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
    .input(v.object({ id: v.string(), team_id: v.string() })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({ business_services: v.array(BusinessServiceSchema) }),
      ]),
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
      v.partial(
        v.object({
          business_service: v.pipe(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the Business Service.')),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the Business Service.'),
                ),
                point_of_contact: v.pipe(
                  v.string(),
                  v.description('The owner of the Business Service.'),
                ),
                team: v.pipe(
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('The Team ID')) })),
                  v.description('Reference to the team that owns the Business Service.'),
                ),
              }),
            ),
            v.description('The Business Service to be created'),
          ),
        }),
      ),
    )
    .output(v.object({ business_service: BusinessServiceSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ business_service: BusinessServiceSchema })),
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
      v.object({
        id: v.string(),
        business_service: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the Business Service.')),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the Business Service.'),
                ),
                point_of_contact: v.pipe(
                  v.string(),
                  v.description('The owner of the Business Service.'),
                ),
                team: v.pipe(
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('The team ID')) })),
                  v.description('Reference to the team that owns the Business Service.'),
                ),
              }),
            ),
            v.description('The Business Service to be created'),
          ),
        ),
      }),
    )
    .output(v.object({ business_service: BusinessServiceSchema })),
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
    .input(v.object({ id: v.string() })),
  postBusinessServicesIdAccountSubscription: oc
    .route({
      method: 'POST',
      path: '/business_services/{id}/account_subscription',
      tags: ['Business Services'],
      summary: 'Create Business Service Account Subscription',
      description:
        'Subscribe your Account to a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(v.object({ id: v.string() }))
    .output(v.object({ account_is_subscribed: v.boolean() })),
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
    .input(v.object({ id: v.string() })),
  getBusinessServicesIdSubscribers: oc
    .route({
      method: 'GET',
      path: '/business_services/{id}/subscribers',
      tags: ['Business Services'],
      summary: 'List Business Service Subscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Business Service.\n\n<!-- theme: warning -->\n> Users must be added through `POST /business_services/{id}/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ subscribers: v.array(NotificationSubscriberSchema) })),
        v.partial(
          v.object({
            account_id: v.pipe(
              v.string(),
              v.description('The ID of the account belonging to the subscriber entity'),
            ),
          }),
        ),
      ]),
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
      v.object({
        id: v.string(),
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.partial(v.object({ subscriptions: v.array(NotificationSubscriptionWithContextSchema) })),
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
      v.object({
        id: v.string(),
        'additional_fields[]': v.optional(
          v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
        ),
        'ids[]': v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
        v.partial(
          v.object({
            additional_fields: v.partial(
              v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
            ),
          }),
        ),
      ]),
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
      v.object({
        id: v.string(),
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        deleted_count: v.number(),
        unauthorized_count: v.number(),
        non_existent_count: v.number(),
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
    .input(v.object({ 'ids[]': v.optional(v.string()) }))
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ impactors: v.array(ImpactorSchema) })),
      ]),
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
      v.object({
        'additional_fields[]': v.optional(
          v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
        ),
        'ids[]': v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
        v.partial(
          v.object({
            additional_fields: v.partial(
              v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
            ),
          }),
        ),
      ]),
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
      v.partial(
        v.object({
          global_threshold: v.nullable(
            v.partial(v.object({ id: v.string(), order: v.pipe(v.number(), v.integer()) })),
          ),
        }),
      ),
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
      v.pipe(
        v.object({
          global_threshold: v.object({
            id: v.pipe(v.string(), v.minCodePoints(1)),
            order: v.number(),
          }),
        }),
        v.description(''),
      ),
    )
    .output(
      v.pipe(
        v.object({ global_threshold: v.object({ id: v.string(), order: v.number() }) }),
        v.description(''),
      ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'integration_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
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
      }),
    )
    .output(v.partial(v.object({ change_events: v.array(ChangeEventSchema) }))),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ change_event: ChangeEventSchema }))),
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
    .input(v.object({ id: v.string(), change_event: ChangeEventSchema }))
    .output(v.partial(v.object({ change_event: ChangeEventSchema }))),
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
      v.partial(
        v.object({
          integrations: v.pipe(
            v.array(ServiceNowIntegrationSchema),
            v.description('The list of ServiceNow enrichment integrations.'),
          ),
        }),
      ),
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the integration.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('An optional description of the integration.'),
          ),
        ),
        cmdb_tables: v.pipe(
          v.pipe(v.array(ServiceNowTableInputSchema), v.minLength(1), v.maxLength(8)),
          v.description(
            'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ integration: ServiceNowIntegrationSchema }))),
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
    .input(v.object({ integration_id: v.string() }))
    .output(v.partial(v.object({ integration: ServiceNowIntegrationSchema }))),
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
    .input(v.object({ integration_id: v.string() })),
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
    .input(v.object({ integration_id: v.string(), cmdb_table: ServiceNowTableInputSchema }))
    .output(v.partial(v.object({ cmdb_table: ServiceNowTableSchema }))),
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
      v.object({
        integration_id: v.string(),
        table_id: v.string(),
        cmdb_table: ServiceNowTableInputSchema,
      }),
    )
    .output(v.partial(v.object({ cmdb_table: ServiceNowTableSchema }))),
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
    .input(v.object({ integration_id: v.string(), table_id: v.string() })),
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
    .input(v.object({ integration_id: v.string(), table_id: v.string() }))
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('The outcome of the enable operation.')),
          message: v.pipe(
            v.string(),
            v.description('A human-readable message describing the result.'),
          ),
        }),
      ),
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
    .input(v.object({ integration_id: v.string(), table_id: v.string() }))
    .output(
      v.partial(
        v.object({
          enrichment_data: v.pipe(
            v.array(v.record(v.string(), v.string())),
            v.description(
              'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
            ),
          ),
        }),
      ),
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
    .input(v.object({ credentials: ServiceNowCredentialsInputSchema }))
    .output(v.partial(v.object({ credentials: ServiceNowCredentialsSchema }))),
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
    .input(v.object({ credentials_id: v.string() }))
    .output(v.partial(v.object({ credentials: ServiceNowCredentialsSchema }))),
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
    .input(v.object({ credentials_id: v.string(), credentials: ServiceNowCredentialsSchema }))
    .output(v.partial(v.object({ credentials: ServiceNowCredentialsSchema }))),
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
    .input(v.object({ credentials_id: v.string() })),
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
      v.object({
        schema_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the enrichment schema to query.'),
        ),
        query: v.pipe(
          v.pipe(
            v.array(
              v.object({
                field: v.pipe(v.string(), v.description('The query field name.')),
                value: v.pipe(v.string(), v.description('The value to match for this field.')),
              }),
            ),
            v.minLength(1),
            v.maxLength(3),
          ),
          v.description(
            'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          records: v.pipe(
            v.array(EnrichmentRecordSchema),
            v.description('The enrichment records matching the query.'),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          schemas: v.pipe(
            v.array(EnrichmentSchemaSchema),
            v.description('The list of enrichment schemas.'),
          ),
        }),
      ),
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
      v.object({
        filename: v.optional(v.string()),
        integration_type: v.optional(
          v.pipe(
            v.literal('CSV'),
            v.description(
              'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('Display name of the enrichment schema.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('Description of this set of enrichment data.'),
          ),
        ),
        fields: v.pipe(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description(
                    'The name of the field. Must be unique within the schema (case-insensitive).',
                  ),
                ),
                type: v.pipe(
                  v.picklist(['query', 'enriched']),
                  v.description(
                    'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
                  ),
                ),
              }),
            ),
            v.minLength(2),
            v.maxLength(25),
          ),
          v.description(
            'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ schema: EnrichmentSchemaSchema }))),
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
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ schema: EnrichmentSchemaSchema }))),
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
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        schema: v.partial(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Display name of the enrichment schema.'),
            ),
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2048)),
              v.description('Description of this set of enrichment data.'),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ schema: EnrichmentSchemaSchema }))),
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
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ schema: EnrichmentSchemaSchema }))),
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
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          schema_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The schema the records belong to.'),
          ),
          records: v.pipe(
            v.array(EnrichmentRecordSchema),
            v.description('The page of enrichment records.'),
          ),
          next_cursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for fetching the next page, or `null` if there are no more pages.',
            ),
          ),
        }),
      ),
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
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        filename: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          upload_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier for the CSV upload operation.'),
          ),
          schema_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The schema the CSV data is being uploaded to.'),
          ),
          filename: v.pipe(
            v.nullable(v.string()),
            v.description('Original filename of the uploaded CSV file.'),
          ),
          size_bytes: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Size of the uploaded file in bytes.'),
          ),
          status: v.pipe(v.string(), v.description('Status of the upload operation.')),
          accepted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Timestamp when the upload was accepted.'),
          ),
        }),
      ),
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
    .input(
      v.object({
        schema_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        record_id: v.string(),
      }),
    )
    .output(v.partial(v.object({ record: EnrichmentRecordSchema }))),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.optional(v.string()),
        'user_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'include[]': v.optional(
          v.picklist(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies']),
        ),
        sort_by: v.optional(v.optional(v.picklist(['name', 'name:asc', 'name:desc']), 'name')),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({ escalation_policies: v.array(EscalationPolicySchema) }),
      ]),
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
    .input(v.object({ escalation_policy: EscalationPolicySchema }))
    .output(v.object({ escalation_policy: EscalationPolicySchema })),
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
      v.object({
        id: v.string(),
        'include[]': v.optional(
          v.picklist(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies']),
        ),
      }),
    )
    .output(v.object({ escalation_policy: EscalationPolicySchema })),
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
    .input(v.object({ id: v.string(), escalation_policy: EscalationPolicySchema }))
    .output(v.object({ escalation_policy: EscalationPolicySchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort_by: v.optional(
          v.optional(
            v.picklist([
              'name:asc',
              'name:desc',
              'routes:asc',
              'routes:desc',
              'created_at:asc',
              'created_at:desc',
            ]),
            'name:asc',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            orchestrations: v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('ID of the Orchestration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('The API show URL at which the object is accessible'),
                    v.metadata({ readOnly: true }),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the Orchestration.')),
                  description: v.pipe(
                    v.string(),
                    v.description("A description of this Orchestration's purpose."),
                  ),
                  team: v.pipe(
                    v.partial(
                      v.object({
                        id: v.string(),
                        type: v.pipe(
                          v.string(),
                          v.description('A string that determines the schema of the object'),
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
                      'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
                    ),
                  ),
                  routes: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of different Service Orchestration being routed to'),
                    v.metadata({ readOnly: true }),
                  ),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date the Orchestration was created at.'),
                    v.metadata({ readOnly: true }),
                  ),
                  created_by: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                        type: v.pipe(
                          v.string(),
                          v.description('A string that determines the schema of the object'),
                          v.metadata({ readOnly: true }),
                        ),
                        self: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description('The API show URL at which the object is accessible'),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                    ),
                    v.description('Reference to the user that has created the Orchestration.'),
                    v.metadata({ readOnly: true }),
                  ),
                  updated_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date the Orchestration was last updated.'),
                    v.metadata({ readOnly: true }),
                  ),
                  updated_by: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                        type: v.pipe(
                          v.string(),
                          v.description('A string that determines the schema of the object'),
                          v.metadata({ readOnly: true }),
                        ),
                        self: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description('The API show URL at which the object is accessible'),
                          v.metadata({ readOnly: true }),
                        ),
                      }),
                    ),
                    v.description('Reference to the user that has updated the Orchestration last.'),
                    v.metadata({ readOnly: true }),
                  ),
                  version: v.pipe(
                    v.string(),
                    v.description('Version of the Orchestration.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
            ),
          }),
        ),
      ]),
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
    .input(v.object({ orchestration: OrchestrationSchema }))
    .output(v.partial(v.object({ orchestration: OrchestrationSchema }))),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ orchestration: OrchestrationSchema }))),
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
    .input(v.object({ id: v.string(), orchestration: OrchestrationSchema }))
    .output(v.partial(v.object({ orchestration: OrchestrationSchema }))),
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
    .input(v.object({ id: v.string() })),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({ integrations: v.array(OrchestrationIntegrationSchema), total: v.unknown() }),
      ),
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
      v.object({
        id: v.string(),
        integration: v.object({
          label: v.pipe(v.string(), v.description('Name of the Integration.')),
        }),
      }),
    )
    .output(v.partial(v.object({ integration: OrchestrationIntegrationSchema }))),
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
    .input(v.object({ id: v.string(), integration_id: v.string() }))
    .output(v.partial(v.object({ integration: OrchestrationIntegrationSchema }))),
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
      v.object({
        id: v.string(),
        integration_id: v.string(),
        integration: v.object({
          label: v.pipe(v.string(), v.description('Name of the Integration.')),
        }),
      }),
    )
    .output(v.partial(v.object({ integration: OrchestrationIntegrationSchema }))),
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
    .input(v.object({ id: v.string(), integration_id: v.string() })),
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
      v.object({
        id: v.string(),
        source_id: v.pipe(
          v.string(),
          v.description(
            "The ID of the Event Orchestration you'll be moving the Integration away from",
          ),
        ),
        source_type: v.pipe(
          v.literal('orchestration'),
          v.description('The type of of the `source_id` object'),
        ),
        integration_id: v.pipe(
          v.string(),
          v.description("The ID of the Integration you'll be moving"),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ integrations: v.array(OrchestrationIntegrationSchema), total: v.unknown() }),
      ),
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
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        OrchestrationGlobalSchema,
        v.partial(
          v.object({
            warnings: v.array(
              v.union([
                OrchestrationWarningIneligibleSchema,
                OrchestrationWarningInvalidDataSchema,
              ]),
            ),
          }),
        ),
      ]),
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
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        OrchestrationRouterSchema,
        v.partial(
          v.object({
            warnings: v.pipe(
              v.array(v.union([OrchestrationWarningIneligibleSchema])),
              v.description(
                'List of applicable warnings messages for each rule using a feature not available on your account plan.',
              ),
            ),
          }),
        ),
      ]),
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
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        OrchestrationUnroutedSchema,
        v.partial(
          v.object({
            warnings: v.pipe(
              v.array(v.union([OrchestrationWarningIneligibleSchema])),
              v.description(
                'List of applicable warnings messages for each rule using a feature not available on your account plan.',
              ),
            ),
          }),
        ),
      ]),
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
      v.object({ service_id: v.string(), 'include[]': v.optional(v.literal('migrated_metadata')) }),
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
    .input(v.object({ service_id: v.string() }))
    .output(
      v.intersect([
        ServiceOrchestrationSchema,
        v.partial(
          v.object({
            warnings: v.array(
              v.union([
                OrchestrationWarningIneligibleSchema,
                OrchestrationWarningInvalidDataSchema,
              ]),
            ),
          }),
        ),
      ]),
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
    .input(v.object({ service_id: v.string() }))
    .output(
      v.partial(
        v.object({
          active: v.pipe(v.boolean(), v.description('The status of the service orchestration.')),
        }),
      ),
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
    .input(v.object({ service_id: v.string() }))
    .output(
      v.partial(
        v.object({
          active: v.pipe(v.boolean(), v.description('The status of the service orchestration.')),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          cache_variables: v.array(
            v.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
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
      v.object({
        id: v.string(),
        cache_variable: v.union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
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
    .input(v.object({ id: v.string(), cache_variable_id: v.string() }))
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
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
      v.object({
        id: v.string(),
        cache_variable_id: v.string(),
        cache_variable: v.union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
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
    .input(v.object({ id: v.string(), cache_variable_id: v.string() })),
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
    .input(v.object({ id: v.string(), cache_variable_id: v.string() }))
    .output(
      v.union([
        v.object({
          cache_variable_data: v.pipe(
            v.string(),
            v.description(
              'The string value to set on an external data cache variable configured with `data_type: string`.',
            ),
            v.metadata({ examples: ['Hello World!'] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.object({
          cache_variable_data: v.pipe(
            v.number(),
            v.description(
              'The number value to set on an external data cache variable configured with `data_type: number`.',
            ),
            v.metadata({ examples: [45.678] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.object({
          cache_variable_data: v.pipe(
            v.boolean(),
            v.description(
              'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
            ),
            v.metadata({ examples: [true] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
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
    .input(v.object({ id: v.string(), cache_variable_id: v.string() })),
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
    .input(v.object({ id: v.string(), cache_variable_id: v.string() })),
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
    .input(v.object({ service_id: v.string() }))
    .output(
      v.partial(
        v.object({
          cache_variables: v.array(
            v.union([
              OrchestrationCacheVariableRecentValueSchema,
              OrchestrationCacheVariableTriggerEventCountSchema,
              OrchestrationCacheVariableExternalDataSchema,
            ]),
          ),
        }),
      ),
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
      v.object({
        service_id: v.string(),
        cache_variable: v.union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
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
    .input(v.object({ service_id: v.string(), cache_variable_id: v.string() }))
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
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
      v.object({
        service_id: v.string(),
        cache_variable_id: v.string(),
        cache_variable: v.union([
          OrchestrationCacheVariableRecentValueSchema,
          OrchestrationCacheVariableTriggerEventCountSchema,
          OrchestrationCacheVariableExternalDataSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          cache_variable: v.union([
            OrchestrationCacheVariableRecentValueSchema,
            OrchestrationCacheVariableTriggerEventCountSchema,
            OrchestrationCacheVariableExternalDataSchema,
          ]),
        }),
      ),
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
    .input(v.object({ service_id: v.string(), cache_variable_id: v.string() })),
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
    .input(v.object({ service_id: v.string(), cache_variable_id: v.string() }))
    .output(
      v.union([
        v.object({
          cache_variable_data: v.pipe(
            v.string(),
            v.description(
              'The string value to set on an external data cache variable configured with `data_type: string`.',
            ),
            v.metadata({ examples: ['Hello World!'] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.object({
          cache_variable_data: v.pipe(
            v.number(),
            v.description(
              'The number value to set on an external data cache variable configured with `data_type: number`.',
            ),
            v.metadata({ examples: [45.678] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.object({
          cache_variable_data: v.pipe(
            v.boolean(),
            v.description(
              'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
            ),
            v.metadata({ examples: [true] }),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date/time the cache variable data was last updated.'),
              v.metadata({ readOnly: true }),
            ),
          ),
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
    .input(v.object({ service_id: v.string(), cache_variable_id: v.string() })),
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
    .input(v.object({ service_id: v.string(), cache_variable_id: v.string() })),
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
      v.object({
        id: v.string(),
        feature_name: v.literal('aiops'),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(v.partial(v.object({ enablement: FeatureEnablementSchema }))),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({ extension_schemas: v.array(ExtensionSchemaSchema) }),
      ]),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'include[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('privileges')),
          ),
        ),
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
    .input(v.object({ event_enrichment: EventEnrichmentSchema }))
    .output(v.partial(v.object({ event_enrichment: EventEnrichmentSchema }))),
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
    .input(v.partial(v.object({ default: v.nullable(EventEnrichmentReferenceSchema) })))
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
      v.object({
        id: v.string(),
        'include[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('privileges')),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ event_enrichment: EventEnrichmentSchema }))),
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
    .input(v.object({ id: v.string(), event_enrichment: EventEnrichmentSchema }))
    .output(v.partial(v.object({ event_enrichment: EventEnrichmentSchema }))),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        association_type: v.optional(v.picklist(['service', 'event_orchestration'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          associations: v.array(EventEnrichmentAssociationSchema),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          more: v.boolean(),
          total: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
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
    .input(v.object({ id: v.string(), associations: v.array(EventEnrichmentAssociationSchema) }))
    .output(v.partial(v.object({ status: v.literal('created') }))),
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
    .input(v.object({ id: v.string(), associations: v.array(EventEnrichmentAssociationSchema) }))
    .output(v.partial(v.object({ status: v.literal('ok') }))),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema }))),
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
    .input(v.object({ id: v.string(), orchestration_path: EventEnrichmentOrchestrationPathSchema }))
    .output(v.partial(v.object({ orchestration_path: EventEnrichmentOrchestrationPathSchema }))),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ extension_schema: ExtensionSchemaSchema })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.optional(v.string()),
        extension_object_id: v.optional(v.string()),
        extension_schema_id: v.optional(v.string()),
        'include[]': v.optional(v.picklist(['extension_objects', 'extension_schemas'])),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ extensions: v.array(ExtensionSchema) })])),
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
    .input(v.object({ extension: ExtensionSchema }))
    .output(v.object({ extension: ExtensionSchema })),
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
      v.object({
        id: v.string(),
        'include[]': v.optional(
          v.picklist(['extension_schemas', 'extension_objects', 'temporarily_disabled']),
        ),
      }),
    )
    .output(v.object({ extension: ExtensionSchema })),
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
    .input(v.object({ id: v.string(), extension: ExtensionSchema }))
    .output(v.object({ extension: ExtensionSchema })),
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
    .input(v.object({ id: v.string() })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ extension: ExtensionSchema })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.optional(v.string()),
        'include[]': v.optional(v.picklist(['steps', 'team'])),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({ incident_workflows: v.array(IncidentWorkflowSchema) }),
      ]),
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
    .input(v.object({ incident_workflow: IncidentWorkflowSchema }))
    .output(v.object({ incident_workflow: IncidentWorkflowSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ incident_workflow: IncidentWorkflowSchema })),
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
    .input(v.object({ id: v.string(), incident_workflow: IncidentWorkflowSchema }))
    .output(v.object({ incident_workflow: IncidentWorkflowSchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        incident_workflow_instance: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('An identifier to help differentiate between workflow executions.'),
              v.metadata({ examples: ['P3SNKQS'] }),
            ),
            incident: v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['Q1R2DLCB21K7NP'] })),
              type: v.optional(v.literal('incident_reference')),
            }),
          }),
        ),
      }),
    )
    .output(v.object({ incident_workflow_instance: IncidentWorkflowInstanceSchema })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        keyword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['slack'] }))),
      }),
    )
    .output(
      v.intersect([
        CursorPaginationSchema,
        v.partial(
          v.object({
            more: v.pipe(
              v.boolean(),
              v.description('Indicates if there are additional records to return'),
              v.metadata({ readOnly: true }),
            ),
            actions: v.array(IncidentWorkflowActionSchema),
          }),
        ),
      ]),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ action: IncidentWorkflowActionSchema }))),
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
      v.object({
        workflow_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] }))),
        incident_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] }))),
        service_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P4RG7YW'] }))),
        trigger_type: v.optional(v.picklist(['manual', 'conditional', 'incident_type'])),
        workflow_name_contains: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['High Priority'] })),
        ),
        is_disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort_by: v.optional(
          v.picklist([
            'workflow_id',
            'workflow_id asc',
            'workflow_id desc',
            'workflow_name',
            'workflow_name asc',
            'workflow_name desc',
          ]),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        CursorPaginationSchema,
        v.partial(
          v.object({
            more: v.pipe(
              v.boolean(),
              v.description('Indicates if there are additional records to return'),
              v.metadata({ readOnly: true }),
            ),
            triggers: v.array(IncidentWorkflowTriggerSchema),
          }),
        ),
      ]),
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
      v.object({
        trigger: v.intersect([
          v.unknown(),
          v.partial(
            v.object({
              type: v.literal('workflow_trigger'),
              trigger_type: v.picklist(['conditional', 'manual', 'incident_type']),
              condition: v.pipe(
                v.string(),
                v.description(
                  'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
                ),
              ),
              trigger_url: v.pipe(v.string(), v.url()),
              incident_types: v.pipe(
                v.array(v.string()),
                v.description(
                  'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
                ),
              ),
              workflow: v.pipe(
                v.partial(v.object({ id: v.string() })),
                v.description('Workflow to start when this trigger is invoked'),
              ),
              services: v.pipe(
                v.array(v.partial(v.object({ id: v.string() }))),
                v.description(
                  'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
                ),
              ),
              is_subscribed_to_all_services: v.pipe(
                v.boolean(),
                v.description('Indicates that the Trigger should be associated with All Services'),
              ),
              permissions: v.pipe(
                v.partial(
                  v.object({
                    restricted: v.pipe(
                      v.boolean(),
                      v.description(
                        'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                      ),
                    ),
                    team_id: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
                ),
              ),
              is_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(v.object({ trigger: IncidentWorkflowTriggerSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ trigger: IncidentWorkflowTriggerSchema }))),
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
      v.object({
        id: v.string(),
        trigger: v.intersect([
          v.unknown(),
          v.partial(
            v.object({
              type: v.literal('workflow_trigger'),
              trigger_type_name: v.pipe(
                v.string(),
                v.description('Human readable name for the trigger type'),
                v.metadata({ readOnly: true }),
              ),
              condition: v.pipe(
                v.string(),
                v.description(
                  'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
                ),
              ),
              services: v.pipe(
                v.array(v.partial(v.object({ id: v.string() }))),
                v.description(
                  'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
                ),
              ),
              is_subscribed_to_all_services: v.pipe(
                v.boolean(),
                v.description('Indicates that the Trigger should be associated with All Services'),
              ),
              permissions: v.pipe(
                v.partial(
                  v.object({
                    restricted: v.pipe(
                      v.boolean(),
                      v.description(
                        'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
                      ),
                    ),
                    team_id: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
                      ),
                    ),
                  }),
                ),
                v.description(
                  'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
                ),
              ),
              is_disabled: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
                ),
                v.metadata({ deprecated: true }),
              ),
              incident_types: v.pipe(
                v.array(v.string()),
                v.description(
                  'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
                ),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(v.object({ trigger: IncidentWorkflowTriggerSchema })),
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
    .input(v.object({ id: v.string() })),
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
    .input(v.object({ id: v.string(), service: v.partial(v.object({ id: v.string() })) }))
    .output(v.object({ trigger: IncidentWorkflowTriggerSchema })),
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
    .input(v.object({ trigger_id: v.string(), service_id: v.string() }))
    .output(v.object({ trigger: IncidentWorkflowTriggerSchema })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        date_range: v.optional(v.literal('all')),
        incident_key: v.optional(v.string()),
        'service_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'urgencies[]': v.optional(v.picklist(['high', 'low'])),
        time_zone: v.optional(v.string()),
        'statuses[]': v.optional(v.picklist(['triggered', 'acknowledged', 'resolved'])),
        sort_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(2),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'include[]': v.optional(
          v.picklist([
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
          ]),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ incidents: v.array(IncidentSchema) })])),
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
      v.object({
        incident: v.pipe(
          v.object({
            type: v.literal('incident'),
            title: v.pipe(
              v.string(),
              v.description(
                'A succinct description of the nature, symptoms, cause, or effect of the incident.',
              ),
            ),
            service: ServiceReferenceSchema,
            priority: v.optional(PriorityReferenceSchema),
            urgency: v.optional(
              v.pipe(v.picklist(['high', 'low']), v.description('The urgency of the incident')),
            ),
            body: v.optional(IncidentBodySchema),
            incident_key: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
                ),
              ),
            ),
            assignments: v.optional(
              v.pipe(
                v.array(v.partial(v.object({ assignee: UserReferenceSchema }))),
                v.description(
                  'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
                ),
              ),
            ),
            incident_type: v.optional(IncidentTypeReferenceSchema),
            escalation_policy: v.optional(EscalationPolicyReferenceSchema),
            conference_bridge: v.optional(ConferenceBridgeSchema),
          }),
          v.description('Details of the incident to be created.'),
        ),
      }),
    )
    .output(v.object({ incident: IncidentSchema })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        incidents: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('The id of the incident to update.')),
              type: v.pipe(
                v.picklist(['incident', 'incident_reference']),
                v.description('The incident type.'),
              ),
              status: v.optional(
                v.pipe(
                  v.picklist(['resolved', 'acknowledged', 'triggered']),
                  v.description(
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                  ),
                ),
              ),
              resolution: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                  ),
                ),
              ),
              title: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A succinct description of the nature, symptoms, cause, or effect of the incident.',
                  ),
                ),
              ),
              priority: v.optional(
                v.pipe(
                  v.union([
                    v.object({
                      id: v.pipe(v.string(), v.description('The ID of the priority.')),
                      name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The user-provided short name of the priority.'),
                        ),
                      ),
                      type: v.pipe(
                        v.picklist(['priority', 'priority_reference']),
                        v.description('The type of the reference.'),
                      ),
                    }),
                    v.pipe(
                      v.string(),
                      v.description(
                        'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                      ),
                    ),
                  ]),
                  v.description(
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                  ),
                ),
              ),
              escalation_level: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Escalate the incident to this level in the escalation policy.'),
                ),
              ),
              assignments: v.optional(
                v.pipe(
                  v.array(v.partial(v.object({ assignee: UserReferenceSchema }))),
                  v.description('Assign the incident to these assignees.'),
                ),
              ),
              incident_type: v.optional(IncidentTypeReferenceSchema),
              escalation_policy: v.optional(EscalationPolicyReferenceSchema),
              urgency: v.optional(
                v.pipe(v.picklist(['high', 'low']), v.description('The urgency of the incident.')),
              ),
              conference_bridge: v.optional(ConferenceBridgeSchema),
            }),
          ),
          v.description('An array of incidents, including the parameters to update.'),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ incidents: v.array(IncidentSchema) })])),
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
      v.object({
        id: v.string(),
        'include[]': v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(v.object({ incident: IncidentSchema })),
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
      v.object({
        id: v.string(),
        incident: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['incident', 'incident_reference']),
              v.description('The incident type.'),
            ),
            status: v.optional(
              v.pipe(
                v.picklist(['resolved', 'acknowledged', 'triggered']),
                v.description(
                  'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                ),
              ),
            ),
            priority: v.optional(
              v.pipe(
                v.union([
                  v.object({
                    id: v.pipe(v.string(), v.description('The ID of the priority.')),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The user-provided short name of the priority.'),
                      ),
                    ),
                    type: v.pipe(
                      v.picklist(['priority', 'priority_reference']),
                      v.description('The type of the reference.'),
                    ),
                  }),
                  v.pipe(
                    v.string(),
                    v.description(
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                    ),
                  ),
                ]),
                v.description(
                  'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                ),
              ),
            ),
            resolution: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                ),
              ),
            ),
            title: v.optional(v.pipe(v.string(), v.description('The new title of the incident.'))),
            escalation_level: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Escalate the incident to this level in the escalation policy.'),
              ),
            ),
            assignments: v.optional(
              v.pipe(
                v.array(v.partial(v.object({ assignee: UserReferenceSchema }))),
                v.description('Assign the incident to these assignees.'),
              ),
            ),
            incident_type: v.optional(IncidentTypeReferenceSchema),
            escalation_policy: v.optional(EscalationPolicyReferenceSchema),
            urgency: v.optional(
              v.pipe(v.picklist(['high', 'low']), v.description('The urgency of the incident.')),
            ),
            conference_bridge: v.optional(ConferenceBridgeSchema),
            service: v.optional(
              v.pipe(
                v.object({
                  id: v.pipe(v.string(), v.description('The ID of the service.')),
                  type: v.pipe(
                    v.literal('service_reference'),
                    v.description('The type of the reference.'),
                  ),
                }),
                v.description('Assign the incident to this service.'),
              ),
            ),
          }),
          v.description('The parameters of the incident to update.'),
        ),
      }),
    )
    .output(v.object({ incident: IncidentSchema })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        alert_key: v.optional(v.string()),
        'statuses[]': v.optional(v.picklist(['triggered', 'resolved'])),
        sort_by: v.optional(
          v.picklist([
            'created_at',
            'resolved_at',
            'created_at:asc',
            'created_at:desc',
            'resolved_at:asc',
            'resolved_at:desc',
          ]),
        ),
        'include[]': v.optional(v.picklist(['services', 'first_trigger_log_entries', 'incidents'])),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ alerts: v.array(AlertSchema) })])),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        alerts: v.pipe(
          v.array(AlertUpdateSchema),
          v.description('An array of alerts, including the parameters to update for each alert.'),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ alerts: v.array(AlertSchema) })])),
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
    .input(v.object({ id: v.string(), alert_id: v.string() }))
    .output(v.object({ alert: AlertSchema })),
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
    .input(v.object({ id: v.string(), alert_id: v.string(), alert: AlertUpdateSchema }))
    .output(v.object({ alert: AlertSchema })),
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
      v.object({
        id: v.string(),
        business_service_id: v.string(),
        relation: v.picklist(['impacted', 'not_impacted']),
      }),
    )
    .output(
      v.pipe(
        v.partial(v.object({ relation: v.picklist(['impacted', 'not_impacted']) })),
        v.description(''),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        CursorPaginationSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
      ]),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ custom_fields: v.array(CustomFieldsFieldValueSchema) })),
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
      v.object({ id: v.string(), custom_fields: v.array(CustomFieldsEditableFieldValueSchema) }),
    )
    .output(v.object({ custom_fields: v.array(CustomFieldsFieldValueSchema) })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        time_zone: v.optional(v.string()),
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
        is_overview: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'include[]': v.optional(v.picklist(['incidents', 'services', 'channels', 'teams'])),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({
          log_entries: v.array(
            v.union([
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
      ]),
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
      v.object({
        id: v.string(),
        source_incidents: v.pipe(
          v.array(IncidentReferenceSchema),
          v.description(
            'The source incidents that will be merged into the target incident and resolved.',
          ),
        ),
      }),
    )
    .output(v.object({ incident: IncidentReferenceSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ notes: v.array(IncidentNoteSchema) })),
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
      v.object({
        id: v.string(),
        note: v.object({ content: v.pipe(v.string(), v.description('The note content')) }),
      }),
    )
    .output(v.object({ note: IncidentNoteSchema })),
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
      v.object({
        id: v.string(),
        note_id: v.string(),
        note: v.object({ content: v.pipe(v.string(), v.description('The note content')) }),
      }),
    )
    .output(v.object({ note: IncidentNoteSchema })),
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
    .input(v.object({ id: v.string(), note_id: v.string() })),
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
      v.object({
        id: v.string(),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'additional_details[]': v.optional(v.literal('incident')),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            outlier_incident: v.pipe(
              v.partial(
                v.object({
                  incident: IncidentSchema,
                  incident_template: v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                      cluster_id: v.pipe(
                        v.string(),
                        v.description('The cluster the Incident Template pattern belongs to'),
                        v.metadata({ readOnly: true }),
                      ),
                      mined_text: v.pipe(
                        v.string(),
                        v.description('The Incident Template mined pattern text'),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                  ),
                }),
              ),
              v.description(
                'Outlier Incident information calculated over the same Service as the given Incident.',
              ),
            ),
          }),
        ),
        v.description(''),
      ),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(999),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            past_incidents: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    incident: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The globally unique identifier of the incident'),
                          ),
                          created_at: v.pipe(
                            v.string(),
                            v.description('The date/time the incident was first triggered'),
                          ),
                          self: v.pipe(
                            v.string(),
                            v.description('The URL at which the object is accessible'),
                          ),
                          title: v.pipe(
                            v.string(),
                            v.description(
                              'The description of the nature, symptoms, cause, or effect of the incident',
                            ),
                          ),
                        }),
                      ),
                      v.description('Incident model reference'),
                    ),
                    score: v.pipe(
                      v.number(),
                      v.description(
                        'The computed similarity score associated with the incident and parent incident ',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Aggregate of past incidents'),
            ),
            total: v.pipe(
              v.number(),
              v.description(
                'The total number of Past Incidents if the total parameter was set in the request',
              ),
            ),
            limit: v.pipe(v.number(), v.description('The maximum number of Incidents requested')),
          }),
        ),
        v.description(''),
      ),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          change_events: v.array(
            v.intersect([
              ChangeEventSchema,
              v.partial(
                v.object({
                  correlation_reason: v.partial(
                    v.object({
                      reason: v.pipe(
                        v.picklist(['most_recent', 'related_service', 'intelligent']),
                        v.description(
                          'The reason a change event was determined to be related to the given incident.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                  ),
                }),
              ),
            ]),
          ),
        }),
      ),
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
    .input(v.object({ id: v.string(), 'additional_details[]': v.optional(v.literal('incident')) }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            related_incidents: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    incident: IncidentSchema,
                    relationships: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            type: v.pipe(
                              v.picklist(['machine_learning_inferred', 'service_dependency']),
                              v.description(
                                'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
                              ),
                            ),
                            metadata: v.union([
                              RelatedIncidentMachineLearningRelationshipSchema,
                              RelatedIncidentServiceDependencyRelationshipSchema,
                            ]),
                          }),
                        ),
                      ),
                      v.description(
                        'A list of reasons for why the Incident is considered related.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('A list of Related Incidents and their relationships.'),
            ),
          }),
        ),
        v.description(''),
      ),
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
      v.object({
        id: v.string(),
        requester_id: v.pipe(v.string(), v.description('The user id of the requester.')),
        message: v.pipe(v.string(), v.description('The message sent with the responder request.')),
        responder_request_targets: v.pipe(
          v.any(),
          v.description('The array of targets the responder request is sent to.'),
        ),
      }),
    )
    .output(v.object({ responder_request: ResponderRequestSchema })),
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
      v.object({
        id: v.string(),
        requester_id: v.pipe(v.string(), v.description('The user id of the requester.')),
        responder_request_targets: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist(['user_reference', 'escalation_policy_reference']),
                v.description('The type of target (either a user or an escalation policy)'),
              ),
              id: v.pipe(v.string(), v.description('The id of the user or escalation policy')),
            }),
          ),
          v.description('The array of targets to cancel.'),
        ),
      }),
    )
    .output(
      v.object({
        responder_request_targets: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist(['user_reference', 'escalation_policy_reference']),
                v.description('The type of target (either a user or an escalation policy)'),
              ),
              id: v.pipe(v.string(), v.description('The id of the user or escalation policy')),
              result: v.pipe(
                v.picklist(['cancelled', 'joined', 'declined', 'not_found']),
                v.description('The result of the cancellation attempt'),
              ),
            }),
          ),
          v.description('The array of targets with their cancellation results.'),
        ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        cursor: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['started', 'in_review', 'completed'])),
          ),
        ),
        status_not: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['started', 'in_review', 'completed'])),
          ),
        ),
        status_not_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        has_open_action_items: v.optional(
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
        incident_reviews: v.array(IncidentReviewListItemSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results per page requested.'),
          ),
        ),
        more: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether more Post-Incident Reviews exist after this page.'),
          ),
        ),
        next_cursor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
            ),
          ),
        ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        cursor: v.optional(v.string()),
        assignee: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        assignee_not: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        assignee_not_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status_not: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status_not_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action_items: v.array(IncidentReviewActionItemSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results per page requested.'),
          ),
        ),
        more: v.optional(
          v.pipe(v.boolean(), v.description('Whether more action items exist after this page.')),
        ),
        next_cursor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
            ),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ incident_review: IncidentReviewSchema })),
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
      v.object({
        id: v.string(),
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title of the Post-Incident Review.'),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ incident_review: IncidentReviewSchema })),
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
      v.object({
        id: v.string(),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The updated title of the Post-Incident Review.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['started', 'in_review', 'completed']),
            v.description('The updated status of the Post-Incident Review.'),
          ),
        ),
      }),
    )
    .output(v.object({ incident_review: IncidentReviewSchema })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        action_items: v.array(IncidentReviewActionItemSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results per page requested.'),
          ),
        ),
        more: v.optional(
          v.pipe(v.boolean(), v.description('Whether more action items exist after this page.')),
        ),
        next_cursor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
            ),
          ),
        ),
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
      v.object({
        id: v.string(),
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title of the marker.'),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
            ),
          ),
        ),
        notes: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
          v.description(
            'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
          ),
        ),
      }),
    )
    .output(v.object({ marker: IncidentReviewMarkerSchema })),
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
      v.object({
        id: v.string(),
        format: v.optional(v.optional(v.picklist(['enhanced', 'raw']), 'enhanced')),
      }),
    )
    .output(
      v.object({
        scribe_transcripts: v.pipe(
          v.array(
            v.object({
              scribe_id: v.pipe(v.string(), v.description('The ID of the Scribe.')),
              format: v.pipe(
                v.picklist(['enhanced', 'raw']),
                v.description('The transcript format that `download_url` corresponds to.'),
              ),
              started_at: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The time the Scribe started.'),
                ),
              ),
              ended_at: v.optional(
                v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('The time the Scribe ended.'),
                ),
              ),
              download_url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
                ),
              ),
            }),
          ),
          v.description('The Scribe transcripts associated with the incident.'),
        ),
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
      v.object({
        id: v.string(),
        duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(604800)),
          v.description(
            'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
          ),
        ),
      }),
    )
    .output(v.object({ incident: IncidentSchema })),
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
      v.object({
        id: v.string(),
        message: v.pipe(v.string(), v.description('The message to be posted as a status update.')),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject to be sent for the custom html email status update. Required if sending custom html email.',
            ),
          ),
        ),
        html_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The html content to be sent for the custom html email status update. Required if sending custom html email.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ status_update: StatusUpdateSchema })),
  getIncidentsIdStatusUpdatesSubscribers: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/status_updates/subscribers',
      tags: ['Incidents'],
      summary: 'List Notification Subscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Incident.\n\n<!-- theme: warning -->\n> Users must be added through `POST /incident/{id}/status_updates/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ subscribers: v.array(NotificationSubscriberWithContextSchema) })),
        v.partial(
          v.object({
            account_id: v.pipe(
              v.string(),
              v.description('The ID of the account belonging to the subscriber entity'),
            ),
          }),
        ),
      ]),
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
      v.object({
        id: v.string(),
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.partial(v.object({ subscriptions: v.array(NotificationSubscriptionWithContextSchema) })),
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
      v.object({
        id: v.string(),
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        deleted_count: v.number(),
        unauthorized_count: v.number(),
        non_existent_count: v.number(),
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
      v.object({
        filter: v.optional(v.optional(v.picklist(['enabled', 'disabled', 'all']), 'enabled')),
      }),
    )
    .output(v.object({ incident_types: v.array(IncidentTypeSchema) })),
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
      v.object({
        incident_type: v.pipe(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
              ),
            ),
            display_name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
              ),
            ),
            parent_type: v.pipe(
              v.string(),
              v.description(
                'The parent type of the Incident Type. Either name or id of the parent type can be used.',
              ),
            ),
            enabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
                ),
              ),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the Incident Type.'),
              ),
            ),
          }),
          v.description('Details of the incident type to be created.'),
        ),
      }),
    )
    .output(v.object({ incident_type: IncidentTypeSchema })),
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
    .input(v.object({ type_id_or_name: v.string() }))
    .output(v.object({ incident_type: IncidentTypeSchema })),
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
      v.object({
        type_id_or_name: v.string(),
        incident_type: v.pipe(
          v.partial(
            v.object({
              display_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('The display name of the Incident Type.'),
              ),
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
                ),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the Incident Type.'),
              ),
            }),
          ),
          v.description('Details of the incident type to be created.'),
        ),
      }),
    )
    .output(v.object({ incident_type: IncidentTypeSchema })),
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
      v.object({
        type_id_or_name: v.string(),
        'include[]': v.optional(v.literal('field_options')),
      }),
    )
    .output(v.object({ fields: v.array(IncidentTypeCustomFieldWithOptionsSchema) })),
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
      v.object({
        type_id_or_name: v.string(),
        field: v.pipe(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The name of the custom field.'),
            ),
            display_name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The display name of the Incident Type.'),
            ),
            data_type: v.pipe(v.string(), v.description('The data type of the custom field.')),
            field_type: v.pipe(
              v.picklist([
                'single_value',
                'single_value_fixed',
                'multi_value',
                'multi_value_fixed',
              ]),
              v.description('The field type of the custom field.'),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the custom field.'),
              ),
            ),
            enabled: v.optional(
              v.pipe(v.boolean(), v.description('Whether the custom field is enabled.')),
            ),
            default_value: v.optional(
              v.pipe(v.string(), v.description('The default value of the custom field.')),
            ),
            field_options: v.optional(
              v.pipe(
                v.array(CustomFieldsFieldOptionSchema),
                v.description(
                  'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
                ),
              ),
            ),
          }),
          v.description('Details of the custom field to be created.'),
        ),
      }),
    )
    .output(v.object({ field: IncidentTypeCustomFieldsSchema })),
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
      v.object({
        type_id_or_name: v.string(),
        field_id: v.string(),
        'include[]': v.optional(v.literal('field_options')),
      }),
    )
    .output(v.object({ field: IncidentTypeCustomFieldWithOptionsSchema })),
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
      v.object({
        type_id_or_name: v.string(),
        field_id: v.string(),
        field: v.pipe(
          v.partial(
            v.object({
              display_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('The display name of the Incident Type.'),
              ),
              enabled: v.pipe(v.boolean(), v.description('Whether the Incident Type is enabled.')),
              default_value: v.pipe(
                v.string(),
                v.description('The default value of the custom field.'),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the custom field.'),
              ),
              field_options: v.pipe(
                v.array(CustomFieldsFieldOptionSchema),
                v.description(
                  'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
                ),
              ),
            }),
          ),
          v.description('Details of the custom field to be updated.'),
        ),
      }),
    )
    .output(v.object({ field: IncidentTypeCustomFieldWithOptionsSchema })),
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
    .input(v.object({ type_id_or_name: v.string(), field_id: v.string() })),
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
    .input(v.object({ type_id_or_name: v.string(), field_id: v.string() }))
    .output(v.object({ field_options: v.array(CustomFieldsFieldOptionSchema) })),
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
      v.object({
        type_id_or_name: v.string(),
        field_id: v.string(),
        field_option: v.pipe(
          v.object({
            data: v.object({
              data_type: v.pipe(
                v.string(),
                v.description('The data type of the Field Option for the Custom Field.'),
              ),
              value: v.pipe(
                v.string(),
                v.description('The value of the Field Option for the Custom Field.'),
              ),
            }),
          }),
          v.description('Details of the field option to be created.'),
        ),
      }),
    )
    .output(v.object({ field_option: CustomFieldsEditableFieldOptionSchema })),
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
      v.object({ type_id_or_name: v.string(), field_option_id: v.string(), field_id: v.string() }),
    )
    .output(v.object({ field_option: CustomFieldsEditableFieldOptionSchema })),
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
      v.object({
        type_id_or_name: v.string(),
        field_option_id: v.string(),
        field_id: v.string(),
        field_option: v.pipe(
          v.object({
            data: v.object({
              data_type: v.pipe(
                v.string(),
                v.description('The data type of the Field Option on the Custom Field.'),
              ),
              value: v.pipe(
                v.string(),
                v.description('The value of the Field Option on the Custom Field.'),
              ),
            }),
          }),
          v.description('Details of the field option on a custom field to be updated.'),
        ),
      }),
    )
    .output(v.object({ field_option: CustomFieldsEditableFieldOptionSchema })),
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
      v.object({ type_id_or_name: v.string(), field_option_id: v.string(), field_id: v.string() }),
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
    .input(v.object({ 'include[]': v.optional(v.literal('field_options')) }))
    .output(v.object({ fields: v.array(CustomFieldsFieldWithOptionsSchema) })),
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
    .input(v.object({ field: CustomFieldsFieldWithOptionsSchema }))
    .output(v.object({ field: CustomFieldsFieldWithOptionsSchema })),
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
    .input(v.object({ field_id: v.string(), 'include[]': v.optional(v.literal('field_options')) }))
    .output(v.object({ field: CustomFieldsFieldWithOptionsSchema })),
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
    .input(v.object({ field_id: v.string(), field: CustomFieldsEditableFieldSchema }))
    .output(v.object({ field: CustomFieldsFieldSchema })),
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
    .input(v.object({ field_id: v.string() })),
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
    .input(v.object({ field_id: v.string() }))
    .output(v.object({ field_options: v.array(CustomFieldsFieldOptionSchema) })),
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
    .input(v.object({ field_id: v.string(), field_option: CustomFieldsFieldOptionSchema }))
    .output(v.object({ field_option: CustomFieldsFieldOptionSchema })),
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
      v.object({
        field_id: v.string(),
        field_option_id: v.string(),
        field_option: CustomFieldsEditableFieldOptionSchema,
      }),
    )
    .output(v.object({ field_option: CustomFieldsFieldOptionSchema })),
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
    .input(v.object({ field_id: v.string(), field_option_id: v.string() })),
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
    .output(v.object({ ip_allow_lists: v.pipe(v.array(IpAllowListSchema), v.maxLength(1)) })),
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
    .input(v.object({ ip_allow_list: IpAllowListSchema }))
    .output(v.object({ ip_allow_list: IpAllowListSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ ip_allow_list: IpAllowListSchema })),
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
    .input(v.object({ id: v.string(), ip_allow_list: IpAllowListUpdateSchema }))
    .output(v.object({ ip_allow_list: IpAllowListSchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        v.partial(
          v.object({
            license_allocations: v.array(
              v.object({
                user: UserReferenceSchema,
                license: v.unknown(),
                allocated_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Indicates the date and time the License was allocated to the User',
                  ),
                ),
              }),
            ),
          }),
        ),
        PaginationSchema,
      ]),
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
    .output(v.partial(v.object({ licenses: v.array(LicenseWithCountsSchema) }))),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        time_zone: v.optional(v.string()),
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
        is_overview: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'include[]': v.optional(v.picklist(['incidents', 'services', 'channels', 'teams'])),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({
          log_entries: v.array(
            v.union([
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
      ]),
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
      v.object({
        id: v.string(),
        time_zone: v.optional(v.string()),
        'include[]': v.optional(v.picklist(['incidents', 'services', 'channels', 'teams'])),
      }),
    )
    .output(
      v.object({
        log_entry: v.union([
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
      v.object({
        id: v.string(),
        channel: v.pipe(
          v.object({
            details: v.pipe(v.string(), v.description('New channel details')),
            type: v.pipe(
              v.picklist(['web_trigger', 'mobile']),
              v.description('Channel type. Cannot be changed and must match the present value.'),
            ),
          }),
          v.description('The parameters to update.'),
        ),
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
      v.object({
        query: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'service_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'include[]': v.optional(v.picklist(['teams', 'services', 'users'])),
        filter: v.optional(v.picklist(['past', 'future', 'ongoing', 'open', 'all'])),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({ maintenance_windows: v.array(MaintenanceWindowSchema) }),
      ]),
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
    .input(v.object({ maintenance_window: MaintenanceWindowSchema }))
    .output(v.object({ maintenance_window: MaintenanceWindowSchema })),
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
      v.object({
        id: v.string(),
        'include[]': v.optional(v.picklist(['teams', 'services', 'users'])),
      }),
    )
    .output(v.object({ maintenance_window: MaintenanceWindowSchema })),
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
    .input(v.object({ id: v.string(), maintenance_window: MaintenanceWindowSchema }))
    .output(v.object({ maintenance_window: MaintenanceWindowSchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        time_zone: v.optional(v.string()),
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        filter: v.optional(
          v.picklist([
            'sms_notification',
            'email_notification',
            'phone_notification',
            'push_notification',
          ]),
        ),
        'include[]': v.optional(v.literal('users')),
      }),
    )
    .output(
      v.intersect([PaginationSchema, v.object({ notifications: v.array(NotificationSchema) })]),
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
    .input(v.object({ user_id: v.string(), type: v.picklist(['mobile', 'web']) }))
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) }))),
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
    .input(
      v.object({
        requested_at_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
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
      v.object({
        time_zone: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'include[]': v.optional(v.picklist(['escalation_policies', 'users', 'schedules'])),
        'user_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'escalation_policy_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'schedule_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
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
        earliest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ oncalls: v.array(OncallSchema) })])),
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
      v.object({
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
        service_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P123456'] }))),
        suspended_by: v.optional(v.picklist(['auto_pause', 'rules'])),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            paused_incident_reporting_alerts: v.pipe(
              v.partial(
                v.object({
                  since: v.pipe(
                    v.string(),
                    v.description(
                      'The start of the date range over which the report data is represented.',
                    ),
                  ),
                  until: v.pipe(
                    v.string(),
                    v.description(
                      'The end of the date range over which the report data is represented.',
                    ),
                  ),
                  triggered_after_pause_alerts: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The Alert ID')),
                          service_id: v.pipe(v.string(), v.description("The Alert's Service ID")),
                          created_at: v.pipe(
                            v.string(),
                            v.description('The date/time the Alert was created'),
                          ),
                        }),
                      ),
                    ),
                    v.description('An array of Alerts that were triggered after being paused.'),
                  ),
                  resolved_after_pause_alerts: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The Alert ID')),
                          service_id: v.pipe(v.string(), v.description("The Alert's Service ID")),
                          created_at: v.pipe(
                            v.string(),
                            v.description('The date/time the Alert was created'),
                          ),
                        }),
                      ),
                    ),
                    v.description('An array of Alerts that were resolved after being paused.'),
                  ),
                }),
              ),
              v.description(
                'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
              ),
            ),
          }),
        ),
        v.description(''),
      ),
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
      v.object({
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
        service_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['P123456'] }))),
        suspended_by: v.optional(v.picklist(['auto_pause', 'rules'])),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            paused_incident_reporting_counts: v.pipe(
              v.partial(
                v.object({
                  since: v.pipe(
                    v.string(),
                    v.description(
                      'The start of the date range over which the report data is represented.',
                    ),
                  ),
                  until: v.pipe(
                    v.string(),
                    v.description(
                      'The end of the date range over which the report data is represented.',
                    ),
                  ),
                  paused_count: v.pipe(
                    v.number(),
                    v.description('The total number of paused Alerts for the Account or Servce.'),
                  ),
                  triggered_after_pause_count: v.pipe(
                    v.number(),
                    v.description(
                      'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
                    ),
                  ),
                  resolved_after_pause_count: v.pipe(
                    v.number(),
                    v.description(
                      'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
                    ),
                  ),
                }),
              ),
              v.description(
                'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
              ),
            ),
          }),
        ),
        v.description(''),
      ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ priorities: v.array(PrioritySchema) })])),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([PaginationSchema, v.partial(v.object({ rulesets: v.array(RulesetSchema) }))]),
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
      v.object({
        ruleset: v.intersect([
          RulesetSchema,
          v.pipe(
            v.looseObject({}),
            v.check((input) => ['name'].every((key) => key in input)),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ ruleset: RulesetSchema }))),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ ruleset: RulesetSchema }))),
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
    .input(v.object({ id: v.string(), ruleset: RulesetSchema }))
    .output(v.partial(v.object({ ruleset: RulesetSchema }))),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            rules: v.pipe(
              v.array(EventRuleSchema),
              v.description('The paginated list of rules of the Ruleset.'),
            ),
          }),
        ),
      ]),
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
    .input(v.object({ id: v.string(), rule: EventRuleSchema }))
    .output(v.partial(v.object({ rule: EventRuleSchema }))),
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
    .input(v.object({ id: v.string(), rule_id: v.string() }))
    .output(v.partial(v.object({ rule: EventRuleSchema }))),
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
    .input(v.object({ id: v.string(), rule_id: v.string(), rule: v.optional(EventRuleSchema) }))
    .output(v.partial(v.object({ rule: EventRuleSchema }))),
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
    .input(v.object({ id: v.string(), rule_id: v.string() })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.optional(v.string()),
        'include[]': v.optional(
          v.picklist(['schedule_layers', 'overrides_subschedule', 'final_schedule']),
        ),
        time_zone: v.optional(v.string()),
        include_next_oncall_for_user: v.optional(v.string()),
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
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ schedules: v.array(ScheduleSchema) })])),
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
      v.object({
        overflow: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        schedule: ScheduleSchema,
      }),
    )
    .output(v.object({ schedule: ScheduleSchema })),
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
      v.object({
        id: v.string(),
        time_zone: v.optional(v.string()),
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
        overflow: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_next_oncall_for_user: v.optional(v.string()),
      }),
    )
    .output(v.object({ schedule: ScheduleSchema })),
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
      v.object({
        id: v.string(),
        overflow: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        schedule: ScheduleSchema,
      }),
    )
    .output(v.object({ schedule: ScheduleSchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.string(),
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        editable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        overflow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.object({ overrides: v.array(OverrideSchema) })),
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
    .input(v.object({ id: v.string(), overrides: v.optional(v.array(OverrideSchema)) }))
    .output(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              status: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'HTTP Status Code reflecting the result of creating this specific override, e.g. 201 for success, 400 for invalid parameters.',
                  ),
                ),
              ),
              errors: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'If present, an array of strings representing human-readable explanations for errors found.',
                  ),
                ),
              ),
              override: OverrideSchema,
            }),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(''),
      ),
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
    .input(v.object({ id: v.string(), override_id: v.string() })),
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
      v.object({
        id: v.string(),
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
    .output(v.object({ users: v.pipe(v.array(UserSchema), v.metadata({ readOnly: true })) })),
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
      v.object({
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
        overflow: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        schedule: ScheduleSchema,
      }),
    )
    .output(v.object({ schedule: ScheduleSchema })),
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
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the dependent service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the supporting service.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of all service dependencies to be created.'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the technical service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the technical service.',
                    ),
                  ),
                  id: v.string(),
                  type: v.string(),
                }),
              ),
            ),
            v.description("List of all the technical service's dependencies"),
          ),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the Business Service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the Business Service.',
                    ),
                  ),
                  id: v.string(),
                  type: v.string(),
                }),
              ),
            ),
            v.description("List of all the Business Service's dependencies."),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the dependent service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the supporting service.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of all service dependencies to be deleted.'),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the technical service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the technical service.',
                    ),
                  ),
                  id: v.string(),
                  type: v.string(),
                }),
              ),
            ),
            v.description("List of all the technical service's dependencies"),
          ),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          relationships: v.pipe(
            v.array(
              v.partial(
                v.object({
                  supporting_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that supports the technical service.',
                    ),
                  ),
                  dependent_service: v.pipe(
                    v.partial(v.object({ id: v.string(), type: v.string() })),
                    v.description(
                      'The reference to the service that is dependent on the technical service.',
                    ),
                  ),
                  id: v.string(),
                  type: v.string(),
                }),
              ),
            ),
            v.description("List of all the technical service's dependencies"),
          ),
        }),
      ),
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
      v.object({
        query: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        time_zone: v.optional(v.string()),
        sort_by: v.optional(v.optional(v.picklist(['name', 'name:asc', 'name:desc']), 'name')),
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
    .output(v.intersect([PaginationSchema, v.object({ services: v.array(ServiceSchema) })])),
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
    .input(v.object({ service: ServiceSchema }))
    .output(v.object({ service: ServiceSchema })),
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
    .output(v.object({ service: ServiceSchema })),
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
    .input(v.object({ id: v.string(), service: ServiceSchema }))
    .output(v.object({ service: ServiceSchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'integration_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ change_events: v.array(ChangeEventSchema) }))),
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
    .input(v.object({ id: v.string(), integration: IntegrationSchema }))
    .output(v.object({ integration: IntegrationSchema })),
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
      v.object({
        id: v.string(),
        integration_id: v.string(),
        'include[]': v.optional(v.picklist(['services', 'vendors'])),
      }),
    )
    .output(v.object({ integration: IntegrationSchema })),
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
    .input(v.object({ id: v.string(), integration_id: v.string(), integration: IntegrationSchema }))
    .output(v.object({ integration: IntegrationSchema })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ id: v.string(), rule: ServiceEventRuleSchema }))
    .output(v.partial(v.object({ rule: ServiceEventRuleSchema }))),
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
    .input(v.object({ id: v.string(), rule_id: v.string() }))
    .output(v.partial(v.object({ rule: ServiceEventRuleSchema }))),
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
      v.object({ id: v.string(), rule_id: v.string(), rule: v.optional(ServiceEventRuleSchema) }),
    )
    .output(v.partial(v.object({ rule: ServiceEventRuleSchema }))),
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
    .input(v.object({ id: v.string(), rule_id: v.string() })),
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
    .input(v.object({ 'include[]': v.optional(v.literal('field_options')) }))
    .output(v.partial(v.object({ fields: v.array(ServiceCustomFieldsFieldReadModelSchema) }))),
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
    .input(v.object({ field: ServiceCustomFieldsFieldCreateModelSchema }))
    .output(v.object({ field: ServiceCustomFieldsFieldReadModelSchema })),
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
    .input(v.object({ field_id: v.string(), 'include[]': v.optional(v.literal('field_options')) }))
    .output(v.partial(v.object({ field: ServiceCustomFieldsFieldReadModelSchema }))),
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
    .input(v.object({ field_id: v.string(), field: ServiceCustomFieldsFieldUpdateModelSchema }))
    .output(v.partial(v.object({ field: ServiceCustomFieldsFieldReadModelSchema }))),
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
    .input(v.object({ field_id: v.string() })),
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
    .input(v.object({ field_id: v.string() }))
    .output(
      v.partial(
        v.object({ field_options: v.array(ServiceCustomFieldsFieldOptionReadModelSchema) }),
      ),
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
      v.object({
        field_id: v.string(),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(v.partial(v.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema }))),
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
    .input(v.object({ field_id: v.string(), field_option_id: v.string() }))
    .output(v.partial(v.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema }))),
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
      v.object({
        field_id: v.string(),
        field_option_id: v.string(),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(v.partial(v.object({ field_option: ServiceCustomFieldsFieldOptionReadModelSchema }))),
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
    .input(v.object({ field_id: v.string(), field_option_id: v.string() })),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(v.object({ custom_fields: v.array(ServiceCustomFieldsFieldValueReadModelSchema) })),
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
      v.object({
        id: v.string(),
        custom_fields: v.array(ServiceCustomFieldsFieldValueUpdateModelSchema),
      }),
    )
    .output(v.object({ custom_fields: v.array(ServiceCustomFieldsFieldValueReadModelSchema) })),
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
      v.object({
        id: v.string(),
        feature_name: v.literal('aiops'),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(v.partial(v.object({ enablement: FeatureEnablementSchema }))),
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
    .input(v.object({ type: v.optional(v.picklist(['mobile', 'web'])) }))
    .output(
      v.object({
        session_configurations: v.array(
          v.object({
            type: v.pipe(
              v.picklist(['mobile', 'web']),
              v.description('The session configuration type (mobile or web)'),
              v.metadata({ examples: ['web'] }),
            ),
            absolute_session_ttl: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
              v.description('Absolute session time to live in seconds'),
              v.metadata({ examples: [3600] }),
            ),
            idle_session_ttl: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
              v.description('Idle session time to live in seconds'),
              v.metadata({ examples: [1800] }),
            ),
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
      v.object({
        type: v.picklist(['mobile', 'web']),
        session_configuration: v.object({
          absolute_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
            v.description('Absolute session time to live in seconds'),
            v.metadata({ examples: [3600] }),
          ),
          idle_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(15552000)),
            v.description('Idle session time to live in seconds'),
            v.metadata({ examples: [600] }),
          ),
        }),
      }),
    )
    .output(
      v.object({
        session_configurations: v.array(
          v.object({
            type: v.pipe(
              v.picklist(['mobile', 'web']),
              v.description('The session configuration type (mobile or web)'),
              v.metadata({ examples: ['web'] }),
            ),
            absolute_session_ttl: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
              v.description('Absolute session time to live in seconds'),
              v.metadata({ examples: [3600] }),
            ),
            idle_session_ttl: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
              v.description('Idle session time to live in seconds'),
              v.metadata({ examples: [1800] }),
            ),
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
    .input(v.object({ type: v.picklist(['mobile', 'web']) })),
  getStandards: oc
    .route({
      method: 'GET',
      path: '/standards',
      tags: ['Standards'],
      summary: 'List Standards',
      description: 'Get all standards of an account.\n\nScoped OAuth requires: `standards.read`\n',
    })
    .input(
      v.object({
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resource_type: v.optional(v.literal('technical_service')),
      }),
    )
    .output(v.partial(v.object({ standards: v.array(StandardSchema) }))),
  putStandardsId: oc
    .route({
      method: 'PUT',
      path: '/standards/{id}',
      tags: ['Standards'],
      summary: 'Update a standard',
      description: 'Updates a standard\n\nScoped OAuth requires: `standards.write`\n',
    })
    .input(v.object({ id: v.string() }))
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
      v.object({
        resource_type: v.literal('technical_services'),
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.partial(v.object({ resources: v.array(StandardAppliedSchema) }))),
  getStandardsScoresResourceTypeId: oc
    .route({
      method: 'GET',
      path: '/standards/scores/{resource_type}/{id}',
      tags: ['Standards'],
      summary: "List a resource's standards scores",
      description:
        'List standards applied to a specific resource\n\nScoped OAuth requires: `standards.read`\n',
    })
    .input(v.object({ id: v.string(), resource_type: v.literal('technical_services') }))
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
      v.intersect([
        CursorPaginationSchema,
        v.partial(v.object({ status_dashboards: v.array(StatusDashboardSchema) })),
      ]),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ status_dashboard: StatusDashboardSchema }))),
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
      v.object({
        id: v.string(),
        'additional_fields[]': v.optional(
          v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
        ),
      }),
    )
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
        v.partial(
          v.object({
            additional_fields: v.partial(
              v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
            ),
          }),
        ),
      ]),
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
    .input(v.object({ url_slug: v.string() }))
    .output(v.partial(v.object({ status_dashboard: StatusDashboardSchema }))),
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
      v.object({
        url_slug: v.string(),
        'additional_fields[]': v.optional(
          v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
        ),
      }),
    )
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
        v.partial(
          v.object({
            additional_fields: v.partial(
              v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
            ),
          }),
        ),
      ]),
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
      v.object({
        status_page_type: v.optional(v.picklist(['public', 'private', 'audience_specific'])),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ status_pages: v.array(StatusPageSchema) })),
      ]),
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
      v.object({
        id: v.string(),
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ impacts: v.array(StatusPageImpactSchema) })),
      ]),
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
    .input(v.object({ id: v.string(), impact_id: v.string() }))
    .output(v.partial(v.object({ impact: StatusPageImpactSchema }))),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ services: v.array(StatusPageServiceSchema) })),
      ]),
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
    .input(v.object({ id: v.string(), service_id: v.string() }))
    .output(v.partial(v.object({ service: StatusPageServiceSchema }))),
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
      v.object({
        id: v.string(),
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ severities: v.array(StatusPageSeveritySchema) })),
      ]),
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
    .input(v.object({ id: v.string(), severity_id: v.string() }))
    .output(v.partial(v.object({ severity: StatusPageSeveritySchema }))),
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
      v.object({
        id: v.string(),
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ statuses: v.array(StatusPageStatusSchema) })),
      ]),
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
    .input(v.object({ id: v.string(), status_id: v.string() }))
    .output(v.partial(v.object({ status: StatusPageStatusSchema }))),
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
      v.object({
        id: v.string(),
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        reviewed_status: v.optional(v.picklist(['approved', 'not_reviewed'])),
        'status[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ posts: v.array(StatusPagePostSchema) })),
      ]),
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
    .input(v.object({ id: v.string(), post: StatusPagePostPostRequestSchema }))
    .output(v.partial(v.object({ post: StatusPagePostSchema }))),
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
      v.object({
        id: v.string(),
        post_id: v.string(),
        'include[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('status_page_post_update')),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ post: StatusPagePostSchema }))),
  putStatusPagesIdPostsPostId: oc
    .route({
      method: 'PUT',
      path: '/status_pages/{id}/posts/{post_id}',
      tags: ['Status Pages'],
      summary: 'Update a Status Page Post',
      description:
        'Update a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    })
    .input(v.object({ id: v.string(), post_id: v.string(), post: StatusPagePostPutRequestSchema }))
    .output(v.partial(v.object({ post: StatusPagePostSchema }))),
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
    .input(v.object({ id: v.string(), post_id: v.string() })),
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
      v.object({
        id: v.string(),
        post_id: v.string(),
        reviewed_status: v.optional(v.picklist(['approved', 'not_reviewed'])),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ post_updates: v.array(StatusPagePostUpdateSchema) })),
      ]),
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
      v.object({
        id: v.string(),
        post_id: v.string(),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(v.partial(v.object({ post_update: StatusPagePostUpdateSchema }))),
  getStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/posts/{post_id}/post_updates/{post_update_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Post Update',
      description:
        'Get a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(v.object({ id: v.string(), post_id: v.string(), post_update_id: v.string() }))
    .output(v.partial(v.object({ post_update: StatusPagePostUpdateSchema }))),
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
      v.object({
        id: v.string(),
        post_id: v.string(),
        post_update_id: v.string(),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(v.partial(v.object({ post_update: StatusPagePostUpdateSchema }))),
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
    .input(v.object({ id: v.string(), post_id: v.string(), post_update_id: v.string() })),
  getStatusPagesIdPostsPostIdPostmortem: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/posts/{post_id}/postmortem',
      tags: ['Status Pages'],
      summary: 'Get a Post Postmortem',
      description:
        'Get a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(v.object({ id: v.string(), post_id: v.string() }))
    .output(v.partial(v.object({ postmortem: StatusPagePostmortemSchema }))),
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
      v.object({
        id: v.string(),
        post_id: v.string(),
        postmortem: StatusPagePostmortemRequestSchema,
      }),
    )
    .output(v.partial(v.object({ postmortem: StatusPagePostmortemSchema }))),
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
    .input(v.object({ id: v.string(), post_id: v.string() })),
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
      v.object({
        id: v.string(),
        status: v.optional(v.picklist(['active', 'pending', 'suspended'])),
        channel: v.optional(v.picklist(['webhook', 'email', 'slack'])),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ subscriptions: v.array(StatusPageSubscriptionSchema) })),
      ]),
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
      v.object({
        id: v.string(),
        subscription: v.pipe(
          v.object({
            channel: v.pipe(
              v.picklist(['webhook', 'email']),
              v.description('The channel of the Subscription.'),
            ),
            contact: v.pipe(
              v.string(),
              v.description("The subscriber's contact - email address or webhook URL."),
            ),
            status_page: v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('The id of the status page.')),
                type: v.pipe(
                  v.string(),
                  v.description('A string that determines the schema of the object.'),
                ),
              }),
              v.description('Status Page'),
            ),
            subscribable_object: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of the subscribed entity for a given subscription.'),
                  ),
                  type: v.pipe(
                    v.picklist(['status_page', 'status_page_service', 'status_page_post']),
                    v.description('The type of the subscribed entity for a given subscription.'),
                  ),
                }),
              ),
              v.description('The subscribed entity for a given subscription.'),
            ),
            type: v.pipe(
              v.string(),
              v.description('A string that determines the schema of the object.'),
            ),
          }),
          v.description('Request schema for creating a StatusPageSubscription.'),
        ),
      }),
    )
    .output(v.partial(v.object({ subscription: StatusPageSubscriptionSchema }))),
  getStatusPagesIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/subscriptions/{subscription_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Subscription',
      description:
        'Get a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(v.object({ id: v.string(), subscription_id: v.string() }))
    .output(v.partial(v.object({ subscription: StatusPageSubscriptionSchema }))),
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
    .input(v.object({ id: v.string(), subscription_id: v.string() })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        service_id: v.optional(v.string()),
        incident_id: v.optional(v.string()),
        type: v.optional(v.picklist(['runbook', 'service_profile', 'incident_playbook'])),
      }),
    )
    .output(v.object({ memories: v.array(SREMemorySchema) })),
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
      v.object({
        id: v.string(),
        memory: v.object({
          content: v.pipe(v.string(), v.description('The content of the SRE memory.')),
        }),
      }),
    )
    .output(v.object({ memory: SREMemorySchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.optional(v.string()),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ tags: v.array(TagSchema) })])),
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
    .input(v.object({ tag: TagSchema }))
    .output(v.object({ tag: TagSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ tag: TagSchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            users: v.array(EntityReferenceSchema),
            teams: v.array(EntityReferenceSchema),
            escalation_policies: v.array(EntityReferenceSchema),
          }),
        ),
      ]),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.optional(v.string()),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ teams: v.array(TeamSchema) })])),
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
    .input(v.object({ team: TeamSchema }))
    .output(v.object({ team: TeamSchema })),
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
    .input(v.object({ id: v.string(), 'include[]': v.optional(v.literal('privileges')) }))
    .output(v.object({ team: TeamSchema })),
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
    .input(v.object({ id: v.string(), team: TeamSchema }))
    .output(v.object({ team: TeamSchema })),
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
    .input(v.object({ id: v.string(), reassignment_team: v.optional(v.string()) })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    .input(v.object({ id: v.string(), escalation_policy_id: v.string() })),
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
    .input(v.object({ id: v.string(), escalation_policy_id: v.string() })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'include[]': v.optional(v.literal('users')),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            members: v.array(v.partial(v.object({ user: UserReferenceSchema, role: v.string() }))),
          }),
        ),
      ]),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        PaginationSchema,
        v.object({
          subscriptions: v.array(
            v.partial(
              v.object({
                subscription: NotificationSubscriptionSchema,
                subscribable_name: v.pipe(
                  v.nullable(v.string()),
                  v.description('The name of the subscribable'),
                ),
              }),
            ),
          ),
        }),
      ]),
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
      v.object({
        id: v.string(),
        subscribables: v.pipe(
          v.array(NotificationSubscribableSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.partial(v.object({ subscriptions: v.array(NotificationSubscriptionWithContextSchema) })),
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
      v.object({
        id: v.string(),
        subscribables: v.pipe(
          v.array(NotificationSubscribableSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        deleted_count: v.number(),
        unauthorized_count: v.number(),
        non_existent_count: v.number(),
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
      v.object({
        id: v.string(),
        user_id: v.string(),
        role: v.optional(
          v.pipe(
            v.picklist(['observer', 'responder', 'manager']),
            v.description('The role of the user on the team.'),
          ),
        ),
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
    .input(v.object({ id: v.string(), user_id: v.string() })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.optional(v.string()),
        template_type: v.optional(v.optional(v.string(), 'status_update')),
        sort_by: v.optional(
          v.optional(
            v.picklist([
              'name',
              'name:asc',
              'name:desc',
              'created_at',
              'created_at:asc',
              'created_at:desc',
            ]),
            'created_at:asc',
          ),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ templates: v.array(TemplateSchema) })])),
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
    .input(v.object({ template: EditableTemplateSchema }))
    .output(v.object({ template: TemplateSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ template: TemplateSchema })),
  putTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Update a template',
      description: 'Update an existing template\n\nScoped OAuth requires: `templates.write`\n',
      successDescription: 'Successful operation',
    })
    .input(v.object({ id: v.string(), template: EditableTemplateSchema }))
    .output(v.object({ template: TemplateSchema })),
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
    .input(v.object({ id: v.string() })),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        fields: v.array(
          v.partial(
            v.object({
              data_type: v.pipe(
                v.picklist(['boolean', 'integer', 'float', 'string', 'datetime', 'url']),
                v.description('The kind of data the template field is allowed to contain.'),
              ),
              default_value: v.pipe(
                v.nullable(v.string()),
                v.description('The default value of the template field.'),
              ),
              description: v.pipe(
                v.nullable(v.string()),
                v.description('A short description of the template field.'),
              ),
              domain_name: v.partial(
                v.object({ order: v.pipe(v.number(), v.integer()), summary: v.string() }),
              ),
              example: v.pipe(
                v.nullable(v.string()),
                v.description('An example value for the template field.'),
              ),
              keyword: v.nullable(v.string()),
              summary: v.pipe(v.string(), v.description('A short summary of the template field.')),
              type: v.pipe(
                v.picklist(['standard_field', 'custom_field']),
                v.description('The type of template field.'),
              ),
            }),
          ),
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
      v.object({
        query: v.optional(v.string()),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'include[]': v.optional(
          v.picklist(['contact_methods', 'notification_rules', 'teams', 'subdomains']),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ users: v.array(UserSchema) })])),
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
      v.object({
        user: v.intersect([
          UserSchema,
          v.partial(
            v.object({
              license: v.intersect([
                v.pipe(v.any(), v.description('The License assigned to the User')),
                LicenseReferenceSchema,
              ]),
            }),
          ),
        ]),
      }),
    )
    .output(v.object({ user: UserSchema })),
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
      v.object({
        id: v.string(),
        'include[]': v.optional(
          v.picklist([
            'contact_methods',
            'notification_rules',
            'teams',
            'subdomains',
            'calendar_urls',
          ]),
        ),
      }),
    )
    .output(v.object({ user: UserSchema })),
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
      v.object({
        id: v.string(),
        user: v.intersect([
          UserSchema,
          v.partial(
            v.object({
              license: v.intersect([
                v.pipe(v.any(), v.description('The License assigned to the User')),
                LicenseReferenceSchema,
              ]),
            }),
          ),
        ]),
      }),
    )
    .output(v.object({ user: UserSchema })),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          contact_methods: v.array(
            v.union([
              PhoneContactMethodSchema,
              PushContactMethodSchema,
              EmailContactMethodSchema,
              WhatsAppContactMethodSchema,
            ]),
          ),
        }),
      ),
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
      v.object({
        id: v.string(),
        contact_method: v.union([
          PhoneContactMethodSchema,
          PushContactMethodSchema,
          EmailContactMethodSchema,
          WhatsAppContactMethodSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          contact_method: v.union([
            PhoneContactMethodSchema,
            PushContactMethodSchema,
            EmailContactMethodSchema,
          ]),
        }),
      ),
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
    .input(v.object({ id: v.string(), contact_method_id: v.string() }))
    .output(
      v.partial(
        v.object({
          contact_method: v.union([
            PhoneContactMethodSchema,
            PushContactMethodSchema,
            EmailContactMethodSchema,
          ]),
        }),
      ),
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
      v.object({
        id: v.string(),
        contact_method_id: v.string(),
        contact_method: v.union([
          PhoneContactMethodSchema,
          PushContactMethodSchema,
          EmailContactMethodSchema,
          WhatsAppContactMethodSchema,
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          contact_method: v.union([
            PhoneContactMethodSchema,
            PushContactMethodSchema,
            EmailContactMethodSchema,
          ]),
        }),
      ),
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
    .input(v.object({ id: v.string(), contact_method_id: v.string() })),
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
      v.object({
        id: v.string(),
        delegation_type: v.optional(v.picklist(['mobile', 'web', 'integration'])),
        status: v.optional(v.picklist(['issued', 'revoked'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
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
    .input(v.object({ id: v.string(), delegation_id: v.string() }))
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ license: v.unknown() })),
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
      v.object({
        id: v.string(),
        'include[]': v.optional(v.literal('contact_methods')),
        urgency: v.optional(v.picklist(['high', 'low', 'all'])),
      }),
    )
    .output(v.object({ notification_rules: v.array(NotificationRuleSchema) })),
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
    .input(v.object({ id: v.string(), notification_rule: NotificationRuleSchema }))
    .output(v.object({ notification_rule: NotificationRuleSchema })),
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
      v.object({
        id: v.string(),
        notification_rule_id: v.string(),
        'include[]': v.optional(v.literal('contact_methods')),
      }),
    )
    .output(v.object({ notification_rule: NotificationRuleSchema })),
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
      v.object({
        id: v.string(),
        notification_rule_id: v.string(),
        notification_rule: NotificationRuleSchema,
      }),
    )
    .output(v.partial(v.object({ notification_rule: NotificationRuleSchema }))),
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
    .input(v.object({ id: v.string(), notification_rule_id: v.string() })),
  getUsersIdNotificationSubscriptions: oc
    .route({
      method: 'GET',
      path: '/users/{id}/notification_subscriptions',
      tags: ['Users'],
      summary: 'List Notification Subscriptions',
      description:
        'Retrieve a list of Notification Subscriptions the given User has.\n\n<!-- theme: warning -->\n> Users must be added through `POST /users/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        PaginationSchema,
        v.object({
          subscriptions: v.array(
            v.partial(
              v.object({
                subscription: NotificationSubscriptionSchema,
                subscribable_name: v.pipe(
                  v.nullable(v.string()),
                  v.description('The name of the subscribable'),
                ),
              }),
            ),
          ),
        }),
      ]),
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
      v.object({
        id: v.string(),
        subscribables: v.pipe(
          v.array(NotificationSubscribableSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.partial(v.object({ subscriptions: v.array(NotificationSubscriptionWithContextSchema) })),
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
      v.object({
        id: v.string(),
        subscribables: v.pipe(
          v.array(NotificationSubscribableSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        deleted_count: v.number(),
        unauthorized_count: v.number(),
        non_existent_count: v.number(),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.object({ oncall_handoff_notification_rules: v.array(HandoffNotificationRuleSchema) }),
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
      v.object({ id: v.string(), oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
    )
    .output(v.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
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
    .input(v.object({ id: v.string(), oncall_handoff_notification_rule_id: v.string() }))
    .output(v.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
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
      v.object({
        id: v.string(),
        oncall_handoff_notification_rule_id: v.string(),
        oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
      }),
    )
    .output(
      v.partial(v.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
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
    .input(v.object({ id: v.string(), oncall_handoff_notification_rule_id: v.string() })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ user_sessions: v.array(UserSessionSchema) })),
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
    .input(v.object({ id: v.string() })),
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
    .input(v.object({ id: v.string(), type: v.string(), session_id: v.string() }))
    .output(v.object({ user_session: UserSessionSchema })),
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
    .input(v.object({ id: v.string(), type: v.string(), session_id: v.string() })),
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
    .input(v.object({ id: v.string(), 'include[]': v.optional(v.literal('contact_methods')) }))
    .output(
      v.object({ status_update_notification_rules: v.array(StatusUpdateNotificationRuleSchema) }),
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
      v.object({
        id: v.string(),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(v.object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema })),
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
      v.object({
        id: v.string(),
        status_update_notification_rule_id: v.string(),
        'include[]': v.optional(v.literal('contact_methods')),
      }),
    )
    .output(v.object({ notification_rule: StatusUpdateNotificationRuleSchema })),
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
      v.object({
        id: v.string(),
        status_update_notification_rule_id: v.string(),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(v.partial(v.object({ notification_rule: StatusUpdateNotificationRuleSchema }))),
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
    .input(v.object({ id: v.string(), status_update_notification_rule_id: v.string() })),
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
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        private_url_key: v.pipe(
          v.string(),
          v.description('The newly generated private URL key for calendar feed URLs.'),
        ),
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
      v.object({
        'include[]': v.optional(
          v.picklist([
            'contact_methods',
            'notification_rules',
            'teams',
            'subdomains',
            'calendar_urls',
          ]),
        ),
      }),
    )
    .output(v.object({ user: UserSchema })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ vendors: v.array(VendorSchema) })])),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        query: v.optional(v.string()),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        user_id: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        schedules: v.array(V3ScheduleReferenceSchema),
        limit: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] }))),
        offset: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] }))),
        more: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether additional results exist beyond this page'),
            v.metadata({ examples: [false] }),
          ),
        ),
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
      v.object({
        id: v.string(),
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
        time_zone: v.optional(v.string()),
        overflow: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'include[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['final_schedule', 'users'])),
          ),
        ),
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
      v.object({
        id: v.string(),
        schedule: v.pipe(
          v.object({
            name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.metadata({ examples: ['Updated Schedule Name'] }),
              ),
            ),
            time_zone: v.pipe(v.string(), v.metadata({ examples: ['America/Los_Angeles'] })),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1024)),
                v.metadata({ examples: ['Updated description'] }),
              ),
            ),
            teams: v.optional(
              v.pipe(
                v.array(v.object({ id: v.string(), type: v.literal('team_reference') })),
                v.description('Teams to associate with this schedule'),
              ),
            ),
          }),
          v.description(
            '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
          ),
        ),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.string(),
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        time_zone: v.optional(v.string()),
        overflow: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.object({ custom_shifts: v.array(CustomShiftSchema) })),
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
      v.object({
        id: v.string(),
        custom_shifts: v.pipe(
          v.array(
            v.object({
              type: v.literal('custom_shift'),
              start_time: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              end_time: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              assignments: v.pipe(
                v.array(
                  v.object({ type: v.literal('shift_assignment'), member: ShiftMemberSchema }),
                ),
                v.length(1),
              ),
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(v.object({ custom_shifts: v.array(CustomShiftSchema) })),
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
    .input(v.object({ id: v.string(), custom_shift_id: v.string() }))
    .output(v.object({ custom_shift: CustomShiftSchema })),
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
      v.object({
        id: v.string(),
        custom_shift_id: v.string(),
        custom_shift: v.pipe(
          v.object({
            type: v.literal('custom_shift'),
            start_time: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            end_time: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            assignments: v.pipe(
              v.array(v.object({ type: v.literal('shift_assignment'), member: ShiftMemberSchema })),
              v.length(1),
            ),
          }),
          v.description(
            'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
          ),
        ),
      }),
    )
    .output(v.object({ custom_shift: CustomShiftSchema })),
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
    .input(v.object({ id: v.string(), custom_shift_id: v.string() })),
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
      v.object({
        id: v.string(),
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        time_zone: v.optional(v.string()),
        overflow: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.object({ overrides: v.array(OverrideShiftSchema) })),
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
      v.object({
        id: v.string(),
        overrides: v.pipe(
          v.array(
            v.object({
              type: v.optional(v.pipe(v.literal('override_shift'), v.description('Optional.'))),
              rotation_id: v.optional(
                v.pipe(v.string(), v.description('Mutually exclusive with custom_shift_id')),
              ),
              custom_shift_id: v.optional(
                v.pipe(v.string(), v.description('Mutually exclusive with rotation_id')),
              ),
              start_time: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Must be within one year from now. A value in the past is set\nto the current time.\n',
                ),
              ),
              end_time: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              overridden_member: ShiftMemberSchema,
              overriding_member: ShiftMemberSchema,
            }),
          ),
          v.minLength(1),
        ),
      }),
    )
    .output(v.object({ overrides: v.array(OverrideShiftSchema) })),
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
    .input(v.object({ id: v.string(), override_id: v.string() }))
    .output(v.object({ override: OverrideShiftSchema })),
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
      v.object({
        id: v.string(),
        override_id: v.string(),
        override: v.object({
          type: v.literal('override_shift'),
          start_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          overridden_member: v.optional(ShiftMemberSchema),
          overriding_member: ShiftMemberSchema,
        }),
      }),
    )
    .output(v.object({ override: OverrideShiftSchema })),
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
    .input(v.object({ id: v.string(), override_id: v.string() })),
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
      v.object({
        id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        rotations: v.array(RotationSchema),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        more: v.optional(v.boolean()),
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
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string(), rotation_id: v.string() }))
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
    .input(v.object({ id: v.string(), rotation_id: v.string() })),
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
      v.object({
        id: v.string(),
        rotation_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        events: v.array(EventSchema),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        more: v.optional(v.boolean()),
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
      v.object({
        id: v.string(),
        rotation_id: v.string(),
        event: v.object({
          name: v.pipe(v.string(), v.maxCodePoints(255)),
          start_time: ZonedDateTimeSchema,
          end_time: ZonedDateTimeSchema,
          effective_since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
            ),
          ),
          effective_until: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When this event stops producing shifts. Omit or null for indefinite.'),
            ),
          ),
          recurrence: v.pipe(
            v.array(v.string()),
            v.description(
              'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
            ),
          ),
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
    .input(v.object({ id: v.string(), rotation_id: v.string(), event_id: v.string() }))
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
      v.object({
        id: v.string(),
        rotation_id: v.string(),
        event_id: v.string(),
        event: v.object({
          name: v.pipe(v.string(), v.maxCodePoints(255)),
          start_time: ZonedDateTimeSchema,
          end_time: ZonedDateTimeSchema,
          effective_since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Can be at most 12 months in the future.\n'),
          ),
          effective_until: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          recurrence: v.pipe(
            v.array(v.string()),
            v.description(
              'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
            ),
          ),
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
    .input(v.object({ id: v.string(), rotation_id: v.string(), event_id: v.string() })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ vendor: v.array(VendorSchema) })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filter_type: v.optional(v.picklist(['account', 'service', 'team'])),
        filter_id: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        v.object({ webhook_subscriptions: v.array(WebhookSubscriptionSchema) }),
        PaginationSchema,
      ]),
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
    .input(v.object({ webhook_subscription: WebhookSubscriptionSchema }))
    .output(v.object({ webhook_subscription: WebhookSubscriptionSchema })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ webhook_subscription: WebhookSubscriptionSchema })),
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
      v.object({
        id: v.string(),
        webhook_subscription: v.optional(
          v.partial(
            v.object({
              description: v.pipe(
                v.string(),
                v.description('A short description of the webhook subscription.'),
              ),
              events: v.pipe(
                v.pipe(
                  v.array(v.string()),
                  v.minLength(1),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description('The set of outbound event types the subscription will receive.'),
              ),
              filter: v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['account_reference', 'service_reference', 'team_reference']),
                    v.description('The type of object being used as the filter.'),
                  ),
                }),
              ),
              active: v.pipe(
                v.boolean(),
                v.description(
                  'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
                ),
              ),
              oauth_client_id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(v.object({ webhook_subscription: WebhookSubscriptionSchema })),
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
    .input(v.object({ id: v.string() })),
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
    .input(v.object({ id: v.string() }))
    .output(v.object({ webhook_subscription: WebhookSubscriptionSchema })),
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
    .input(v.object({ id: v.string() })),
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
    .output(v.partial(v.object({ oauth_clients: v.array(OAuthClientSchema) }))),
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
    .output(v.partial(v.object({ oauth_client: OAuthClientSchema }))),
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
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ oauth_client: OAuthClientSchema }))),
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
      v.object({
        id: v.string(),
        oauth_client: v.partial(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('A human-readable name for the OAuth client'),
              v.metadata({ examples: ['Updated ServiceNow Integration'] }),
            ),
            client_id: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('The OAuth client ID provided by the OAuth server'),
              v.metadata({ examples: ['oauth-client-id'] }),
            ),
            client_secret: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('The OAuth client secret provided by the OAuth server'),
              v.metadata({ examples: ['oauth-secret-id'] }),
            ),
            scope: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.description('The OAuth scopes requested for this client'),
              v.metadata({ examples: ['read write admin'] }),
            ),
            token_url: v.pipe(
              v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
              v.description('The OAuth token endpoint URL'),
              v.metadata({ examples: ['https://foo.oauth-server.com/oauth_token.do'] }),
            ),
            grant_type: v.pipe(
              v.literal('client_credentials'),
              v.description(
                'The OAuth grant type (currently only client_credentials is supported)',
              ),
              v.metadata({ examples: ['client_credentials'] }),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ oauth_client: OAuthClientSchema }))),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        include_deprecated: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        CursorPaginationSchema,
        v.object({
          integrations: v.array(WorkflowIntegrationSchema),
          limit: v.optional(v.pipe(v.number(), v.integer())),
          next_cursor: v.optional(v.nullable(v.string())),
        }),
      ]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PagerDuty'] }))),
      }),
    )
    .output(
      v.intersect([
        CursorPaginationSchema,
        v.object({
          connections: v.array(WorkflowIntegrationConnectionSchema),
          limit: v.optional(v.pipe(v.number(), v.integer())),
          next_cursor: v.optional(v.nullable(v.string())),
        }),
      ]),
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
      v.object({
        integration_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PagerDuty'] }))),
      }),
    )
    .output(
      v.intersect([
        CursorPaginationSchema,
        v.object({
          connections: v.array(WorkflowIntegrationConnectionSchema),
          limit: v.optional(v.pipe(v.number(), v.integer())),
          next_cursor: v.optional(v.nullable(v.string())),
        }),
      ]),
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
      v.object({
        integration_id: v.string(),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the connection'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of the connection'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name given to the connection')),
        service_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL of the service that this connection is associated with'),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the external system that this connection is used to connect to',
            ),
          ),
        ),
        external_id_label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The label of the external system that this connection is used to connect to',
            ),
          ),
        ),
        scopes: v.optional(
          v.array(
            v.pipe(v.string(), v.description('The scopes that this connection has access to')),
          ),
        ),
        is_default: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not this connection is the default connection for this integration',
            ),
          ),
        ),
        health: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is_healthy: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the connection is healthy'),
                  v.metadata({ readOnly: true }),
                ),
                health_message: v.pipe(
                  v.string(),
                  v.description('A message describing the health of the connection'),
                  v.metadata({ readOnly: true }),
                ),
                last_checked_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The timestamp of the last health check'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        configuration: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            ),
          ),
        ),
        secrets: v.pipe(
          v.object({}),
          v.description(
            "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          ),
        ),
        teams: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  team_id: v.pipe(v.string(), v.description('The ID of the team')),
                  type: v.literal('team_reference'),
                }),
              ),
            ),
            v.description('The teams whose managers are allowed to use or edit this connection'),
          ),
        ),
        apps: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  app_id: v.pipe(v.string(), v.description('The ID of the app')),
                  type: v.literal('pd_app_reference'),
                }),
              ),
            ),
            v.description('The app IDs for this connection'),
          ),
        ),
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
    .input(v.object({ integration_id: v.string(), id: v.string() }))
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
    .input(v.object({ integration_id: v.string(), id: v.string() })),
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
      v.object({
        integration_id: v.string(),
        id: v.string(),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of the connection'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name given to the connection')),
        service_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL of the service that this connection is associated with'),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the external system that this connection is used to connect to',
            ),
          ),
        ),
        external_id_label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The label of the external system that this connection is used to connect to',
            ),
          ),
        ),
        scopes: v.optional(
          v.array(
            v.pipe(v.string(), v.description('The scopes that this connection has access to')),
          ),
        ),
        is_default: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not this connection is the default connection for this integration',
            ),
          ),
        ),
        health: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is_healthy: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the connection is healthy'),
                  v.metadata({ readOnly: true }),
                ),
                health_message: v.pipe(
                  v.string(),
                  v.description('A message describing the health of the connection'),
                  v.metadata({ readOnly: true }),
                ),
                last_checked_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The timestamp of the last health check'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        configuration: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            ),
          ),
        ),
        secrets: v.pipe(
          v.object({}),
          v.description(
            "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          ),
        ),
        teams: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  team_id: v.pipe(v.string(), v.description('The ID of the team')),
                  type: v.literal('team_reference'),
                }),
              ),
            ),
            v.description('The teams whose managers are allowed to use or edit this connection'),
          ),
        ),
        apps: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  app_id: v.pipe(v.string(), v.description('The ID of the app')),
                  type: v.literal('pd_app_reference'),
                }),
              ),
            ),
            v.description('The app IDs for this connection'),
          ),
        ),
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
      v.object({
        service_id: v.optional(v.string()),
        'service_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'actions[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['suppress', 'severity', 'priority'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          recommended_rules: v.array(RecommendedRuleSchema),
          next_cursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor to retrieve the next page of results. Null if there are no more results.',
            ),
          ),
        }),
      ),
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
      v.object({
        service_id: v.string(),
        recommendation_id: v.string(),
        decision: v.object({
          feedback: v.pipe(
            v.picklist(['positive', 'negative']),
            v.description(
              'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
            ),
          ),
        }),
      }),
    )
    .output(v.partial(v.object({ status: v.literal('ok') }))),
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
    .input(v.object({ service_id: v.string(), recommendation_id: v.string() }))
    .output(v.partial(v.object({ status: v.literal('ok') }))),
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
    .input(v.object({ service_id: v.string(), rule_id: v.string() }))
    .output(v.partial(v.object({ status: v.literal('ok') }))),
}
