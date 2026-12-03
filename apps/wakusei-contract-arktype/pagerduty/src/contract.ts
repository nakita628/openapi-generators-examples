import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        entity_type: type("'users' | 'teams' | 'escalation_policies'"),
        id: type('string'),
        'add?': type(
          type({
            type: "'tag' | 'tag_reference'",
            'label?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
              )
              .describe('The label of the tag. Should be used when type is "tag".'),
            'id?': type('string').describe(
              'The id of the tag. Should be used when type is "tag_reference".',
            ),
          }),
        )
          .array()
          .describe(
            'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
          ),
        'remove?': type(
          type({ type: "'tag_reference'", id: type('string').describe('The id of the tag') }),
        )
          .array()
          .describe('Array of tag references to remove from the entity.'),
      }),
    )
    .output(type({})),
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
      type({
        entity_type: type("'users' | 'teams' | 'escalation_policies'"),
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ tags: type(TagSchema).array() }))),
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
      type({
        abilities: type(type('string').describe('A single ability, as a name.'))
          .array()
          .describe('The set of abilities your account has.'),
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
    .input(type({ id: type('string') })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': type("'services'"),
        'service_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'filter?': type("'full_page_addon' | 'incident_show_addon'"),
      }),
    )
    .output(type(PaginationSchema).and(type({ addons: type(AddonReferenceSchema).array() }))),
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
    .input(type({ addon: AddonSchema }))
    .output(type({ addon: AddonReferenceSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ addon: AddonSchema })),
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
    .input(type({ id: type('string'), addon: AddonSchema }))
    .output(type({ addon: AddonSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        'after?': type('string'),
        'before?': type('string'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'service_ids[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(
      type({
        alert_grouping_settings: type(AlertGroupingSettingSchema)
          .array()
          .describe('The list of alert grouping settings your account has.'),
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
    .input(type({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(type({ alert_grouping_setting: AlertGroupingSettingSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ alert_grouping_setting: AlertGroupingSettingSchema })),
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
    .input(type({ id: type('string'), alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(type({ alert_grouping_setting: AlertGroupingSettingSchema })),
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
    .input(type({ id: type('string') })),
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
      type(
        type({
          'data?': type(
            type({
              'mean_assignment_count?': type('number.integer').describe(
                'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
              ),
              'mean_engaged_seconds?': type('number.integer').describe(
                'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
              ),
              'mean_engaged_user_count?': type('number.integer').describe(
                'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
              ),
              'mean_seconds_to_engage?': type('number.integer').describe(
                'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
              ),
              'mean_seconds_to_first_ack?': type('number.integer').describe(
                'Mean time between the start of an incident, and the first responder to acknowledge.',
              ),
              'mean_seconds_to_mobilize?': type('number.integer').describe(
                'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
              ),
              'mean_seconds_to_resolve?': type('number.integer').describe(
                'Mean time from when an incident was triggered until it was resolved.',
              ),
              'mean_user_defined_engaged_seconds?': type('number.integer').describe(
                'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
              ),
              'p50_seconds_to_first_ack?': type('number.integer').describe(
                'Median time between the start of an incident, and the first responder to acknowledge.',
              ),
              'p50_seconds_to_resolve?': type('number.integer').describe(
                'Median time from when an incident was triggered until it was resolved.',
              ),
              'p75_seconds_to_first_ack?': type('number.integer').describe(
                '75th percentile for the time between the start of an incident, and the first responder to acknowledge.',
              ),
              'p75_seconds_to_resolve?': type('number.integer').describe(
                '75th percentile for the time when an incident was triggered until it was resolved.',
              ),
              'p90_seconds_to_first_ack?': type('number.integer').describe(
                '90th percentile for the time between the start of an incident, and the first responder to acknowledge.',
              ),
              'p90_seconds_to_resolve?': type('number.integer').describe(
                '90th percentile for the time when an incident was triggered until it was resolved.',
              ),
              'p95_seconds_to_first_ack?': type('number.integer').describe(
                '95th percentile for the time between the start of an incident, and the first responder to acknowledge.',
              ),
              'p95_seconds_to_resolve?': type('number.integer').describe(
                '95th percentile for the time when an incident was triggered until it was resolved.',
              ),
              'range_start?': type('string').describe(
                'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
              ),
              'service_id?': type('string').describe(
                'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
              ),
              'service_name?': type('string').describe(
                'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
              ),
              'team_id?': type('string').describe(
                'ID of the team to which the incident was assigned. Not included when aggregating by all.',
              ),
              'team_name?': type('string').describe(
                'Name of the team to which the incident was assigned. Not included when aggregating by all.',
              ),
              'total_business_hour_interruptions?': type('number.integer').describe(
                'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
              ),
              'total_engaged_seconds?': type('number.integer').describe(
                'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
              ),
              'total_escalation_count?': type('number.integer').describe(
                'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
              ),
              'total_incident_count?': type('number.integer').describe(
                'The total number of incidents that were created.',
              ),
              'total_incidents_acknowledged?': type('number.integer').describe(
                'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
              ),
              'total_incidents_auto_resolved?': type('unknown').describe(
                'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
              ),
              'total_incidents_manual_escalated?': type('number.integer').describe(
                'The total count of incidents that were manually escalated.',
              ),
              'total_incidents_reassigned?': type('number.integer').describe(
                'The total count of incidents that were reassigned.',
              ),
              'total_incidents_timeout_escalated?': type('number.integer').describe(
                'The total count of incidents that were escalated due to timeouts.',
              ),
              'total_interruptions?': type('number.integer').describe(
                'Total number of unique interruptions.',
              ),
              'total_notifications?': type('number.integer').describe(
                'The total count of incident notifications sent via email, SMS, phone call and push.',
              ),
              'total_off_hour_interruptions?': type('number.integer').describe(
                'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
              ),
              'total_sleep_hour_interruptions?': type('number.integer').describe(
                'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
              ),
              'total_snoozed_seconds?': type('number.integer').describe(
                'Total number of seconds incidents were snoozed.',
              ),
              'total_user_defined_engaged_seconds?': type('number.integer').describe(
                'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
              ),
              'up_time_pct?': type('number').describe(
                'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
              ),
            }),
          ).array(),
        }),
      ).and(AnalyticsModelSchema),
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
      type(type({ 'data?': type(AnalyticsIncidentMetricsEscalationPolicySchema).array() })).and(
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
      type(type({ 'data?': type(AnalyticsIncidentMetricsEscalationPolicySchema).array() })).and(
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
      type(type({ 'data?': type(AnalyticsIncidentMetricsSchema).array() })).and(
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
      type(type({ 'data?': type(AnalyticsIncidentMetricsSchema).array() })).and(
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
      type(type({ 'data?': type(AnalyticsIncidentMetricsSchema).array() })).and(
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
      type(type({ 'data?': type(AnalyticsIncidentMetricsSchema).array() })).and(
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
      type(
        type({
          'data?': type(
            type({
              'feature_id?': type('string').describe('Which feature of PD Advance was used.'),
              'total_credits_used?': type('number.integer').describe(
                'How many credits were used by this feature.',
              ),
              'total_use_count?': type('number.integer').describe(
                'How many times this feature was used.',
              ),
              'total_proactive_credits_used?': type('number.integer').describe(
                'How many of the credits used were initiated by PD Advance rather than a user.',
              ),
              'total_proactive_use_count?': type('number.integer').describe(
                'How many times this feature was initiated by PD Advance rather than a user.',
              ),
            }),
          ).array(),
        }),
      ).and(AnalyticsPdAdvanceUsageFilterSchema),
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
      type(type({ 'data?': type(AnalyticsResponderMetricsSchema).array() })).and(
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
      type(type({ 'data?': type(AnalyticsResponderMetricsSchema).array() })).and(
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
      type({
        'data?': type(AnalyticsUserMetricsSchema).array(),
        'filters?': type({
          'created_at_start?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The start of the date range used for filtering'),
          'created_at_end?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The end of the date range used for filtering'),
          'team_ids?': type('string[]').describe('The team IDs used for filtering'),
        }),
        'time_zone?': type('string').describe('The time zone used for the results'),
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
      type({
        'filters?': type({
          'created_at_start?': type('string').describe(
            'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
          ),
          'created_at_end?': type('string').describe(
            'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
          ),
          'updated_after?': type('string').describe(
            'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
          ),
          'urgency?': type('string').describe(
            'Filters the result, showing only the incidents where urgency matches the filter value.',
          ),
          'major?': type('boolean').describe(
            'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
          ),
          'team_ids?': type('string[]').describe(
            'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
          ),
          'service_ids?': type('string[]').describe(
            'An array of service IDs. Only results related to these services will be returned.',
          ),
          'priority_ids?': type('string[]').describe(
            'The priority_ids filter applied to the results.',
          ),
          'priority_names?': type('string[]').describe(
            'The priority_names filter applied to the results.',
          ),
          'incident_type_ids?': type('string[]').describe(
            'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
          ),
        }).describe(
          'Filters the result, only show incidents that match the conditions passed in the filter.',
        ),
        'starting_after?': type('string').describe(
          'A cursor to indicate the reference point that the results should follow',
        ),
        'ending_before?': type('string').describe(
          'A cursor to indicate the reference point that the results should precede',
        ),
        'order?': type("'asc' | 'desc'").describe(
          "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
        ),
        'order_by?': type("'created_at' | 'seconds_to_resolve'").describe(
          "The column to use for ordering the results. Defaults to 'created_at'.",
        ),
        'limit?': type('number.integer > 0 & number.integer <= 1000').describe(
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
        ),
        'time_zone?': type('string').describe('The time zone to use for the results.'),
      }),
    )
    .output(
      type({
        first: type('string').describe('Cursor to identify the first object in the response.'),
        last: type('string').describe('Cursor to identify the last object in the response.'),
        limit: type('number.integer').describe('Number of results to include in the batch.'),
        more: type('boolean').describe(
          'Indicates if there are more resources available than were returned.',
        ),
        order: type("'asc' | 'desc'").describe(
          'The order in which the results were sorted;  asc for ascending, desc for descending.',
        ),
        order_by: type("'created_at' | 'seconds_to_resolve' | 'updated_at'").describe(
          'The column that was used for ordering the results.',
        ),
        'filters?': type({
          'created_at_start?': type('string').describe(
            'The lower boundary for the created_at range filter applied to the results.',
          ),
          'created_at_end?': type('string').describe(
            'The upper boundary for the created_at range filter applied to the results.',
          ),
          'urgency?': type("'high' | 'low'").describe('The urgency filter applied to the results.'),
          'major?': type('boolean').describe(
            'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
          ),
          'team_ids?': type('string[]').describe('The team_ids filter applied to the results.'),
          'service_ids?': type('string[]').describe(
            'The service_ids filter applied to the results.',
          ),
          'priority_ids?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe('The priority_ids filter applied to the results.'),
          'priority_names?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe('The priority_names filter applied to the results.'),
          'incident_type_ids?': type('string[]').describe(
            'The incident_type_ids filter applied to the results.',
          ),
        }).describe('A collection of filters that were applied to the results.'),
        time_zone: type('string').describe('The time zone that the results are in.'),
        data: type(AnalyticsRawIncidentSchema).array(),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'limit?': type('number.integer > 0 & number.integer <= 1000').describe(
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
        ),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
        ),
        'order_by?': type("'requested_at'").describe('The column to use for ordering the results.'),
        'time_zone?': type('string').describe('The time zone to use for the results.'),
      }),
    )
    .output(
      type({
        'incident_id?': type('string').describe('The Incident ID passed into the request.'),
        'limit?': type('number.integer').describe('Number of results to include in the batch.'),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        ),
        'order_by?': type("'requested_at'").describe(
          'The column that was used for ordering the results.',
        ),
        'time_zone?': type('string').describe('The time zone that the results are in.'),
        'responses?': type(AnalyticsRawIncidentResponsesSchema).array(),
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
      type({
        responder_id: type('string'),
        'filters?': type({
          'created_at_start?': type('string').describe(
            'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
          ),
          'created_at_end?': type('string').describe(
            'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
          ),
          'urgency?': type('string').describe(
            'Filters the result, showing only the incidents where urgency matches the filter value.',
          ),
          'major?': type('boolean').describe(
            'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
          ),
          'team_ids?': type('string[]').describe(
            'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
          ),
          'service_ids?': type('string[]').describe(
            'An array of service IDs. Only results related to these services will be returned.',
          ),
          'priority_ids?': type('string[]').describe(
            'The priority_ids filter applied to the results.',
          ),
          'priority_names?': type('string[]').describe(
            'The priority_names filter applied to the results.',
          ),
          'incident_type_ids?': type('string[]').describe(
            'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
          ),
        }).describe(
          'Filters the result, only show incidents that match the conditions passed in the filter.',
        ),
        'starting_after?': type('string').describe(
          'A cursor to indicate the reference point that the results should follow',
        ),
        'ending_before?': type('string').describe(
          'A cursor to indicate the reference point that the results should precede',
        ),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
        ),
        'order_by?': type("'incident_created_at'").describe(
          'The column to use for ordering the results. Defaults to `incident_created_at`.',
        ),
        'limit?': type('number.integer > 0 & number.integer <= 1000').describe(
          'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
        ),
        'time_zone?': type('string').describe('The time zone to use for the results.'),
      }),
    )
    .output(
      type({
        'first?': type('string').describe('Cursor to identify the first object in the response.'),
        'last?': type('string').describe('Cursor to identify the last object in the response.'),
        'responder_id?': type('string').describe('The Responder ID passed into the request.'),
        'limit?': type('number.integer').describe('Number of results to include in the batch.'),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        ),
        'order_by?': type("'incident_created_at'").describe(
          'The column that was used for ordering the results.',
        ),
        'time_zone?': type('string').describe('The time zone that the results are in.'),
        'filters?': type({
          'created_at_start?': type('string').describe(
            'The lower boundary for the created_at range filter applied to the results.',
          ),
          'created_at_end?': type('string').describe(
            'The upper boundary for the created_at range filter applied to the results.',
          ),
          'urgency?': type("'high' | 'low'").describe('The urgency filter applied to the results.'),
          'major?': type('boolean').describe(
            'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
          ),
          'team_ids?': type('string[]').describe('The team_ids filter applied to the results.'),
          'service_ids?': type('string[]').describe(
            'The service_ids filter applied to the results.',
          ),
          'priority_ids?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe('The priority_ids filter applied to the results.'),
          'priority_names?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe('The priority_names filter applied to the results.'),
          'incident_type_ids?': type('string[]').describe(
            'The incident_type_ids filter applied to the results.',
          ),
        }).describe('A collection of filters that were applied to the results.'),
        'data?': type(AnalyticsRawResponderIncidentsSchema).array(),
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
      type({
        'first?': type('string').describe('Cursor to identify the first object in the response.'),
        'last?': type('string').describe('Cursor to identify the last object in the response.'),
        'limit?': type('number.integer').describe('Number of results to include in the batch.'),
        'more?': type('boolean').describe(
          'Indicates if there are more resources available than were returned.',
        ),
        'order?': type("'asc' | 'desc'").describe(
          'The order in which the results were sorted; asc for ascending, desc for descending.',
        ),
        'order_by?': type('string').describe('The column that was used for ordering the results.'),
        'filters?': type({
          'created_at_start?': type('string').describe(
            'The lower boundary for the created_at range filter applied to the results.',
          ),
          'created_at_end?': type('string').describe(
            'The upper boundary for the created_at range filter applied to the results.',
          ),
          'team_ids?': type('string[]').describe('The team_ids filter applied to the results.'),
          'roles?': type('string[]').describe('The roles filter applied to the results.'),
        }).describe('A collection of filters that were applied to the results.'),
        'time_zone?': type('string').describe('The time zone that the results are in.'),
        'data?': type(AnalyticsRawUserSchema).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'root_resource_types[]?': type(
          "'users' | 'teams' | 'schedules' | 'escalation_policies' | 'services' | 'ip_allow_lists'",
        ),
        'actor_type?': type("'user_reference' | 'api_key_reference' | 'app_reference'"),
        'actor_id?': type('string'),
        'method_type?': type(
          "'browser' | 'oauth' | 'api_token' | 'identity_provider' | 'other'",
        ).describe(
          'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
        ),
        'method_truncated_token?': type('string'),
        'actions[]?': type("'create' | 'update' | 'delete'").describe(
          'The action executed on the aggregate\n',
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'name?': type('string'),
        'runner_id?': type('string'),
        'classification?': AutomationActionsActionClassificationEnumSchema,
        'team_id?': type('string'),
        'service_id?': type('string'),
        'action_type?': type("'script' | 'process_automation'"),
      }),
    )
    .output(
      type(
        type(
          type({
            actions: type(
              type(type(AutomationActionsScriptActionSchema).and({ action_type: "'script'" })).or(
                type(AutomationActionsProcessAutomationJobActionSchema).and({
                  action_type: "'process_automation'",
                }),
              ),
            ).array(),
          }),
        ).and(type({ 'privileges?': AutomationActionsUserPermissionsSchema })),
      ).and(CursorPaginationSchema),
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
      type({
        action: type(
          type(AutomationActionsScriptActionPostBodySchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionPostBodySchema).and({
            action_type: "'process_automation'",
          }),
        ),
      }),
    )
    .output(
      type({
        action: type(
          type(AutomationActionsScriptActionWithTeamsSchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionWithTeamsSchema).and({
            action_type: "'process_automation'",
          }),
        ),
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
    .input(type({ id: type('string') }))
    .output(
      type({
        action: type(
          type(AutomationActionsScriptActionWithTeamsSchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionWithTeamsSchema).and({
            action_type: "'process_automation'",
          }),
        ),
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
      type({
        id: type('string'),
        action: type(
          type(AutomationActionsScriptActionPutBodySchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionPutBodySchema).and({
            action_type: "'process_automation'",
          }),
        ),
      }),
    )
    .output(
      type({
        action: type(
          type(AutomationActionsScriptActionWithTeamsSchema).and({ action_type: "'script'" }),
        ).or(
          type(AutomationActionsProcessAutomationJobActionWithTeamsSchema).and({
            action_type: "'process_automation'",
          }),
        ),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        invocation: type({ metadata: type({ incident_id: 'string', 'alert_id?': 'string' }) }),
      }),
    )
    .output(type({ invocation: type(AutomationActionsInvocationSchema).and(type({})) })),
  getAutomationActionsActionsIdServices: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/services',
      tags: ['Automation Actions'],
      summary: 'Get all service references associated with an Automation Action',
      description: 'Gets all service references associated with an Automation Action',
      successDescription: 'An array of service references',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'services?': type(ServiceReferenceSchema).array() })),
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
    .input(type({ id: type('string'), service: ServiceReferenceSchema }))
    .output(type({ service: ServiceReferenceSchema })),
  getAutomationActionsActionsIdServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/services/{service_id}',
      tags: ['Automation Actions'],
      summary: 'Get the details of an Automation Action / service relation',
      description: 'Gets the details of a Automation Action / service relation',
      successDescription: 'Service reference',
    })
    .input(type({ id: type('string'), service_id: type('string') }))
    .output(type({ 'service?': ServiceReferenceSchema })),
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
    .input(type({ id: type('string'), service_id: type('string') })),
  getAutomationActionsActionsIdTeams: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/teams',
      tags: ['Automation Actions'],
      summary: 'Get all team references associated with an Automation Action',
      description: 'Gets all team references associated with an Automation Action',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'teams?': type(TeamReferenceSchema).array() })),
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
    .input(type({ id: type('string'), team: TeamReferenceSchema }))
    .output(type({ team: TeamReferenceSchema })),
  getAutomationActionsActionsIdTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/actions/{id}/teams/{team_id}',
      tags: ['Automation Actions'],
      summary: 'Get the details of an Automation Action / team relation',
      description: 'Gets the details of an Automation Action / team relation',
    })
    .input(type({ id: type('string'), team_id: type('string') }))
    .output(type({ 'team?': TeamReferenceSchema })),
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
    .input(type({ id: type('string'), team_id: type('string') })),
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
      type({
        'invocation_state?': type(
          "'prepared' | 'created' | 'sent' | 'queued' | 'running' | 'aborted' | 'completed' | 'error' | 'unknown'",
        ).describe(
          'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
        ),
        'not_invocation_state?': AutomationActionsInvocationStateSchemaParamsSchema,
        'incident_id?': type('string'),
        'action_id?': type('string'),
      }),
    )
    .output(
      type({
        invocations: type(AutomationActionsInvocationSchema)
          .array()
          .describe(
            'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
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
    .input(type({ id: type('string') }))
    .output(type({ invocation: AutomationActionsInvocationSchema })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'name?': type('string'),
        'include[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'associated_actions'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
      }),
    )
    .output(
      type(
        type(type({ 'runners?': type(AutomationActionsRunnerSchema).array() })).and(
          type({ 'privileges?': AutomationActionsUserPermissionsSchema }),
        ),
      ).and(CursorPaginationSchema),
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
      type({
        runner: type(
          type(AutomationActionsRunnerSidecarPostBodySchema).and({
            runner_type: "'AutomationActionsRunnerSidecarPostBody'",
          }),
        ).or(
          type(AutomationActionsRunnerRunbookPostBodySchema).and({
            runner_type: "'AutomationActionsRunnerRunbookPostBody'",
          }),
        ),
      }),
    )
    .output(
      type({
        runner: type(AutomationActionsRunnerSchema).and(
          type({
            'secret?': type('string').describe(
              'Secret used for authentication of sidecar runner_types',
            ),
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
    .input(type({ id: type('string') }))
    .output(type({ runner: AutomationActionsRunnerSchema })),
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
      type({
        id: type('string'),
        runner: type(
          type(AutomationActionsRunnerSidecarBodySchema).and({
            runner_type: "'AutomationActionsRunnerSidecarBody'",
          }),
        ).or(
          type(AutomationActionsRunnerRunbookBodySchema).and({
            runner_type: "'AutomationActionsRunnerRunbookBody'",
          }),
        ),
      }),
    )
    .output(type({ runner: AutomationActionsRunnerSchema })),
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
    .input(type({ id: type('string') })),
  getAutomationActionsRunnersIdTeams: oc
    .route({
      method: 'GET',
      path: '/automation_actions/runners/{id}/teams',
      tags: ['Automation Actions'],
      summary: 'Get all team references associated with a runner',
      description: 'Gets all team references associated with a runner',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'teams?': type(TeamReferenceSchema).array() })),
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
    .input(type({ id: type('string'), team: TeamReferenceSchema }))
    .output(type({ team: TeamReferenceSchema })),
  getAutomationActionsRunnersIdTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/automation_actions/runners/{id}/teams/{team_id}',
      tags: ['Automation Actions'],
      summary: 'Get the details of a runner / team relation',
      description: 'Gets the details of a runner / team relation',
    })
    .input(type({ id: type('string'), team_id: type('string') }))
    .output(type({ 'team?': TeamReferenceSchema })),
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
    .input(type({ id: type('string'), team_id: type('string') })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(type({ business_services: type(BusinessServiceSchema).array() })),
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
      type({
        'business_service?': type({
          'name?': type('string').describe('The name of the Business Service.'),
          'description?': type('string').describe('The description of the Business Service.'),
          'point_of_contact?': type('string').describe('The owner of the Business Service.'),
          'team?': type({ 'id?': type('string').describe('The Team ID') }).describe(
            'Reference to the team that owns the Business Service.',
          ),
        }).describe('The Business Service to be created'),
      }),
    )
    .output(type({ business_service: BusinessServiceSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ business_service: BusinessServiceSchema })),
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
      type({
        id: type('string'),
        'business_service?': type({
          'name?': type('string').describe('The name of the Business Service.'),
          'description?': type('string').describe('The description of the Business Service.'),
          'point_of_contact?': type('string').describe('The owner of the Business Service.'),
          'team?': type({ 'id?': type('string').describe('The team ID') }).describe(
            'Reference to the team that owns the Business Service.',
          ),
        }).describe('The Business Service to be created'),
      }),
    )
    .output(type({ business_service: BusinessServiceSchema })),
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
    .input(type({ id: type('string') })),
  postBusinessServicesIdAccountSubscription: oc
    .route({
      method: 'POST',
      path: '/business_services/{id}/account_subscription',
      tags: ['Business Services'],
      summary: 'Create Business Service Account Subscription',
      description:
        'Subscribe your Account to a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(type({ id: type('string') }))
    .output(type({ account_is_subscribed: 'boolean' })),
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
    .input(type({ id: type('string') })),
  getBusinessServicesIdSubscribers: oc
    .route({
      method: 'GET',
      path: '/business_services/{id}/subscribers',
      tags: ['Business Services'],
      summary: 'List Business Service Subscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Business Service.\n\n<!-- theme: warning -->\n> Users must be added through `POST /business_services/{id}/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(type({ id: type('string') }))
    .output(
      type(
        type(PaginationSchema).and(
          type({ 'subscribers?': type(NotificationSubscriberSchema).array() }),
        ),
      ).and(
        type({
          'account_id?': type('string').describe(
            'The ID of the account belonging to the subscriber entity',
          ),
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
      type({
        id: type('string'),
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() })),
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
      type({
        id: type('string'),
        'additional_fields[]?': type(
          "'services.highest_impacting_priority' | 'total_impacted_count'",
        ),
        'ids[]?': type('string'),
      }),
    )
    .output(
      type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
        type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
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
      type({
        id: type('string'),
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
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
    .input(type({ 'ids[]?': type('string') }))
    .output(type(LiveListResponseSchema).and(type({ 'impactors?': type(ImpactorSchema).array() }))),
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
      type({
        'additional_fields[]?': type(
          "'services.highest_impacting_priority' | 'total_impacted_count'",
        ),
        'ids[]?': type('string'),
      }),
    )
    .output(
      type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
        type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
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
      type({
        'global_threshold?': type(type({ 'id?': 'string', 'order?': 'number.integer' })).or('null'),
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
      type({
        global_threshold: type({
          id: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          order: 'number',
        }),
      }).describe(''),
    )
    .output(type({ global_threshold: type({ id: 'string', order: 'number' }) }).describe('')),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'integration_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(/YYYY-MM-DDThh:mm:ssZ/),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(/YYYY-MM-DDThh:mm:ssZ/),
      }),
    )
    .output(type({ 'change_events?': type(ChangeEventSchema).array() })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'change_event?': ChangeEventSchema })),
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
    .input(type({ id: type('string'), change_event: ChangeEventSchema }))
    .output(type({ 'change_event?': ChangeEventSchema })),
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
      type({
        'integrations?': type(ServiceNowIntegrationSchema)
          .array()
          .describe('The list of ServiceNow enrichment integrations.'),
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
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the integration.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('An optional description of the integration.'),
        cmdb_tables: type(type(ServiceNowTableInputSchema).array())
          .and(type('1 <= unknown[] <= 8'))
          .describe(
            'The ServiceNow CMDB table configurations. An integration must have between 1 and 8 tables.',
          ),
      }),
    )
    .output(type({ 'integration?': ServiceNowIntegrationSchema })),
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
    .input(type({ integration_id: type('string') }))
    .output(type({ 'integration?': ServiceNowIntegrationSchema })),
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
    .input(type({ integration_id: type('string') })),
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
    .input(type({ integration_id: type('string'), cmdb_table: ServiceNowTableInputSchema }))
    .output(type({ 'cmdb_table?': ServiceNowTableSchema })),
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
      type({
        integration_id: type('string'),
        table_id: type('string'),
        cmdb_table: ServiceNowTableInputSchema,
      }),
    )
    .output(type({ 'cmdb_table?': ServiceNowTableSchema })),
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
    .input(type({ integration_id: type('string'), table_id: type('string') })),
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
    .input(type({ integration_id: type('string'), table_id: type('string') }))
    .output(
      type({
        'status?': type('string').describe('The outcome of the enable operation.'),
        'message?': type('string').describe('A human-readable message describing the result.'),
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
    .input(type({ integration_id: type('string'), table_id: type('string') }))
    .output(
      type({
        'enrichment_data?': type(type({ '[string]': 'string' }))
          .array()
          .describe(
            'Sample records retrieved from ServiceNow, each keyed by ServiceNow field name.',
          ),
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
    .input(type({ credentials: ServiceNowCredentialsInputSchema }))
    .output(type({ 'credentials?': ServiceNowCredentialsSchema })),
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
    .input(type({ credentials_id: type('string') }))
    .output(type({ 'credentials?': ServiceNowCredentialsSchema })),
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
    .input(type({ credentials_id: type('string'), credentials: ServiceNowCredentialsSchema }))
    .output(type({ 'credentials?': ServiceNowCredentialsSchema })),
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
    .input(type({ credentials_id: type('string') })),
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
      type({
        schema_id: type('string.uuid').describe('The ID of the enrichment schema to query.'),
        query: type(
          type(
            type({
              field: type('string').describe('The query field name.'),
              value: type('string').describe('The value to match for this field.'),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 3'))
          .describe(
            'The query field values to match against. Up to 3 query fields may be supplied; all must match.',
          ),
      }),
    )
    .output(
      type({
        'records?': type(EnrichmentRecordSchema)
          .array()
          .describe('The enrichment records matching the query.'),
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
      type({
        'schemas?': type(EnrichmentSchemaSchema)
          .array()
          .describe('The list of enrichment schemas.'),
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
      type({
        'filename?': type('string'),
        'integration_type?': type("'CSV'").describe(
          'The schema source. Only `CSV` is supported through the API; the schema is always recorded as `CSV` regardless of the value sent.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Display name of the enrichment schema.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Description of this set of enrichment data.'),
        fields: type(
          type(
            type({
              name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe(
                  'The name of the field. Must be unique within the schema (case-insensitive).',
                ),
              type: type("'query' | 'enriched'").describe(
                'How the field is used. `query` fields match incoming events to records (case-insensitive); `enriched` fields carry the data added to a matched event.',
              ),
            }),
          ).array(),
        )
          .and(type('2 <= unknown[] <= 25'))
          .describe(
            'The schema fields. Must include 1-3 query fields and at least one enriched field, up to 25 fields total. Field names must be unique (case-insensitive).',
          ),
      }),
    )
    .output(type({ 'schema?': EnrichmentSchemaSchema })),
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
    .input(type({ schema_id: type('string.uuid') }))
    .output(type({ 'schema?': EnrichmentSchemaSchema })),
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
      type({
        schema_id: type('string.uuid'),
        schema: type({
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Display name of the enrichment schema.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('Description of this set of enrichment data.'),
        }),
      }),
    )
    .output(type({ 'schema?': EnrichmentSchemaSchema })),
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
    .input(type({ schema_id: type('string.uuid') }))
    .output(type({ 'schema?': EnrichmentSchemaSchema })),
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
      type({
        schema_id: type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': type('string'),
      }),
    )
    .output(
      type({
        'schema_id?': type('string.uuid').describe('The schema the records belong to.'),
        'records?': type(EnrichmentRecordSchema)
          .array()
          .describe('The page of enrichment records.'),
        'next_cursor?': type('string | null').describe(
          'Cursor for fetching the next page, or `null` if there are no more pages.',
        ),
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
    .input(type({ schema_id: type('string.uuid'), 'filename?': type('string') }))
    .output(
      type({
        'upload_id?': type('string.uuid').describe(
          'Unique identifier for the CSV upload operation.',
        ),
        'schema_id?': type('string.uuid').describe('The schema the CSV data is being uploaded to.'),
        'filename?': type('string | null').describe('Original filename of the uploaded CSV file.'),
        'size_bytes?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Size of the uploaded file in bytes.'),
        'status?': type('string').describe('Status of the upload operation.'),
        'accepted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when the upload was accepted.'),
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
    .input(type({ schema_id: type('string.uuid'), record_id: type('string') }))
    .output(type({ 'record?': EnrichmentRecordSchema })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': type('string'),
        'user_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'include[]?': type(
          "'services' | 'teams' | 'targets' | 'escalation_rule_assignment_strategies'",
        ),
        'sort_by?': type("'name' | 'name:asc' | 'name:desc'"),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ escalation_policies: type(EscalationPolicySchema).array() }),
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
    .input(type({ escalation_policy: EscalationPolicySchema }))
    .output(type({ escalation_policy: EscalationPolicySchema })),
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
      type({
        id: type('string'),
        'include[]?': type(
          "'services' | 'teams' | 'targets' | 'escalation_rule_assignment_strategies'",
        ),
      }),
    )
    .output(type({ escalation_policy: EscalationPolicySchema })),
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
    .input(type({ id: type('string'), escalation_policy: EscalationPolicySchema }))
    .output(type({ escalation_policy: EscalationPolicySchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort_by?': type(
          "'name:asc' | 'name:desc' | 'routes:asc' | 'routes:desc' | 'created_at:asc' | 'created_at:desc'",
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          'orchestrations?': type(
            type({
              'id?': type('string').describe('ID of the Orchestration.'),
              'self?': type('string.url').describe(
                'The API show URL at which the object is accessible',
              ),
              'name?': type('string').describe('Name of the Orchestration.'),
              'description?': type('string').describe(
                "A description of this Orchestration's purpose.",
              ),
              'team?': type({
                'id?': 'string',
                'type?': type('string').describe(
                  'A string that determines the schema of the object',
                ),
                'self?': type('string.url').describe(
                  'The API show URL at which the object is accessible',
                ),
              }).describe(
                'Reference to the team that owns the Orchestration. If none is specified, only admins have access.',
              ),
              'routes?': type('number.integer').describe(
                'Number of different Service Orchestration being routed to',
              ),
              'created_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date the Orchestration was created at.'),
              'created_by?': type({
                'id?': 'string',
                'type?': type('string').describe(
                  'A string that determines the schema of the object',
                ),
                'self?': type('string.url').describe(
                  'The API show URL at which the object is accessible',
                ),
              }).describe('Reference to the user that has created the Orchestration.'),
              'updated_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date the Orchestration was last updated.'),
              'updated_by?': type({
                'id?': 'string',
                'type?': type('string').describe(
                  'A string that determines the schema of the object',
                ),
                'self?': type('string.url').describe(
                  'The API show URL at which the object is accessible',
                ),
              }).describe('Reference to the user that has updated the Orchestration last.'),
              'version?': type('string').describe('Version of the Orchestration.'),
            }),
          ).array(),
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
    .input(type({ orchestration: OrchestrationSchema }))
    .output(type({ 'orchestration?': OrchestrationSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'orchestration?': OrchestrationSchema })),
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
    .input(type({ id: type('string'), orchestration: OrchestrationSchema }))
    .output(type({ 'orchestration?': OrchestrationSchema })),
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
    .input(type({ id: type('string') })),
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
    .input(type({ id: type('string') }))
    .output(
      type({ 'integrations?': type(OrchestrationIntegrationSchema).array(), 'total?': 'unknown' }),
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
      type({
        id: type('string'),
        integration: type({ label: type('string').describe('Name of the Integration.') }),
      }),
    )
    .output(type({ 'integration?': OrchestrationIntegrationSchema })),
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
    .input(type({ id: type('string'), integration_id: type('string') }))
    .output(type({ 'integration?': OrchestrationIntegrationSchema })),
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
      type({
        id: type('string'),
        integration_id: type('string'),
        integration: type({ label: type('string').describe('Name of the Integration.') }),
      }),
    )
    .output(type({ 'integration?': OrchestrationIntegrationSchema })),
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
    .input(type({ id: type('string'), integration_id: type('string') })),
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
      type({
        id: type('string'),
        source_id: type('string').describe(
          "The ID of the Event Orchestration you'll be moving the Integration away from",
        ),
        source_type: type("'orchestration'").describe('The type of of the `source_id` object'),
        integration_id: type('string').describe("The ID of the Integration you'll be moving"),
      }),
    )
    .output(
      type({ 'integrations?': type(OrchestrationIntegrationSchema).array(), 'total?': 'unknown' }),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
    .output(
      type(OrchestrationGlobalSchema).and(
        type({
          'warnings?': type(
            type(OrchestrationWarningIneligibleSchema).or(OrchestrationWarningInvalidDataSchema),
          ).array(),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
    .output(
      type(OrchestrationRouterSchema).and(
        type({
          'warnings?': type(OrchestrationWarningIneligibleSchema)
            .array()
            .describe(
              'List of applicable warnings messages for each rule using a feature not available on your account plan.',
            ),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
    .output(
      type(OrchestrationUnroutedSchema).and(
        type({
          'warnings?': type(OrchestrationWarningIneligibleSchema)
            .array()
            .describe(
              'List of applicable warnings messages for each rule using a feature not available on your account plan.',
            ),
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
    .input(type({ service_id: type('string'), 'include[]?': type("'migrated_metadata'") }))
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
    .input(type({ service_id: type('string') }))
    .output(
      type(ServiceOrchestrationSchema).and(
        type({
          'warnings?': type(
            type(OrchestrationWarningIneligibleSchema).or(OrchestrationWarningInvalidDataSchema),
          ).array(),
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
    .input(type({ service_id: type('string') }))
    .output(
      type({ 'active?': type('boolean').describe('The status of the service orchestration.') }),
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
    .input(type({ service_id: type('string') }))
    .output(
      type({ 'active?': type('boolean').describe('The status of the service orchestration.') }),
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'cache_variables?': type(
          type(
            type(OrchestrationCacheVariableRecentValueSchema).or(
              OrchestrationCacheVariableTriggerEventCountSchema,
            ),
          ).or(OrchestrationCacheVariableExternalDataSchema),
        ).array(),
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
      type({
        id: type('string'),
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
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
    .input(type({ id: type('string'), cache_variable_id: type('string') }))
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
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
      type({
        id: type('string'),
        cache_variable_id: type('string'),
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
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
    .input(type({ id: type('string'), cache_variable_id: type('string') })),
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
    .input(type({ id: type('string'), cache_variable_id: type('string') }))
    .output(
      type(
        type(
          type({
            cache_variable_data: type('string').describe(
              'The string value to set on an external data cache variable configured with `data_type: string`.',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date/time the cache variable data was last updated.'),
          }),
        ).or(
          type({
            cache_variable_data: type('number').describe(
              'The number value to set on an external data cache variable configured with `data_type: number`.',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date/time the cache variable data was last updated.'),
          }),
        ),
      ).or(
        type({
          cache_variable_data: type('boolean').describe(
            'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
          ),
          'updated_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date/time the cache variable data was last updated.'),
        }),
      ),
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
    .input(type({ id: type('string'), cache_variable_id: type('string') })),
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
    .input(type({ id: type('string'), cache_variable_id: type('string') })),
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
    .input(type({ service_id: type('string') }))
    .output(
      type({
        'cache_variables?': type(
          type(
            type(OrchestrationCacheVariableRecentValueSchema).or(
              OrchestrationCacheVariableTriggerEventCountSchema,
            ),
          ).or(OrchestrationCacheVariableExternalDataSchema),
        ).array(),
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
      type({
        service_id: type('string'),
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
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
    .input(type({ service_id: type('string'), cache_variable_id: type('string') }))
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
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
      type({
        service_id: type('string'),
        cache_variable_id: type('string'),
        cache_variable: type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
      }),
    )
    .output(
      type({
        'cache_variable?': type(
          type(OrchestrationCacheVariableRecentValueSchema).or(
            OrchestrationCacheVariableTriggerEventCountSchema,
          ),
        ).or(OrchestrationCacheVariableExternalDataSchema),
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
    .input(type({ service_id: type('string'), cache_variable_id: type('string') })),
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
    .input(type({ service_id: type('string'), cache_variable_id: type('string') }))
    .output(
      type(
        type(
          type({
            cache_variable_data: type('string').describe(
              'The string value to set on an external data cache variable configured with `data_type: string`.',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date/time the cache variable data was last updated.'),
          }),
        ).or(
          type({
            cache_variable_data: type('number').describe(
              'The number value to set on an external data cache variable configured with `data_type: number`.',
            ),
            'updated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date/time the cache variable data was last updated.'),
          }),
        ),
      ).or(
        type({
          cache_variable_data: type('boolean').describe(
            'The boolean value to set on an external data cache variable configured with `data_type: boolean`.',
          ),
          'updated_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date/time the cache variable data was last updated.'),
        }),
      ),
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
    .input(type({ service_id: type('string'), cache_variable_id: type('string') })),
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
    .input(type({ service_id: type('string'), cache_variable_id: type('string') })),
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'enablements?': type(FeatureEnablementSchema)
          .array()
          .describe('Array of feature enablement settings.'),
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
      type({
        id: type('string'),
        feature_name: type("'aiops'"),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(type({ 'enablement?': FeatureEnablementSchema })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(type({ extension_schemas: type(ExtensionSchemaSchema).array() })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'privileges'[]"),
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
    .input(type({ event_enrichment: EventEnrichmentSchema }))
    .output(type({ 'event_enrichment?': EventEnrichmentSchema })),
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
    .input(type({ 'default?': type(EventEnrichmentReferenceSchema).or('null') }))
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
      type({
        id: type('string'),
        'include[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'privileges'[]"),
      }),
    )
    .output(type({ 'event_enrichment?': EventEnrichmentSchema })),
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
    .input(type({ id: type('string'), event_enrichment: EventEnrichmentSchema }))
    .output(type({ 'event_enrichment?': EventEnrichmentSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'association_type?': type("'service' | 'event_orchestration'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'associations?': type(EventEnrichmentAssociationSchema).array(),
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'more?': 'boolean',
        'total?': 'number.integer | null',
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
    .input(
      type({ id: type('string'), associations: type(EventEnrichmentAssociationSchema).array() }),
    )
    .output(type({ 'status?': "'created'" })),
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
    .input(
      type({ id: type('string'), associations: type(EventEnrichmentAssociationSchema).array() }),
    )
    .output(type({ 'status?': "'ok'" })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'orchestration_path?': EventEnrichmentOrchestrationPathSchema })),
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
    .input(type({ id: type('string'), orchestration_path: EventEnrichmentOrchestrationPathSchema }))
    .output(type({ 'orchestration_path?': EventEnrichmentOrchestrationPathSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ extension_schema: ExtensionSchemaSchema })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': type('string'),
        'extension_object_id?': type('string'),
        'extension_schema_id?': type('string'),
        'include[]?': type("'extension_objects' | 'extension_schemas'"),
      }),
    )
    .output(type(PaginationSchema).and(type({ extensions: type(ExtensionSchema).array() }))),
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
    .input(type({ extension: ExtensionSchema }))
    .output(type({ extension: ExtensionSchema })),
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
      type({
        id: type('string'),
        'include[]?': type("'extension_schemas' | 'extension_objects' | 'temporarily_disabled'"),
      }),
    )
    .output(type({ extension: ExtensionSchema })),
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
    .input(type({ id: type('string'), extension: ExtensionSchema }))
    .output(type({ extension: ExtensionSchema })),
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
    .input(type({ id: type('string') })),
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
    .input(type({ id: type('string') }))
    .output(type({ extension: ExtensionSchema })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': type('string'),
        'include[]?': type("'steps' | 'team'"),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ incident_workflows: type(IncidentWorkflowSchema).array() }),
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
    .input(type({ incident_workflow: IncidentWorkflowSchema }))
    .output(type({ incident_workflow: IncidentWorkflowSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ incident_workflow: IncidentWorkflowSchema })),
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
    .input(type({ id: type('string'), incident_workflow: IncidentWorkflowSchema }))
    .output(type({ incident_workflow: IncidentWorkflowSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        incident_workflow_instance: type({
          'id?': type('string').describe(
            'An identifier to help differentiate between workflow executions.',
          ),
          'incident?': type({ id: 'string', 'type?': "'incident_reference'" }),
        }),
      }),
    )
    .output(type({ incident_workflow_instance: IncidentWorkflowInstanceSchema })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'keyword?': type('string'),
      }),
    )
    .output(
      type(CursorPaginationSchema).and(
        type({
          'more?': type('boolean').describe('Indicates if there are additional records to return'),
          'actions?': type(IncidentWorkflowActionSchema).array(),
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
    .input(type({ id: type('string') }))
    .output(type({ 'action?': IncidentWorkflowActionSchema })),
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
      type({
        'workflow_id?': type('string'),
        'incident_id?': type('string'),
        'service_id?': type('string'),
        'trigger_type?': type("'manual' | 'conditional' | 'incident_type'"),
        'workflow_name_contains?': type('string'),
        'is_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': type(
          "'workflow_id' | 'workflow_id asc' | 'workflow_id desc' | 'workflow_name' | 'workflow_name asc' | 'workflow_name desc'",
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
      }),
    )
    .output(
      type(CursorPaginationSchema).and(
        type({
          'more?': type('boolean').describe('Indicates if there are additional records to return'),
          'triggers?': type(IncidentWorkflowTriggerSchema).array(),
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
      type({
        trigger: type('unknown').and(
          type({
            'type?': "'workflow_trigger'",
            'trigger_type?': "'conditional' | 'manual' | 'incident_type'",
            'condition?': type('string').describe(
              'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
            ),
            'trigger_url?': 'string.url',
            'incident_types?': type('string[]').describe(
              'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
            ),
            'workflow?': type({ 'id?': 'string' }).describe(
              'Workflow to start when this trigger is invoked',
            ),
            'services?': type(type({ 'id?': 'string' }))
              .array()
              .describe(
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              ),
            'is_subscribed_to_all_services?': type('boolean').describe(
              'Indicates that the Trigger should be associated with All Services',
            ),
            'permissions?': type({
              'restricted?': type('boolean').describe(
                'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
              ),
              'team_id?': type('string').describe(
                'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
              ),
            }).describe(
              'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            ),
            'is_disabled?': type('boolean').describe(
              'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to set this\nproperty independently. This behavior is deprecated. This property\'s value will be set based on the \n"is_enabled" property of the workflow to which this trigger belongs.\n',
            ),
          }),
        ),
      }),
    )
    .output(type({ trigger: IncidentWorkflowTriggerSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'trigger?': IncidentWorkflowTriggerSchema })),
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
      type({
        id: type('string'),
        trigger: type('unknown').and(
          type({
            'type?': "'workflow_trigger'",
            'trigger_type_name?': type('string').describe(
              'Human readable name for the trigger type',
            ),
            'condition?': type('string').describe(
              'A PCL condition string.\n\nIf specified, the trigger will execute when the condition is met on an incident.\n\nIf unspecified, the trigger will execute on incident creation.\n\nRequired if trigger_type is “conditional”, not allowed for other trigger types.\n',
            ),
            'services?': type(type({ 'id?': 'string' }))
              .array()
              .describe(
                'An optional array of Services associated with this workflow. Incidents in any of the listed Services are eligible to fire this Trigger',
              ),
            'is_subscribed_to_all_services?': type('boolean').describe(
              'Indicates that the Trigger should be associated with All Services',
            ),
            'permissions?': type({
              'restricted?': type('boolean').describe(
                'If true, indicates that the Trigger can only be started by authorized Users. If false, any user can start this Trigger. Applicable only to manual Triggers.',
              ),
              'team_id?': type('string').describe(
                'The ID of the team whose members can manually start this Trigger. Required and allowed if and only if permissions.restricted is true.',
              ),
            }).describe(
              'An object detailing who can start this Trigger. Applicable only to manual Triggers.',
            ),
            'is_disabled?': type('boolean').describe(
              'Indicates whether the Trigger is disabled or not. A previous API version allowed callers to update this\nproperty independently. This behavior is deprecated. To update this property set "is_enabled" on the workflow\nto which this trigger belongs.\n',
            ),
            'incident_types?': type('string[]').describe(
              'An optional array of Incident Types associated with the trigger when it is of type `incident_type`.',
            ),
          }),
        ),
      }),
    )
    .output(type({ trigger: IncidentWorkflowTriggerSchema })),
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
    .input(type({ id: type('string') })),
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
    .input(type({ id: type('string'), service: type({ 'id?': 'string' }) }))
    .output(type({ trigger: IncidentWorkflowTriggerSchema })),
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
    .input(type({ trigger_id: type('string'), service_id: type('string') }))
    .output(type({ trigger: IncidentWorkflowTriggerSchema })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'date_range?': type("'all'"),
        'incident_key?': type('string'),
        'service_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'urgencies[]?': type("'high' | 'low'"),
        'time_zone?': type('string'),
        'statuses[]?': type("'triggered' | 'acknowledged' | 'resolved'"),
        'sort_by?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]')
              .and(type('unknown[] <= 2'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        'include[]?': type(
          "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
        ),
        'since?': type('string'),
        'until?': type('string'),
      }),
    )
    .output(type(PaginationSchema).and(type({ incidents: type(IncidentSchema).array() }))),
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
      type({
        incident: type({
          type: "'incident'",
          title: type('string').describe(
            'A succinct description of the nature, symptoms, cause, or effect of the incident.',
          ),
          service: ServiceReferenceSchema,
          'priority?': PriorityReferenceSchema,
          'urgency?': type("'high' | 'low'").describe('The urgency of the incident'),
          'body?': IncidentBodySchema,
          'incident_key?': type('string').describe(
            'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
          ),
          'assignments?': type(type({ 'assignee?': UserReferenceSchema }))
            .array()
            .describe(
              'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
            ),
          'incident_type?': IncidentTypeReferenceSchema,
          'escalation_policy?': EscalationPolicyReferenceSchema,
          'conference_bridge?': ConferenceBridgeSchema,
        }).describe('Details of the incident to be created.'),
      }),
    )
    .output(type({ incident: IncidentSchema })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        incidents: type(
          type({
            id: type('string').describe('The id of the incident to update.'),
            type: type("'incident' | 'incident_reference'").describe('The incident type.'),
            'status?': type("'resolved' | 'acknowledged' | 'triggered'").describe(
              'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
            ),
            'resolution?': type('string').describe(
              "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
            ),
            'title?': type('string').describe(
              'A succinct description of the nature, symptoms, cause, or effect of the incident.',
            ),
            'priority?': type(
              type({
                id: type('string').describe('The ID of the priority.'),
                'name?': type('string').describe('The user-provided short name of the priority.'),
                type: type("'priority' | 'priority_reference'").describe(
                  'The type of the reference.',
                ),
              }),
            )
              .or(
                type('string').describe(
                  'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                ),
              )
              .describe(
                'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
              ),
            'escalation_level?': type('number.integer').describe(
              'Escalate the incident to this level in the escalation policy.',
            ),
            'assignments?': type(type({ 'assignee?': UserReferenceSchema }))
              .array()
              .describe('Assign the incident to these assignees.'),
            'incident_type?': IncidentTypeReferenceSchema,
            'escalation_policy?': EscalationPolicyReferenceSchema,
            'urgency?': type("'high' | 'low'").describe('The urgency of the incident.'),
            'conference_bridge?': ConferenceBridgeSchema,
          }),
        )
          .array()
          .describe('An array of incidents, including the parameters to update.'),
      }),
    )
    .output(type(PaginationSchema).and(type({ incidents: type(IncidentSchema).array() }))),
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
      type({
        id: type('string'),
        'include[]?': type(
          "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'custom_fields' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
        ),
      }),
    )
    .output(type({ incident: IncidentSchema })),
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
      type({
        id: type('string'),
        incident: type({
          type: type("'incident' | 'incident_reference'").describe('The incident type.'),
          'status?': type("'resolved' | 'acknowledged' | 'triggered'").describe(
            'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
          ),
          'priority?': type(
            type({
              id: type('string').describe('The ID of the priority.'),
              'name?': type('string').describe('The user-provided short name of the priority.'),
              type: type("'priority' | 'priority_reference'").describe(
                'The type of the reference.',
              ),
            }),
          )
            .or(
              type('string').describe(
                'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
              ),
            )
            .describe(
              'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
            ),
          'resolution?': type('string').describe(
            "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
          ),
          'title?': type('string').describe('The new title of the incident.'),
          'escalation_level?': type('number.integer').describe(
            'Escalate the incident to this level in the escalation policy.',
          ),
          'assignments?': type(type({ 'assignee?': UserReferenceSchema }))
            .array()
            .describe('Assign the incident to these assignees.'),
          'incident_type?': IncidentTypeReferenceSchema,
          'escalation_policy?': EscalationPolicyReferenceSchema,
          'urgency?': type("'high' | 'low'").describe('The urgency of the incident.'),
          'conference_bridge?': ConferenceBridgeSchema,
          'service?': type({
            id: type('string').describe('The ID of the service.'),
            type: type("'service_reference'").describe('The type of the reference.'),
          }).describe('Assign the incident to this service.'),
        }).describe('The parameters of the incident to update.'),
      }),
    )
    .output(type({ incident: IncidentSchema })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'alert_key?': type('string'),
        'statuses[]?': type("'triggered' | 'resolved'"),
        'sort_by?': type(
          "'created_at' | 'resolved_at' | 'created_at:asc' | 'created_at:desc' | 'resolved_at:asc' | 'resolved_at:desc'",
        ),
        'include[]?': type("'services' | 'first_trigger_log_entries' | 'incidents'"),
      }),
    )
    .output(type(PaginationSchema).and(type({ alerts: type(AlertSchema).array() }))),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        alerts: type(AlertUpdateSchema)
          .array()
          .describe('An array of alerts, including the parameters to update for each alert.'),
      }),
    )
    .output(type(PaginationSchema).and(type({ alerts: type(AlertSchema).array() }))),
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
    .input(type({ id: type('string'), alert_id: type('string') }))
    .output(type({ alert: AlertSchema })),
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
    .input(type({ id: type('string'), alert_id: type('string'), alert: AlertUpdateSchema }))
    .output(type({ alert: AlertSchema })),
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
      type({
        id: type('string'),
        business_service_id: type('string'),
        relation: type("'impacted' | 'not_impacted'"),
      }),
    )
    .output(type({ 'relation?': "'impacted' | 'not_impacted'" }).describe('')),
  getIncidentsIdBusinessServicesImpacts: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/business_services/impacts',
      tags: ['Incidents'],
      summary: 'List Business Services impacted by the given Incident',
      description:
        'Retrieve a list of Business Services that are being impacted by the given Incident.\nScoped OAuth requires: `incidents.read`\n',
    })
    .input(type({ id: type('string') }))
    .output(type(CursorPaginationSchema).and(type({ 'services?': type(ImpactSchema).array() }))),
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
    .input(type({ id: type('string') }))
    .output(type({ custom_fields: type(CustomFieldsFieldValueSchema).array() })),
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
      type({
        id: type('string'),
        custom_fields: type(CustomFieldsEditableFieldValueSchema).array(),
      }),
    )
    .output(type({ custom_fields: type(CustomFieldsFieldValueSchema).array() })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'time_zone?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_overview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': type("'incidents' | 'services' | 'channels' | 'teams'"),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          log_entries: type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(AcknowledgeLogEntrySchema).or(
                                            AnnotateLogEntrySchema,
                                          ),
                                        ).or(AssignLogEntrySchema),
                                      ).or(DelegateLogEntrySchema),
                                    ).or(EscalateLogEntrySchema),
                                  ).or(ExhaustEscalationPathLogEntrySchema),
                                ).or(NotifyLogEntrySchema),
                              ).or(ReachAckLimitLogEntrySchema),
                            ).or(ReachTriggerLimitLogEntrySchema),
                          ).or(RepeatEscalationPathLogEntrySchema),
                        ).or(ResolveLogEntrySchema),
                      ).or(SnoozeLogEntrySchema),
                    ).or(TriggerLogEntrySchema),
                  ).or(UnacknowledgeLogEntrySchema),
                ).or(UrgencyChangeLogEntrySchema),
              ).or(FieldValueChangeLogEntrySchema),
            ).or(CustomFieldValueChangeLogEntrySchema),
          ).array(),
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
      type({
        id: type('string'),
        source_incidents: type(IncidentReferenceSchema)
          .array()
          .describe(
            'The source incidents that will be merged into the target incident and resolved.',
          ),
      }),
    )
    .output(type({ incident: IncidentReferenceSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ notes: type(IncidentNoteSchema).array() })),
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
      type({
        id: type('string'),
        note: type({ content: type('string').describe('The note content') }),
      }),
    )
    .output(type({ note: IncidentNoteSchema })),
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
      type({
        id: type('string'),
        note_id: type('string'),
        note: type({ content: type('string').describe('The note content') }),
      }),
    )
    .output(type({ note: IncidentNoteSchema })),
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
    .input(type({ id: type('string'), note_id: type('string') })),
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
      type({
        id: type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'additional_details[]?': type("'incident'"),
      }),
    )
    .output(
      type({
        'outlier_incident?': type({
          'incident?': IncidentSchema,
          'incident_template?': type({
            'id?': 'string',
            'cluster_id?': type('string').describe(
              'The cluster the Incident Template pattern belongs to',
            ),
            'mined_text?': type('string').describe('The Incident Template mined pattern text'),
          }),
        }).describe(
          'Outlier Incident information calculated over the same Service as the given Incident.',
        ),
      }).describe(''),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 999'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'past_incidents?': type(
          type({
            'incident?': type({
              'id?': type('string').describe('The globally unique identifier of the incident'),
              'created_at?': type('string').describe(
                'The date/time the incident was first triggered',
              ),
              'self?': type('string').describe('The URL at which the object is accessible'),
              'title?': type('string').describe(
                'The description of the nature, symptoms, cause, or effect of the incident',
              ),
            }).describe('Incident model reference'),
            'score?': type('number').describe(
              'The computed similarity score associated with the incident and parent incident ',
            ),
          }),
        )
          .array()
          .describe('Aggregate of past incidents'),
        'total?': type('number').describe(
          'The total number of Past Incidents if the total parameter was set in the request',
        ),
        'limit?': type('number').describe('The maximum number of Incidents requested'),
      }).describe(''),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'change_events?': type(
          type(ChangeEventSchema).and(
            type({
              'correlation_reason?': type({
                'reason?': type("'most_recent' | 'related_service' | 'intelligent'").describe(
                  'The reason a change event was determined to be related to the given incident.',
                ),
              }),
            }),
          ),
        ).array(),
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
    .input(type({ id: type('string'), 'additional_details[]?': type("'incident'") }))
    .output(
      type({
        'related_incidents?': type(
          type({
            'incident?': IncidentSchema,
            'relationships?': type(
              type({
                'type?': type("'machine_learning_inferred' | 'service_dependency'").describe(
                  'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
                ),
                'metadata?': type(RelatedIncidentMachineLearningRelationshipSchema).or(
                  RelatedIncidentServiceDependencyRelationshipSchema,
                ),
              }),
            )
              .array()
              .describe('A list of reasons for why the Incident is considered related.'),
          }),
        )
          .array()
          .describe('A list of Related Incidents and their relationships.'),
      }).describe(''),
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
      type({
        id: type('string'),
        requester_id: type('string').describe('The user id of the requester.'),
        message: type('string').describe('The message sent with the responder request.'),
        responder_request_targets: type('unknown').describe(
          'The array of targets the responder request is sent to.',
        ),
      }),
    )
    .output(type({ responder_request: ResponderRequestSchema })),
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
      type({
        id: type('string'),
        requester_id: type('string').describe('The user id of the requester.'),
        responder_request_targets: type(
          type({
            type: type("'user_reference' | 'escalation_policy_reference'").describe(
              'The type of target (either a user or an escalation policy)',
            ),
            id: type('string').describe('The id of the user or escalation policy'),
          }),
        )
          .array()
          .describe('The array of targets to cancel.'),
      }),
    )
    .output(
      type({
        responder_request_targets: type(
          type({
            type: type("'user_reference' | 'escalation_policy_reference'").describe(
              'The type of target (either a user or an escalation policy)',
            ),
            id: type('string').describe('The id of the user or escalation policy'),
            result: type("'cancelled' | 'joined' | 'declined' | 'not_found'").describe(
              'The result of the cancellation attempt',
            ),
          }),
        )
          .array()
          .describe('The array of targets with their cancellation results.'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': type('string'),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'started' | 'in_review' | 'completed'").array(),
        ),
        'status_not?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'started' | 'in_review' | 'completed'").array(),
        ),
        'status_not_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'has_open_action_items?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        incident_reviews: type(IncidentReviewListItemSchema).array(),
        'limit?': type('number.integer').describe('The number of results per page requested.'),
        'more?': type('boolean').describe(
          'Whether more Post-Incident Reviews exist after this page.',
        ),
        'next_cursor?': type('string | null').describe(
          'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': type('string'),
        'assignee?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'assignee_not?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'assignee_not_empty?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status_not?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status_not_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        action_items: type(IncidentReviewActionItemSchema).array(),
        'limit?': type('number.integer').describe('The number of results per page requested.'),
        'more?': type('boolean').describe('Whether more action items exist after this page.'),
        'next_cursor?': type('string | null').describe(
          'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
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
    .input(type({ id: type('string') }))
    .output(type({ incident_review: IncidentReviewSchema })),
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
      type({
        id: type('string'),
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The title of the Post-Incident Review.'),
        'owner_user_id?': type('string').describe(
          'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
        ),
      }),
    )
    .output(type({ incident_review: IncidentReviewSchema })),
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
      type({
        id: type('string'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The updated title of the Post-Incident Review.'),
        'status?': type("'started' | 'in_review' | 'completed'").describe(
          'The updated status of the Post-Incident Review.',
        ),
      }),
    )
    .output(type({ incident_review: IncidentReviewSchema })),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': type('string'),
      }),
    )
    .output(
      type({
        action_items: type(IncidentReviewActionItemSchema).array(),
        'limit?': type('number.integer').describe('The number of results per page requested.'),
        'more?': type('boolean').describe('Whether more action items exist after this page.'),
        'next_cursor?': type('string | null').describe(
          'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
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
      type({
        id: type('string'),
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The title of the marker.'),
        'type?': type('string').describe(
          'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
        ),
        notes: type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .describe(
            'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
          ),
      }),
    )
    .output(type({ marker: IncidentReviewMarkerSchema })),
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
    .input(type({ id: type('string'), 'format?': type("'enhanced' | 'raw'") }))
    .output(
      type({
        scribe_transcripts: type(
          type({
            scribe_id: type('string').describe('The ID of the Scribe.'),
            format: type("'enhanced' | 'raw'").describe(
              'The transcript format that `download_url` corresponds to.',
            ),
            'started_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time the Scribe started.'),
            'ended_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('The time the Scribe ended.'),
            download_url: type('string | null').describe(
              'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
            ),
          }),
        )
          .array()
          .describe('The Scribe transcripts associated with the incident.'),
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
      type({
        id: type('string'),
        duration: type('number.integer >= 1 & number.integer <= 604800').describe(
          'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
        ),
      }),
    )
    .output(type({ incident: IncidentSchema })),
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
      type({
        id: type('string'),
        message: type('string').describe('The message to be posted as a status update.'),
        'subject?': type('string').describe(
          'The subject to be sent for the custom html email status update. Required if sending custom html email.',
        ),
        'html_message?': type('string').describe(
          'The html content to be sent for the custom html email status update. Required if sending custom html email.',
        ),
      }),
    )
    .output(type({ status_update: StatusUpdateSchema })),
  getIncidentsIdStatusUpdatesSubscribers: oc
    .route({
      method: 'GET',
      path: '/incidents/{id}/status_updates/subscribers',
      tags: ['Incidents'],
      summary: 'List Notification Subscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Incident.\n\n<!-- theme: warning -->\n> Users must be added through `POST /incident/{id}/status_updates/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(type({ id: type('string') }))
    .output(
      type(
        type(PaginationSchema).and(
          type({ 'subscribers?': type(NotificationSubscriberWithContextSchema).array() }),
        ),
      ).and(
        type({
          'account_id?': type('string').describe(
            'The ID of the account belonging to the subscriber entity',
          ),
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
      type({
        id: type('string'),
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() })),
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
      type({
        id: type('string'),
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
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
    .input(type({ 'filter?': type("'enabled' | 'disabled' | 'all'") }))
    .output(type({ incident_types: type(IncidentTypeSchema).array() })),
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
      type({
        incident_type: type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
            ),
          display_name: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
            ),
          parent_type: type('string').describe(
            'The parent type of the Incident Type. Either name or id of the parent type can be used.',
          ),
          'enabled?': type('boolean').describe(
            'Whether the Incident Type is enabled. Defaults to true if not provided.',
          ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('The description of the Incident Type.'),
        }).describe('Details of the incident type to be created.'),
      }),
    )
    .output(type({ incident_type: IncidentTypeSchema })),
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
    .input(type({ type_id_or_name: type('string') }))
    .output(type({ incident_type: IncidentTypeSchema })),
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
      type({
        type_id_or_name: type('string'),
        incident_type: type({
          'display_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The display name of the Incident Type.'),
          'enabled?': type('boolean').describe(
            'Whether the Incident Type is enabled. Defaults to true if not provided.',
          ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('The description of the Incident Type.'),
        }).describe('Details of the incident type to be created.'),
      }),
    )
    .output(type({ incident_type: IncidentTypeSchema })),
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
    .input(type({ type_id_or_name: type('string'), 'include[]?': type("'field_options'") }))
    .output(type({ fields: type(IncidentTypeCustomFieldWithOptionsSchema).array() })),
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
      type({
        type_id_or_name: type('string'),
        field: type({
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The name of the custom field.'),
          display_name: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The display name of the Incident Type.'),
          data_type: type('string').describe('The data type of the custom field.'),
          field_type: type(
            "'single_value' | 'single_value_fixed' | 'multi_value' | 'multi_value_fixed'",
          ).describe('The field type of the custom field.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('The description of the custom field.'),
          'enabled?': type('boolean').describe('Whether the custom field is enabled.'),
          'default_value?': type('string').describe('The default value of the custom field.'),
          'field_options?': type(CustomFieldsFieldOptionSchema)
            .array()
            .describe(
              'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
            ),
        }).describe('Details of the custom field to be created.'),
      }),
    )
    .output(type({ field: IncidentTypeCustomFieldsSchema })),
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
      type({
        type_id_or_name: type('string'),
        field_id: type('string'),
        'include[]?': type("'field_options'"),
      }),
    )
    .output(type({ field: IncidentTypeCustomFieldWithOptionsSchema })),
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
      type({
        type_id_or_name: type('string'),
        field_id: type('string'),
        field: type({
          'display_name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The display name of the Incident Type.'),
          'enabled?': type('boolean').describe('Whether the Incident Type is enabled.'),
          'default_value?': type('string').describe('The default value of the custom field.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('The description of the custom field.'),
          'field_options?': type(CustomFieldsFieldOptionSchema)
            .array()
            .describe(
              'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
            ),
        }).describe('Details of the custom field to be updated.'),
      }),
    )
    .output(type({ field: IncidentTypeCustomFieldWithOptionsSchema })),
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
    .input(type({ type_id_or_name: type('string'), field_id: type('string') })),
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
    .input(type({ type_id_or_name: type('string'), field_id: type('string') }))
    .output(type({ field_options: type(CustomFieldsFieldOptionSchema).array() })),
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
      type({
        type_id_or_name: type('string'),
        field_id: type('string'),
        field_option: type({
          data: type({
            data_type: type('string').describe(
              'The data type of the Field Option for the Custom Field.',
            ),
            value: type('string').describe('The value of the Field Option for the Custom Field.'),
          }),
        }).describe('Details of the field option to be created.'),
      }),
    )
    .output(type({ field_option: CustomFieldsEditableFieldOptionSchema })),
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
      type({
        type_id_or_name: type('string'),
        field_option_id: type('string'),
        field_id: type('string'),
      }),
    )
    .output(type({ field_option: CustomFieldsEditableFieldOptionSchema })),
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
      type({
        type_id_or_name: type('string'),
        field_option_id: type('string'),
        field_id: type('string'),
        field_option: type({
          data: type({
            data_type: type('string').describe(
              'The data type of the Field Option on the Custom Field.',
            ),
            value: type('string').describe('The value of the Field Option on the Custom Field.'),
          }),
        }).describe('Details of the field option on a custom field to be updated.'),
      }),
    )
    .output(type({ field_option: CustomFieldsEditableFieldOptionSchema })),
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
      type({
        type_id_or_name: type('string'),
        field_option_id: type('string'),
        field_id: type('string'),
      }),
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
    .input(type({ 'include[]?': type("'field_options'") }))
    .output(type({ fields: type(CustomFieldsFieldWithOptionsSchema).array() })),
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
    .input(type({ field: CustomFieldsFieldWithOptionsSchema }))
    .output(type({ field: CustomFieldsFieldWithOptionsSchema })),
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
    .input(type({ field_id: type('string'), 'include[]?': type("'field_options'") }))
    .output(type({ field: CustomFieldsFieldWithOptionsSchema })),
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
    .input(type({ field_id: type('string'), field: CustomFieldsEditableFieldSchema }))
    .output(type({ field: CustomFieldsFieldSchema })),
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
    .input(type({ field_id: type('string') })),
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
    .input(type({ field_id: type('string') }))
    .output(type({ field_options: type(CustomFieldsFieldOptionSchema).array() })),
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
    .input(type({ field_id: type('string'), field_option: CustomFieldsFieldOptionSchema }))
    .output(type({ field_option: CustomFieldsFieldOptionSchema })),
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
      type({
        field_id: type('string'),
        field_option_id: type('string'),
        field_option: CustomFieldsEditableFieldOptionSchema,
      }),
    )
    .output(type({ field_option: CustomFieldsFieldOptionSchema })),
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
    .input(type({ field_id: type('string'), field_option_id: type('string') })),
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
    .output(
      type({ ip_allow_lists: type(type(IpAllowListSchema).array()).and(type('unknown[] <= 1')) }),
    ),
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
    .input(type({ ip_allow_list: IpAllowListSchema }))
    .output(type({ ip_allow_list: IpAllowListSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ ip_allow_list: IpAllowListSchema })),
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
    .input(type({ id: type('string'), ip_allow_list: IpAllowListUpdateSchema }))
    .output(type({ ip_allow_list: IpAllowListSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(
        type({
          'license_allocations?': type(
            type({
              user: UserReferenceSchema,
              license: 'unknown',
              allocated_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Indicates the date and time the License was allocated to the User'),
            }),
          ).array(),
        }),
      ).and(PaginationSchema),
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
    .output(type({ 'licenses?': type(LicenseWithCountsSchema).array() })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'time_zone?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_overview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': type("'incidents' | 'services' | 'channels' | 'teams'"),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          log_entries: type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(AcknowledgeLogEntrySchema).or(AnnotateLogEntrySchema),
                                    ).or(AssignLogEntrySchema),
                                  ).or(DelegateLogEntrySchema),
                                ).or(EscalateLogEntrySchema),
                              ).or(ExhaustEscalationPathLogEntrySchema),
                            ).or(NotifyLogEntrySchema),
                          ).or(ReachAckLimitLogEntrySchema),
                        ).or(ReachTriggerLimitLogEntrySchema),
                      ).or(RepeatEscalationPathLogEntrySchema),
                    ).or(ResolveLogEntrySchema),
                  ).or(SnoozeLogEntrySchema),
                ).or(TriggerLogEntrySchema),
              ).or(UnacknowledgeLogEntrySchema),
            ).or(UrgencyChangeLogEntrySchema),
          ).array(),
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
      type({
        id: type('string'),
        'time_zone?': type('string'),
        'include[]?': type("'incidents' | 'services' | 'channels' | 'teams'"),
      }),
    )
    .output(
      type({
        log_entry: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(type(AcknowledgeLogEntrySchema).or(AnnotateLogEntrySchema)).or(
                                  AssignLogEntrySchema,
                                ),
                              ).or(DelegateLogEntrySchema),
                            ).or(EscalateLogEntrySchema),
                          ).or(ExhaustEscalationPathLogEntrySchema),
                        ).or(NotifyLogEntrySchema),
                      ).or(ReachAckLimitLogEntrySchema),
                    ).or(ReachTriggerLimitLogEntrySchema),
                  ).or(RepeatEscalationPathLogEntrySchema),
                ).or(ResolveLogEntrySchema),
              ).or(SnoozeLogEntrySchema),
            ).or(TriggerLogEntrySchema),
          ).or(UnacknowledgeLogEntrySchema),
        ).or(UrgencyChangeLogEntrySchema),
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
      type({
        id: type('string'),
        channel: type({
          details: type('string').describe('New channel details'),
          type: type("'web_trigger' | 'mobile'").describe(
            'Channel type. Cannot be changed and must match the present value.',
          ),
        }).describe('The parameters to update.'),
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
      type({
        'query?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'service_ids[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include[]?': type("'teams' | 'services' | 'users'"),
        'filter?': type("'past' | 'future' | 'ongoing' | 'open' | 'all'"),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ maintenance_windows: type(MaintenanceWindowSchema).array() }),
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
    .input(type({ maintenance_window: MaintenanceWindowSchema }))
    .output(type({ maintenance_window: MaintenanceWindowSchema })),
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
    .input(type({ id: type('string'), 'include[]?': type("'teams' | 'services' | 'users'") }))
    .output(type({ maintenance_window: MaintenanceWindowSchema })),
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
    .input(type({ id: type('string'), maintenance_window: MaintenanceWindowSchema }))
    .output(type({ maintenance_window: MaintenanceWindowSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'time_zone?': type('string'),
        since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter?': type(
          "'sms_notification' | 'email_notification' | 'phone_notification' | 'push_notification'",
        ),
        'include[]?': type("'users'"),
      }),
    )
    .output(type(PaginationSchema).and(type({ notifications: type(NotificationSchema).array() }))),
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
    .input(type({ user_id: type('string'), type: type("'mobile' | 'web'") }))
    .output(type({ 'status?': 'string' })),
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
      type({
        'requested_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        'time_zone?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': type("'escalation_policies' | 'users' | 'schedules'"),
        'user_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'escalation_policy_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'schedule_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'earliest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ oncalls: type(OncallSchema).array() }))),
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
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'service_id?': type('string'),
        'suspended_by?': type("'auto_pause' | 'rules'"),
      }),
    )
    .output(
      type({
        'paused_incident_reporting_alerts?': type({
          'since?': type('string').describe(
            'The start of the date range over which the report data is represented.',
          ),
          'until?': type('string').describe(
            'The end of the date range over which the report data is represented.',
          ),
          'triggered_after_pause_alerts?': type(
            type({
              'id?': type('string').describe('The Alert ID'),
              'service_id?': type('string').describe("The Alert's Service ID"),
              'created_at?': type('string').describe('The date/time the Alert was created'),
            }),
          )
            .array()
            .describe('An array of Alerts that were triggered after being paused.'),
          'resolved_after_pause_alerts?': type(
            type({
              'id?': type('string').describe('The Alert ID'),
              'service_id?': type('string').describe("The Alert's Service ID"),
              'created_at?': type('string').describe('The date/time the Alert was created'),
            }),
          )
            .array()
            .describe('An array of Alerts that were resolved after being paused.'),
        }).describe(
          'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
        ),
      }).describe(''),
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
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'service_id?': type('string'),
        'suspended_by?': type("'auto_pause' | 'rules'"),
      }),
    )
    .output(
      type({
        'paused_incident_reporting_counts?': type({
          'since?': type('string').describe(
            'The start of the date range over which the report data is represented.',
          ),
          'until?': type('string').describe(
            'The end of the date range over which the report data is represented.',
          ),
          'paused_count?': type('number').describe(
            'The total number of paused Alerts for the Account or Servce.',
          ),
          'triggered_after_pause_count?': type('number').describe(
            'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
          ),
          'resolved_after_pause_count?': type('number').describe(
            'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
          ),
        }).describe(
          'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
        ),
      }).describe(''),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ priorities: type(PrioritySchema).array() }))),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ 'rulesets?': type(RulesetSchema).array() }))),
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
    .input(type({ ruleset: type(RulesetSchema).and(type({ name: 'unknown' })) }))
    .output(type({ 'ruleset?': RulesetSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'ruleset?': RulesetSchema })),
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
    .input(type({ id: type('string'), ruleset: RulesetSchema }))
    .output(type({ 'ruleset?': RulesetSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          'rules?': type(EventRuleSchema)
            .array()
            .describe('The paginated list of rules of the Ruleset.'),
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
    .input(type({ id: type('string'), rule: EventRuleSchema }))
    .output(type({ 'rule?': EventRuleSchema })),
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
    .input(type({ id: type('string'), rule_id: type('string') }))
    .output(type({ 'rule?': EventRuleSchema })),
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
    .input(type({ id: type('string'), rule_id: type('string'), 'rule?': EventRuleSchema }))
    .output(type({ 'rule?': EventRuleSchema })),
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
    .input(type({ id: type('string'), rule_id: type('string') })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': type('string'),
        'include[]?': type("'schedule_layers' | 'overrides_subschedule' | 'final_schedule'"),
        'time_zone?': type('string'),
        'include_next_oncall_for_user?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ schedules: type(ScheduleSchema).array() }))),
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
      type({
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        schedule: ScheduleSchema,
      }),
    )
    .output(type({ schedule: ScheduleSchema })),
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
      type({
        id: type('string'),
        'time_zone?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_next_oncall_for_user?': type('string'),
      }),
    )
    .output(type({ schedule: ScheduleSchema })),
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
      type({
        id: type('string'),
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        schedule: ScheduleSchema,
      }),
    )
    .output(type({ schedule: ScheduleSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        id: type('string'),
        since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'editable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ overrides: type(OverrideSchema).array() })),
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
    .input(type({ id: type('string'), 'overrides?': type(OverrideSchema).array() }))
    .output(
      type(
        type(
          type({
            'status?': type('number').describe(
              'HTTP Status Code reflecting the result of creating this specific override, e.g. 201 for success, 400 for invalid parameters.',
            ),
            'errors?': type('string[]').describe(
              'If present, an array of strings representing human-readable explanations for errors found.',
            ),
            override: OverrideSchema,
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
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
    .input(type({ id: type('string'), override_id: type('string') })),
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
      type({
        id: type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type({ users: type(UserSchema).array() })),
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
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        schedule: ScheduleSchema,
      }),
    )
    .output(type({ schedule: ScheduleSchema })),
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
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the dependent service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the supporting service.',
            ),
          }),
        )
          .array()
          .describe('List of all service dependencies to be created.'),
      }),
    )
    .output(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the technical service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the technical service.',
            ),
            'id?': 'string',
            'type?': 'string',
          }),
        )
          .array()
          .describe("List of all the technical service's dependencies"),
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the Business Service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the Business Service.',
            ),
            'id?': 'string',
            'type?': 'string',
          }),
        )
          .array()
          .describe("List of all the Business Service's dependencies."),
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
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the dependent service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the supporting service.',
            ),
          }),
        )
          .array()
          .describe('List of all service dependencies to be deleted.'),
      }),
    )
    .output(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the technical service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the technical service.',
            ),
            'id?': 'string',
            'type?': 'string',
          }),
        )
          .array()
          .describe("List of all the technical service's dependencies"),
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'relationships?': type(
          type({
            'supporting_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that supports the technical service.',
            ),
            'dependent_service?': type({ 'id?': 'string', 'type?': 'string' }).describe(
              'The reference to the service that is dependent on the technical service.',
            ),
            'id?': 'string',
            'type?': 'string',
          }),
        )
          .array()
          .describe("List of all the technical service's dependencies"),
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
      type({
        'query?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'time_zone?': type('string'),
        'sort_by?': type("'name' | 'name:asc' | 'name:desc'"),
        'include[]?': type(
          "'escalation_policies' | 'teams' | 'integrations' | 'auto_pause_notifications_parameters'",
        ),
        'name?': type('string'),
      }),
    )
    .output(type(PaginationSchema).and(type({ services: type(ServiceSchema).array() }))),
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
    .input(type({ service: ServiceSchema }))
    .output(type({ service: ServiceSchema })),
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
      type({
        id: type('string'),
        'include[]?': type(
          "'escalation_policies' | 'teams' | 'auto_pause_notifications_parameters' | 'integrations'",
        ),
      }),
    )
    .output(type({ service: ServiceSchema })),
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
    .input(type({ id: type('string'), service: ServiceSchema }))
    .output(type({ service: ServiceSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        id: type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(/YYYY-MM-DDThh:mm:ssZ/),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(/YYYY-MM-DDThh:mm:ssZ/),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'integration_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    )
    .output(type({ 'change_events?': type(ChangeEventSchema).array() })),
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
    .input(type({ id: type('string'), integration: IntegrationSchema }))
    .output(type({ integration: IntegrationSchema })),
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
      type({
        id: type('string'),
        integration_id: type('string'),
        'include[]?': type("'services' | 'vendors'"),
      }),
    )
    .output(type({ integration: IntegrationSchema })),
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
    .input(
      type({ id: type('string'), integration_id: type('string'), integration: IntegrationSchema }),
    )
    .output(type({ integration: IntegrationSchema })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': type("'migrated_metadata'"),
      }),
    )
    .output(
      type(
        type(PaginationSchema).and(
          type({
            'migrated_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              "The date/time the service's Event Rules were converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            'migrated_by?': type({
              'id?': 'string',
              'type?': type('string').describe(
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              ),
              'self?': type('string.url').describe(
                'The API show URL at which the object is accessible',
              ),
            }).describe(
              "Reference to the user that converted the service's Event Rules to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            'migrated_status?': type("'completed'").describe(
              "The status indicating whether the service's Event Rules were successfully converted to a Service Orchestration. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            'migrated_to?': type({
              'id?': 'string',
              'type?': type('string').describe(
                'A string that determines the schema of the object. This must be the standard name for the entity, suffixed by `_reference` if the object is a reference.',
              ),
              'self?': type('string.url').describe(
                'The API show URL at which the object is accessible',
              ),
            }).describe(
              "Reference to the Service Orchestration that the service's Event Rules were converted to. This property is only included if the `migrated_metadata` query parameter is provided.",
            ),
            'migrated_via?': type("'API' | 'UI'").describe(
              'Indicates whether the conversion was performed via the PagerDuty API or PagerDuty website. This property is only included if the `migrated_metadata` query parameter is provided.',
            ),
          }),
        ),
      ).and(
        type({
          'rules?': type(ServiceEventRuleSchema)
            .array()
            .describe('The paginated list of Event Rules of the Service.'),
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
    .input(type({ id: type('string'), rule: ServiceEventRuleSchema }))
    .output(type({ 'rule?': ServiceEventRuleSchema })),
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'convert_status?': type('string').describe(
          'Did PagerDuty successfully create equivalent Event Orchestration rules',
        ),
        'converted_to?': type('string.url').describe(
          'the API URL at which the newly created Event Orchestration rules are accessible',
        ),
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
    .input(type({ id: type('string'), rule_id: type('string') }))
    .output(type({ 'rule?': ServiceEventRuleSchema })),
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
    .input(type({ id: type('string'), rule_id: type('string'), 'rule?': ServiceEventRuleSchema }))
    .output(type({ 'rule?': ServiceEventRuleSchema })),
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
    .input(type({ id: type('string'), rule_id: type('string') })),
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
    .input(type({ 'include[]?': type("'field_options'") }))
    .output(type({ 'fields?': type(ServiceCustomFieldsFieldReadModelSchema).array() })),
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
    .input(type({ field: ServiceCustomFieldsFieldCreateModelSchema }))
    .output(type({ field: ServiceCustomFieldsFieldReadModelSchema })),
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
    .input(type({ field_id: type('string'), 'include[]?': type("'field_options'") }))
    .output(type({ 'field?': ServiceCustomFieldsFieldReadModelSchema })),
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
    .input(type({ field_id: type('string'), field: ServiceCustomFieldsFieldUpdateModelSchema }))
    .output(type({ 'field?': ServiceCustomFieldsFieldReadModelSchema })),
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
    .input(type({ field_id: type('string') })),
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
    .input(type({ field_id: type('string') }))
    .output(
      type({ 'field_options?': type(ServiceCustomFieldsFieldOptionReadModelSchema).array() }),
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
      type({
        field_id: type('string'),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(type({ 'field_option?': ServiceCustomFieldsFieldOptionReadModelSchema })),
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
    .input(type({ field_id: type('string'), field_option_id: type('string') }))
    .output(type({ 'field_option?': ServiceCustomFieldsFieldOptionReadModelSchema })),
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
      type({
        field_id: type('string'),
        field_option_id: type('string'),
        field_option: ServiceCustomFieldsFieldOptionUpdateModelSchema,
      }),
    )
    .output(type({ 'field_option?': ServiceCustomFieldsFieldOptionReadModelSchema })),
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
    .input(type({ field_id: type('string'), field_option_id: type('string') })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'custom_fields?': type(ServiceCustomFieldsFieldValueReadModelSchema).array() })),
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
      type({
        id: type('string'),
        custom_fields: type(ServiceCustomFieldsFieldValueUpdateModelSchema).array(),
      }),
    )
    .output(type({ custom_fields: type(ServiceCustomFieldsFieldValueReadModelSchema).array() })),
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'enablements?': type(FeatureEnablementSchema)
          .array()
          .describe('Array of feature enablement settings.'),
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
      type({
        id: type('string'),
        feature_name: type("'aiops'"),
        enablement: FeatureEnablementSchema,
      }),
    )
    .output(type({ 'enablement?': FeatureEnablementSchema })),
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
    .input(type({ 'type?': type("'mobile' | 'web'") }))
    .output(
      type({
        session_configurations: type(
          type({
            type: type("'mobile' | 'web'").describe(
              'The session configuration type (mobile or web)',
            ),
            absolute_session_ttl: type(
              'number.integer >= 600 & number.integer <= 18144000',
            ).describe('Absolute session time to live in seconds'),
            idle_session_ttl: type('number.integer >= 60 & number.integer <= 86400').describe(
              'Idle session time to live in seconds',
            ),
          }),
        ).array(),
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
      type({
        type: type("'mobile' | 'web'"),
        session_configuration: type({
          absolute_session_ttl: type('number.integer >= 600 & number.integer <= 18144000').describe(
            'Absolute session time to live in seconds',
          ),
          idle_session_ttl: type('number.integer >= 60 & number.integer <= 15552000').describe(
            'Idle session time to live in seconds',
          ),
        }),
      }),
    )
    .output(
      type({
        session_configurations: type(
          type({
            type: type("'mobile' | 'web'").describe(
              'The session configuration type (mobile or web)',
            ),
            absolute_session_ttl: type(
              'number.integer >= 600 & number.integer <= 18144000',
            ).describe('Absolute session time to live in seconds'),
            idle_session_ttl: type('number.integer >= 60 & number.integer <= 86400').describe(
              'Idle session time to live in seconds',
            ),
          }),
        ).array(),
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
    .input(type({ type: type("'mobile' | 'web'") })),
  getStandards: oc
    .route({
      method: 'GET',
      path: '/standards',
      tags: ['Standards'],
      summary: 'List Standards',
      description: 'Get all standards of an account.\n\nScoped OAuth requires: `standards.read`\n',
    })
    .input(
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resource_type?': type("'technical_service'"),
      }),
    )
    .output(type({ 'standards?': type(StandardSchema).array() })),
  putStandardsId: oc
    .route({
      method: 'PUT',
      path: '/standards/{id}',
      tags: ['Standards'],
      summary: 'Update a standard',
      description: 'Updates a standard\n\nScoped OAuth requires: `standards.write`\n',
    })
    .input(type({ id: type('string') }))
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
      type({
        resource_type: type("'technical_services'"),
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ 'resources?': type(StandardAppliedSchema).array() })),
  getStandardsScoresResourceTypeId: oc
    .route({
      method: 'GET',
      path: '/standards/scores/{resource_type}/{id}',
      tags: ['Standards'],
      summary: "List a resource's standards scores",
      description:
        'List standards applied to a specific resource\n\nScoped OAuth requires: `standards.read`\n',
    })
    .input(type({ id: type('string'), resource_type: type("'technical_services'") }))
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
      type(CursorPaginationSchema).and(
        type({ 'status_dashboards?': type(StatusDashboardSchema).array() }),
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
    .input(type({ id: type('string') }))
    .output(type({ 'status_dashboard?': StatusDashboardSchema })),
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
      type({
        id: type('string'),
        'additional_fields[]?': type(
          "'services.highest_impacting_priority' | 'total_impacted_count'",
        ),
      }),
    )
    .output(
      type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
        type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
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
    .input(type({ url_slug: type('string') }))
    .output(type({ 'status_dashboard?': StatusDashboardSchema })),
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
      type({
        url_slug: type('string'),
        'additional_fields[]?': type(
          "'services.highest_impacting_priority' | 'total_impacted_count'",
        ),
      }),
    )
    .output(
      type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
        type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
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
      type({
        'status_page_type?': type("'public' | 'private' | 'audience_specific'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ 'status_pages?': type(StatusPageSchema).array() }))),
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
      type({
        id: type('string'),
        'post_type?': type("'incident' | 'maintenance'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ 'impacts?': type(StatusPageImpactSchema).array() }))),
  getStatusPagesIdImpactsImpactId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/impacts/{impact_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Impact',
      description:
        'Get an Impact for a Status Page by Status Page ID and Impact ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(type({ id: type('string'), impact_id: type('string') }))
    .output(type({ 'impact?': StatusPageImpactSchema })),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(type({ 'services?': type(StatusPageServiceSchema).array() })),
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
    .input(type({ id: type('string'), service_id: type('string') }))
    .output(type({ 'service?': StatusPageServiceSchema })),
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
      type({
        id: type('string'),
        'post_type?': type("'incident' | 'maintenance'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(type({ 'severities?': type(StatusPageSeveritySchema).array() })),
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
    .input(type({ id: type('string'), severity_id: type('string') }))
    .output(type({ 'severity?': StatusPageSeveritySchema })),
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
      type({
        id: type('string'),
        'post_type?': type("'incident' | 'maintenance'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(type({ 'statuses?': type(StatusPageStatusSchema).array() })),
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
    .input(type({ id: type('string'), status_id: type('string') }))
    .output(type({ 'status?': StatusPageStatusSchema })),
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
      type({
        id: type('string'),
        'post_type?': type("'incident' | 'maintenance'"),
        'reviewed_status?': type("'approved' | 'not_reviewed'"),
        'status[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ 'posts?': type(StatusPagePostSchema).array() }))),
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
    .input(type({ id: type('string'), post: StatusPagePostPostRequestSchema }))
    .output(type({ 'post?': StatusPagePostSchema })),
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
      type({
        id: type('string'),
        post_id: type('string'),
        'include[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'status_page_post_update'[]"),
      }),
    )
    .output(type({ 'post?': StatusPagePostSchema })),
  putStatusPagesIdPostsPostId: oc
    .route({
      method: 'PUT',
      path: '/status_pages/{id}/posts/{post_id}',
      tags: ['Status Pages'],
      summary: 'Update a Status Page Post',
      description:
        'Update a Post for a Status Page by Status Page ID.\n\nScoped OAuth requires: `status_pages.write`\n',
    })
    .input(
      type({ id: type('string'), post_id: type('string'), post: StatusPagePostPutRequestSchema }),
    )
    .output(type({ 'post?': StatusPagePostSchema })),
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
    .input(type({ id: type('string'), post_id: type('string') })),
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
      type({
        id: type('string'),
        post_id: type('string'),
        'reviewed_status?': type("'approved' | 'not_reviewed'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ 'post_updates?': type(StatusPagePostUpdateSchema).array() }),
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
      type({
        id: type('string'),
        post_id: type('string'),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(type({ 'post_update?': StatusPagePostUpdateSchema })),
  getStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/posts/{post_id}/post_updates/{post_update_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Post Update',
      description:
        'Get a Post Update for a Post by Post ID and Post Update ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(type({ id: type('string'), post_id: type('string'), post_update_id: type('string') }))
    .output(type({ 'post_update?': StatusPagePostUpdateSchema })),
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
      type({
        id: type('string'),
        post_id: type('string'),
        post_update_id: type('string'),
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(type({ 'post_update?': StatusPagePostUpdateSchema })),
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
    .input(type({ id: type('string'), post_id: type('string'), post_update_id: type('string') })),
  getStatusPagesIdPostsPostIdPostmortem: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/posts/{post_id}/postmortem',
      tags: ['Status Pages'],
      summary: 'Get a Post Postmortem',
      description:
        'Get a Postmortem for a Post by Post ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(type({ id: type('string'), post_id: type('string') }))
    .output(type({ 'postmortem?': StatusPagePostmortemSchema })),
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
      type({
        id: type('string'),
        post_id: type('string'),
        postmortem: StatusPagePostmortemRequestSchema,
      }),
    )
    .output(type({ 'postmortem?': StatusPagePostmortemSchema })),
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
    .input(type({ id: type('string'), post_id: type('string') })),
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
      type({
        id: type('string'),
        'status?': type("'active' | 'pending' | 'suspended'"),
        'channel?': type("'webhook' | 'email' | 'slack'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ 'subscriptions?': type(StatusPageSubscriptionSchema).array() }),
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
      type({
        id: type('string'),
        subscription: type({
          channel: type("'webhook' | 'email'").describe('The channel of the Subscription.'),
          contact: type('string').describe(
            "The subscriber's contact - email address or webhook URL.",
          ),
          status_page: type({
            id: type('string').describe('The id of the status page.'),
            type: type('string').describe('A string that determines the schema of the object.'),
          }).describe('Status Page'),
          subscribable_object: type({
            'id?': type('string').describe(
              'The ID of the subscribed entity for a given subscription.',
            ),
            'type?': type("'status_page' | 'status_page_service' | 'status_page_post'").describe(
              'The type of the subscribed entity for a given subscription.',
            ),
          }).describe('The subscribed entity for a given subscription.'),
          type: type('string').describe('A string that determines the schema of the object.'),
        }).describe('Request schema for creating a StatusPageSubscription.'),
      }),
    )
    .output(type({ 'subscription?': StatusPageSubscriptionSchema })),
  getStatusPagesIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/status_pages/{id}/subscriptions/{subscription_id}',
      tags: ['Status Pages'],
      summary: 'Get a Status Page Subscription',
      description:
        'Get a Subscription for a Status Page by Status Page ID and Subscription ID.\n\nScoped OAuth requires: `status_pages.read`\n',
    })
    .input(type({ id: type('string'), subscription_id: type('string') }))
    .output(type({ 'subscription?': StatusPageSubscriptionSchema })),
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
    .input(type({ id: type('string'), subscription_id: type('string') })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'service_id?': type('string'),
        'incident_id?': type('string'),
        'type?': type("'runbook' | 'service_profile' | 'incident_playbook'"),
      }),
    )
    .output(type({ memories: type(SREMemorySchema).array() })),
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
      type({
        id: type('string'),
        memory: type({ content: type('string').describe('The content of the SRE memory.') }),
      }),
    )
    .output(type({ memory: SREMemorySchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': type('string'),
      }),
    )
    .output(type(PaginationSchema).and(type({ tags: type(TagSchema).array() }))),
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
    .input(type({ tag: TagSchema }))
    .output(type({ tag: TagSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ tag: TagSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        entity_type: type("'users' | 'teams' | 'escalation_policies'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          'users?': type(EntityReferenceSchema).array(),
          'teams?': type(EntityReferenceSchema).array(),
          'escalation_policies?': type(EntityReferenceSchema).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': type('string'),
      }),
    )
    .output(type(PaginationSchema).and(type({ teams: type(TeamSchema).array() }))),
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
    .input(type({ team: TeamSchema }))
    .output(type({ team: TeamSchema })),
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
    .input(type({ id: type('string'), 'include[]?': type("'privileges'") }))
    .output(type({ team: TeamSchema })),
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
    .input(type({ id: type('string'), team: TeamSchema }))
    .output(type({ team: TeamSchema })),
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
    .input(type({ id: type('string'), 'reassignment_team?': type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    .input(type({ id: type('string'), escalation_policy_id: type('string') })),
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
    .input(type({ id: type('string'), escalation_policy_id: type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': type("'users'"),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          'members?': type(type({ 'user?': UserReferenceSchema, 'role?': 'string' })).array(),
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
    .input(type({ id: type('string') }))
    .output(
      type(PaginationSchema).and(
        type({
          subscriptions: type(
            type({
              'subscription?': NotificationSubscriptionSchema,
              'subscribable_name?': type('string | null').describe('The name of the subscribable'),
            }),
          ).array(),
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
      type({
        id: type('string'),
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() })),
  postTeamsIdNotificationSubscriptionsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/teams/{id}/notification_subscriptions/unsubscribe',
      tags: ['Teams'],
      description:
        'Unsubscribe the given Team from Notifications on the matching Subscribable entities.\n\nScoped OAuth requires: `subscribers.write`\n',
    })
    .input(
      type({
        id: type('string'),
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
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
      type({
        id: type('string'),
        user_id: type('string'),
        'role?': type("'observer' | 'responder' | 'manager'").describe(
          'The role of the user on the team.',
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
    .input(type({ id: type('string'), user_id: type('string') })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': type('string'),
        'template_type?': type('string'),
        'sort_by?': type(
          "'name' | 'name:asc' | 'name:desc' | 'created_at' | 'created_at:asc' | 'created_at:desc'",
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ templates: type(TemplateSchema).array() }))),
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
    .input(type({ template: EditableTemplateSchema }))
    .output(type({ template: TemplateSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ template: TemplateSchema })),
  putTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/templates/{id}',
      tags: ['Templates'],
      summary: 'Update a template',
      description: 'Update an existing template\n\nScoped OAuth requires: `templates.write`\n',
      successDescription: 'Successful operation',
    })
    .input(type({ id: type('string'), template: EditableTemplateSchema }))
    .output(type({ template: TemplateSchema })),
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
    .input(type({ id: type('string') })),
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
    .input(type({ id: type('string') }))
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
      type({
        fields: type(
          type({
            'data_type?': type(
              "'boolean' | 'integer' | 'float' | 'string' | 'datetime' | 'url'",
            ).describe('The kind of data the template field is allowed to contain.'),
            'default_value?': type('string | null').describe(
              'The default value of the template field.',
            ),
            'description?': type('string | null').describe(
              'A short description of the template field.',
            ),
            'domain_name?': type({ 'order?': 'number.integer', 'summary?': 'string' }),
            'example?': type('string | null').describe('An example value for the template field.'),
            'keyword?': 'string | null',
            'summary?': type('string').describe('A short summary of the template field.'),
            'type?': type("'standard_field' | 'custom_field'").describe(
              'The type of template field.',
            ),
          }),
        ).array(),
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
      type({
        'query?': type('string'),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': type("'contact_methods' | 'notification_rules' | 'teams' | 'subdomains'"),
      }),
    )
    .output(type(PaginationSchema).and(type({ users: type(UserSchema).array() }))),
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
      type({
        user: type(UserSchema).and(
          type({
            'license?': type(type('unknown').describe('The License assigned to the User')).and(
              LicenseReferenceSchema,
            ),
          }),
        ),
      }),
    )
    .output(type({ user: UserSchema })),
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
      type({
        id: type('string'),
        'include[]?': type(
          "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains' | 'calendar_urls'",
        ),
      }),
    )
    .output(type({ user: UserSchema })),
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
      type({
        id: type('string'),
        user: type(UserSchema).and(
          type({
            'license?': type(type('unknown').describe('The License assigned to the User')).and(
              LicenseReferenceSchema,
            ),
          }),
        ),
      }),
    )
    .output(type({ user: UserSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'contact_methods?': type(
          type(
            type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
              EmailContactMethodSchema,
            ),
          ).or(WhatsAppContactMethodSchema),
        ).array(),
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
      type({
        id: type('string'),
        contact_method: type(
          type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
            EmailContactMethodSchema,
          ),
        ).or(WhatsAppContactMethodSchema),
      }),
    )
    .output(
      type({
        'contact_method?': type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
          EmailContactMethodSchema,
        ),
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
    .input(type({ id: type('string'), contact_method_id: type('string') }))
    .output(
      type({
        'contact_method?': type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
          EmailContactMethodSchema,
        ),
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
      type({
        id: type('string'),
        contact_method_id: type('string'),
        contact_method: type(
          type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
            EmailContactMethodSchema,
          ),
        ).or(WhatsAppContactMethodSchema),
      }),
    )
    .output(
      type({
        'contact_method?': type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
          EmailContactMethodSchema,
        ),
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
    .input(type({ id: type('string'), contact_method_id: type('string') })),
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
      type({
        id: type('string'),
        'delegation_type?': type("'mobile' | 'web' | 'integration'"),
        'status?': type("'issued' | 'revoked'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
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
    .input(type({ id: type('string'), delegation_id: type('string') }))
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
    .input(type({ id: type('string') }))
    .output(type({ license: 'unknown' })),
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
      type({
        id: type('string'),
        'include[]?': type("'contact_methods'"),
        'urgency?': type("'high' | 'low' | 'all'"),
      }),
    )
    .output(type({ notification_rules: type(NotificationRuleSchema).array() })),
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
    .input(type({ id: type('string'), notification_rule: NotificationRuleSchema }))
    .output(type({ notification_rule: NotificationRuleSchema })),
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
      type({
        id: type('string'),
        notification_rule_id: type('string'),
        'include[]?': type("'contact_methods'"),
      }),
    )
    .output(type({ notification_rule: NotificationRuleSchema })),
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
      type({
        id: type('string'),
        notification_rule_id: type('string'),
        notification_rule: NotificationRuleSchema,
      }),
    )
    .output(type({ 'notification_rule?': NotificationRuleSchema })),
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
    .input(type({ id: type('string'), notification_rule_id: type('string') })),
  getUsersIdNotificationSubscriptions: oc
    .route({
      method: 'GET',
      path: '/users/{id}/notification_subscriptions',
      tags: ['Users'],
      summary: 'List Notification Subscriptions',
      description:
        'Retrieve a list of Notification Subscriptions the given User has.\n\n<!-- theme: warning -->\n> Users must be added through `POST /users/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
    })
    .input(type({ id: type('string') }))
    .output(
      type(PaginationSchema).and(
        type({
          subscriptions: type(
            type({
              'subscription?': NotificationSubscriptionSchema,
              'subscribable_name?': type('string | null').describe('The name of the subscribable'),
            }),
          ).array(),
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
      type({
        id: type('string'),
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() })),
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
      type({
        id: type('string'),
        subscribables: type(type(NotificationSubscribableSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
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
    .input(type({ id: type('string') }))
    .output(
      type({ oncall_handoff_notification_rules: type(HandoffNotificationRuleSchema).array() }),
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
      type({ id: type('string'), oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
    )
    .output(type({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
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
    .input(type({ id: type('string'), oncall_handoff_notification_rule_id: type('string') }))
    .output(type({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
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
      type({
        id: type('string'),
        oncall_handoff_notification_rule_id: type('string'),
        oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
      }),
    )
    .output(type({ 'oncall_handoff_notification_rule?': HandoffNotificationRuleSchema })),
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
    .input(type({ id: type('string'), oncall_handoff_notification_rule_id: type('string') })),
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
    .input(type({ id: type('string') }))
    .output(type({ user_sessions: type(UserSessionSchema).array() })),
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
    .input(type({ id: type('string') })),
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
    .input(type({ id: type('string'), type: type('string'), session_id: type('string') }))
    .output(type({ user_session: UserSessionSchema })),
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
    .input(type({ id: type('string'), type: type('string'), session_id: type('string') })),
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
    .input(type({ id: type('string'), 'include[]?': type("'contact_methods'") }))
    .output(
      type({ status_update_notification_rules: type(StatusUpdateNotificationRuleSchema).array() }),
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
      type({
        id: type('string'),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(type({ status_update_notification_rule: StatusUpdateNotificationRuleSchema })),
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
      type({
        id: type('string'),
        status_update_notification_rule_id: type('string'),
        'include[]?': type("'contact_methods'"),
      }),
    )
    .output(type({ notification_rule: StatusUpdateNotificationRuleSchema })),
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
      type({
        id: type('string'),
        status_update_notification_rule_id: type('string'),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(type({ 'notification_rule?': StatusUpdateNotificationRuleSchema })),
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
    .input(type({ id: type('string'), status_update_notification_rule_id: type('string') })),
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
    .input(type({ id: type('string') }))
    .output(
      type({
        private_url_key: type('string').describe(
          'The newly generated private URL key for calendar feed URLs.',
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
      type({
        'include[]?': type(
          "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains' | 'calendar_urls'",
        ),
      }),
    )
    .output(type({ user: UserSchema })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(PaginationSchema).and(type({ vendors: type(VendorSchema).array() }))),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'query?': type('string'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user_id?': type('string'),
      }),
    )
    .output(
      type({
        schedules: type(V3ScheduleReferenceSchema).array(),
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'more?': type('boolean').describe('Whether additional results exist beyond this page'),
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
      type({
        id: type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'time_zone?': type('string'),
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'final_schedule' | 'users'").array(),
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
      type({
        id: type('string'),
        schedule: type({
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
          time_zone: 'string',
          'description?': type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
          'teams?': type(type({ id: 'string', type: "'team_reference'" }))
            .array()
            .describe('Teams to associate with this schedule'),
        }).describe(
          '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        id: type('string'),
        since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'time_zone?': type('string'),
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ custom_shifts: type(CustomShiftSchema).array() })),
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
      type({
        id: type('string'),
        custom_shifts: type(
          type(
            type({
              type: "'custom_shift'",
              start_time: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              end_time: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              assignments: type(
                type(type({ type: "'shift_assignment'", member: ShiftMemberSchema })).array(),
              ).and(type('unknown[] == 1')),
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .output(type({ custom_shifts: type(CustomShiftSchema).array() })),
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
    .input(type({ id: type('string'), custom_shift_id: type('string') }))
    .output(type({ custom_shift: CustomShiftSchema })),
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
      type({
        id: type('string'),
        custom_shift_id: type('string'),
        custom_shift: type({
          type: "'custom_shift'",
          start_time: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          end_time: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          assignments: type(
            type(type({ type: "'shift_assignment'", member: ShiftMemberSchema })).array(),
          ).and(type('unknown[] == 1')),
        }).describe(
          'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
        ),
      }),
    )
    .output(type({ custom_shift: CustomShiftSchema })),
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
    .input(type({ id: type('string'), custom_shift_id: type('string') })),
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
      type({
        id: type('string'),
        since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'time_zone?': type('string'),
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ overrides: type(OverrideShiftSchema).array() })),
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
      type({
        id: type('string'),
        overrides: type(
          type(
            type({
              'type?': type("'override_shift'").describe('Optional.'),
              'rotation_id?': type('string').describe('Mutually exclusive with custom_shift_id'),
              'custom_shift_id?': type('string').describe('Mutually exclusive with rotation_id'),
              start_time: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Must be within one year from now. A value in the past is set\nto the current time.\n',
              ),
              end_time: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              overridden_member: ShiftMemberSchema,
              overriding_member: ShiftMemberSchema,
            }),
          ).array(),
        ).and(type('unknown[] >= 1')),
      }),
    )
    .output(type({ overrides: type(OverrideShiftSchema).array() })),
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
    .input(type({ id: type('string'), override_id: type('string') }))
    .output(type({ override: OverrideShiftSchema })),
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
      type({
        id: type('string'),
        override_id: type('string'),
        override: type({
          type: "'override_shift'",
          start_time: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          end_time: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'overridden_member?': ShiftMemberSchema,
          overriding_member: ShiftMemberSchema,
        }),
      }),
    )
    .output(type({ override: OverrideShiftSchema })),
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
    .input(type({ id: type('string'), override_id: type('string') })),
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
      type({
        id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(
      type({
        rotations: type(RotationSchema).array(),
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'more?': 'boolean',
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string'), rotation_id: type('string') }))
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
    .input(type({ id: type('string'), rotation_id: type('string') })),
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
      type({
        id: type('string'),
        rotation_id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(
      type({
        events: type(EventSchema).array(),
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'more?': 'boolean',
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
      type({
        id: type('string'),
        rotation_id: type('string'),
        event: type({
          name: type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          start_time: ZonedDateTimeSchema,
          end_time: ZonedDateTimeSchema,
          effective_since: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
          ),
          'effective_until?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('When this event stops producing shifts. Omit or null for indefinite.'),
          recurrence: type('string[]').describe(
            'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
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
    .input(type({ id: type('string'), rotation_id: type('string'), event_id: type('string') }))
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
      type({
        id: type('string'),
        rotation_id: type('string'),
        event_id: type('string'),
        event: type({
          name: type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          start_time: ZonedDateTimeSchema,
          end_time: ZonedDateTimeSchema,
          effective_since: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Can be at most 12 months in the future.\n'),
          'effective_until?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          recurrence: type('string[]').describe(
            'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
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
    .input(type({ id: type('string'), rotation_id: type('string'), event_id: type('string') })),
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
    .input(type({ id: type('string') }))
    .output(type({ vendor: type(VendorSchema).array() })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter_type?': type("'account' | 'service' | 'team'"),
        'filter_id?': type('string'),
      }),
    )
    .output(
      type(type({ webhook_subscriptions: type(WebhookSubscriptionSchema).array() })).and(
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
    .input(type({ webhook_subscription: WebhookSubscriptionSchema }))
    .output(type({ webhook_subscription: WebhookSubscriptionSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ webhook_subscription: WebhookSubscriptionSchema })),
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
      type({
        id: type('string'),
        'webhook_subscription?': type({
          'description?': type('string').describe(
            'A short description of the webhook subscription.',
          ),
          'events?': type('string[]')
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
            .describe('The set of outbound event types the subscription will receive.'),
          'filter?': type({
            'id?': type('string').describe(
              'The id of the object being used as the filter.  This field is required for all filter types except account_reference.',
            ),
            'type?': type("'account_reference' | 'service_reference' | 'team_reference'").describe(
              'The type of object being used as the filter.',
            ),
          }),
          'active?': type('boolean').describe(
            'If true, a webhook will be sent. True is the default state. If false, a webhook will not be sent.',
          ),
          'oauth_client_id?': type('string | null').describe(
            'The ID of the OAuth client to use for authenticating webhook requests. Optional field.',
          ),
        }),
      }),
    )
    .output(type({ webhook_subscription: WebhookSubscriptionSchema })),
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
    .input(type({ id: type('string') })),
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
    .input(type({ id: type('string') }))
    .output(type({ webhook_subscription: WebhookSubscriptionSchema })),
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
    .input(type({ id: type('string') })),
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
    .output(type({ 'oauth_clients?': type(OAuthClientSchema).array() })),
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
    .output(type({ 'oauth_client?': OAuthClientSchema })),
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
    .input(type({ id: type('string') }))
    .output(type({ 'oauth_client?': OAuthClientSchema })),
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
      type({
        id: type('string'),
        oauth_client: type({
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('A human-readable name for the OAuth client'),
          'client_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The OAuth client ID provided by the OAuth server'),
          'client_secret?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The OAuth client secret provided by the OAuth server'),
          'scope?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The OAuth scopes requested for this client'),
          'token_url?': type('string.url')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('The OAuth token endpoint URL'),
          'grant_type?': type("'client_credentials'").describe(
            'The OAuth grant type (currently only client_credentials is supported)',
          ),
        }),
      }),
    )
    .output(type({ 'oauth_client?': OAuthClientSchema })),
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
    .input(type({ id: type('string') })),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'include_deprecated?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type(CursorPaginationSchema).and(
        type({
          integrations: type(WorkflowIntegrationSchema).array(),
          'limit?': 'number.integer',
          'next_cursor?': 'string | null',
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
    .input(type({ id: type('string') }))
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'name?': type('string'),
      }),
    )
    .output(
      type(CursorPaginationSchema).and(
        type({
          connections: type(WorkflowIntegrationConnectionSchema).array(),
          'limit?': 'number.integer',
          'next_cursor?': 'string | null',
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
      type({
        integration_id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string'),
        'name?': type('string'),
      }),
    )
    .output(
      type(CursorPaginationSchema).and(
        type({
          connections: type(WorkflowIntegrationConnectionSchema).array(),
          'limit?': 'number.integer',
          'next_cursor?': 'string | null',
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
      type({
        integration_id: type('string'),
        'id?': type('string').describe('The ID of the connection'),
        'type?': type('string').describe('The type of the connection'),
        name: type('string').describe('The name given to the connection'),
        'service_url?': type('string').describe(
          'The URL of the service that this connection is associated with',
        ),
        'external_id?': type('string').describe(
          'The ID of the external system that this connection is used to connect to',
        ),
        'external_id_label?': type('string').describe(
          'The label of the external system that this connection is used to connect to',
        ),
        'scopes?': type(
          type('string').describe('The scopes that this connection has access to'),
        ).array(),
        'is_default?': type('boolean').describe(
          'Whether or not this connection is the default connection for this integration',
        ),
        'health?': type({
          'is_healthy?': type('boolean').describe('Whether or not the connection is healthy'),
          'health_message?': type('string').describe(
            'A message describing the health of the connection',
          ),
          'last_checked_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the last health check'),
        }),
        'configuration?': type({}).describe(
          "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
        ),
        secrets: type({}).describe(
          "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
        ),
        'teams?': type(
          type({
            'team_id?': type('string').describe('The ID of the team'),
            'type?': "'team_reference'",
          }),
        )
          .array()
          .describe('The teams whose managers are allowed to use or edit this connection'),
        'apps?': type(
          type({
            'app_id?': type('string').describe('The ID of the app'),
            'type?': "'pd_app_reference'",
          }),
        )
          .array()
          .describe('The app IDs for this connection'),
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
    .input(type({ integration_id: type('string'), id: type('string') }))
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
    .input(type({ integration_id: type('string'), id: type('string') })),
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
      type({
        integration_id: type('string'),
        id: type('string'),
        'type?': type('string').describe('The type of the connection'),
        name: type('string').describe('The name given to the connection'),
        'service_url?': type('string').describe(
          'The URL of the service that this connection is associated with',
        ),
        'external_id?': type('string').describe(
          'The ID of the external system that this connection is used to connect to',
        ),
        'external_id_label?': type('string').describe(
          'The label of the external system that this connection is used to connect to',
        ),
        'scopes?': type(
          type('string').describe('The scopes that this connection has access to'),
        ).array(),
        'is_default?': type('boolean').describe(
          'Whether or not this connection is the default connection for this integration',
        ),
        'health?': type({
          'is_healthy?': type('boolean').describe('Whether or not the connection is healthy'),
          'health_message?': type('string').describe(
            'A message describing the health of the connection',
          ),
          'last_checked_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the last health check'),
        }),
        'configuration?': type({}).describe(
          "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
        ),
        secrets: type({}).describe(
          "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
        ),
        'teams?': type(
          type({
            'team_id?': type('string').describe('The ID of the team'),
            'type?': "'team_reference'",
          }),
        )
          .array()
          .describe('The teams whose managers are allowed to use or edit this connection'),
        'apps?': type(
          type({
            'app_id?': type('string').describe('The ID of the app'),
            'type?': "'pd_app_reference'",
          }),
        )
          .array()
          .describe('The app IDs for this connection'),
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
      type({
        'service_id?': type('string'),
        'service_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'actions[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'suppress' | 'severity' | 'priority'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'cursor?': type('string'),
      }),
    )
    .output(
      type({
        'recommended_rules?': type(RecommendedRuleSchema).array(),
        'next_cursor?': type('string | null').describe(
          'Cursor to retrieve the next page of results. Null if there are no more results.',
        ),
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
      type({
        service_id: type('string'),
        recommendation_id: type('string'),
        decision: type({
          feedback: type("'positive' | 'negative'").describe(
            'Feedback on whether the recommendation was useful.\n- `positive`: The recommendation was relevant and useful.\n- `negative`: The recommendation was not relevant or not useful.\n',
          ),
        }),
      }),
    )
    .output(type({ 'status?': "'ok'" })),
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
    .input(type({ service_id: type('string'), recommendation_id: type('string') }))
    .output(type({ 'status?': "'ok'" })),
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
    .input(type({ service_id: type('string'), rule_id: type('string') }))
    .output(type({ 'status?': "'ok'" })),
}
