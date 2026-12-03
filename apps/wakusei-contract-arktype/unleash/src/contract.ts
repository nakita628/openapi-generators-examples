import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AddonCreateUpdateSchemaSchema,
  AddonSchemaSchema,
  AddonsSchemaSchema,
  AdminCountSchemaSchema,
  AdminPermissionsSchemaSchema,
  AdminSegmentSchemaSchema,
  AdvancedPlaygroundRequestSchemaSchema,
  AdvancedPlaygroundResponseSchemaSchema,
  ApiTokenSchemaSchema,
  ApiTokensSchemaSchema,
  ApplicationEnvironmentInstancesSchemaSchema,
  ApplicationOverviewSchemaSchema,
  ApplicationSchemaSchema,
  ApplicationsSchemaSchema,
  BulkMetricsSchemaSchema,
  ChangePasswordSchemaSchema,
  ClientApplicationSchemaSchema,
  ClientFeatureSchemaSchema,
  ClientFeaturesSchemaSchema,
  ClientMetricsSchemaSchema,
  ConstraintSchemaSchema,
  ContextFieldSchemaSchema,
  ContextFieldStrategiesSchemaSchema,
  ContextFieldsSchemaSchema,
  CreateApiTokenSchemaSchema,
  CreateContextFieldSchemaSchema,
  CreateFeatureNamingPatternSchemaSchema,
  CreateFeatureStrategySchemaSchema,
  CreatePatSchemaSchema,
  CreateProjectSchemaSchema,
  CreateStrategySchemaSchema,
  CreateStrategyVariantSchemaSchema,
  CreateTagSchemaSchema,
  CreateUserResponseSchemaSchema,
  CreateUserSchemaSchema,
  DependenciesExistSchemaSchema,
  EdgeEnvironmentProjectsListSchemaSchema,
  EdgeInstanceDataSchemaSchema,
  EdgeLicenseStateSchemaSchema,
  EmailSchemaSchema,
  EnvironmentSchemaSchema,
  EnvironmentsProjectSchemaSchema,
  EnvironmentsSchemaSchema,
  EventCreatorsSchemaSchema,
  EventSearchResponseSchemaSchema,
  EventsSchemaSchema,
  ExportQuerySchemaSchema,
  ExportResultSchemaSchema,
  FeatureEnvironmentSchemaSchema,
  FeatureEventsSchemaSchema,
  FeatureLifecycleCountSchemaSchema,
  FeatureLifecycleSchemaSchema,
  FeatureMetricsSchemaSchema,
  FeatureSchemaSchema,
  FeatureStrategySchemaSchema,
  FeatureTypeSchemaSchema,
  FeatureTypesSchemaSchema,
  FeatureUsageSchemaSchema,
  FeatureVariantsSchemaSchema,
  FeedbackCreateSchemaSchema,
  FeedbackResponseSchemaSchema,
  FlagCreatorsSchemaSchema,
  FrontendApiClientSchemaSchema,
  FrontendApiFeaturesPostSchemaSchema,
  FrontendApiFeaturesSchemaSchema,
  HealthCheckSchemaSchema,
  HealthReportSchemaSchema,
  IdSchemaSchema,
  IdsSchemaSchema,
  ImportTogglesSchemaSchema,
  ImportTogglesValidateSchemaSchema,
  InactiveUsersSchemaSchema,
  InstanceAdminStatsSchemaSchema,
  InstanceInsightsSchemaSchema,
  IntegrationEventsSchemaSchema,
  LegalValueSchemaSchema,
  LicensedUsersSchemaSchema,
  LifecycleTrendsSchemaSchema,
  LoginSchemaSchema,
  MaintenanceSchemaSchema,
  MarkNotificationsAsReadSchemaSchema,
  MeSchemaSchema,
  MeteredConnectionsSchemaSchema,
  MeteredRequestsSchemaSchema,
  NameSchemaSchema,
  NotificationsSchemaSchema,
  OutdatedSdksSchemaSchema,
  ParametersSchemaSchema,
  ParentFeatureOptionsSchemaSchema,
  ParentVariantOptionsSchemaSchema,
  PasswordSchemaSchema,
  PatSchemaSchema,
  PatsSchemaSchema,
  PersonalDashboardProjectDetailsSchemaSchema,
  PersonalDashboardSchemaSchema,
  PlaygroundFeatureResponseSchemaSchema,
  PlaygroundRequestSchemaSchema,
  PlaygroundResponseSchemaSchema,
  ProfileSchemaSchema,
  ProjectAccessSchemaSchema,
  ProjectApplicationsSchemaSchema,
  ProjectCreatedSchemaSchema,
  ProjectDoraMetricsSchemaSchema,
  ProjectFeaturesSchemaSchema,
  ProjectFlagCreatorsSchemaSchema,
  ProjectInsightsSchemaSchema,
  ProjectLinkTemplateSchemaSchema,
  ProjectOverviewSchemaSchema,
  ProjectRoleUsageSchemaSchema,
  ProjectStatusSchemaSchema,
  ProjectsSchemaSchema,
  PublicSignupTokenCreateSchemaSchema,
  PublicSignupTokenSchemaSchema,
  PublicSignupTokensSchemaSchema,
  ReadyCheckSchemaSchema,
  RecordUiErrorSchemaSchema,
  RequestsPerSecondSegmentedSchemaSchema,
  ResetPasswordSchemaSchema,
  RolesSchemaSchema,
  SdkContextSchemaSchema,
  SearchFeaturesSchemaSchema,
  SegmentStrategiesSchemaSchema,
  SegmentsSchemaSchema,
  SetCorsSchemaSchema,
  SortOrderSchemaSchema,
  SplashResponseSchemaSchema,
  StrategiesSchemaSchema,
  StrategySchemaSchema,
  StrategyVariantSchemaSchema,
  TagSchemaSchema,
  TagTypeSchemaSchema,
  TagTypesSchemaSchema,
  TagValuesUsageSchemaSchema,
  TagWithVersionSchemaSchema,
  TagsSchemaSchema,
  TelemetrySettingsSchemaSchema,
  ToggleMaintenanceSchemaSchema,
  TokenStringListSchemaSchema,
  TokenUserSchemaSchema,
  TrafficUsageDataSegmentedCombinedSchemaSchema,
  UiConfigSchemaSchema,
  UnknownFlagsResponseSchemaSchema,
  UpdateFeatureStrategySegmentsSchemaSchema,
  UpdateTagsSchemaSchema,
  UpsertSegmentSchemaSchema,
  UserSchemaSchema,
  UsersGroupsBaseSchemaSchema,
  UsersSchemaSchema,
  UsersSearchSchemaSchema,
  ValidateArchiveFeaturesSchemaSchema,
  ValidateFeatureSchemaSchema,
  ValidatePasswordSchemaSchema,
  ValidateProjectSchemaSchema,
  ValidateTagTypeSchemaSchema,
  ValidatedEdgeTokensSchemaSchema,
  VariantSchemaSchema,
} from './components'

export const contract = {
  getApiAdminProjects: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects',
      tags: ['Projects'],
      summary: 'Get a list of all projects.',
      description: 'This endpoint returns an list of all the projects in the Unleash instance.',
      successDescription: 'projectsSchema',
    })
    .input(
      type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'view?': type("'core'"),
      }),
    )
    .output(ProjectsSchemaSchema),
  postApiAdminProjects: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects',
      tags: ['Projects'],
      summary: 'Create project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nCreate a new [Unleash project](https://docs.getunleash.io/concepts/projects).',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(CreateProjectSchemaSchema)
    .output(ProjectCreatedSchemaSchema),
  postApiAdminProjectsValidate: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/validate',
      tags: ['Projects'],
      summary: 'Validate project ID',
      description:
        "![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nValidate a project ID against Unleash's rules",
      successDescription: 'This response has no body.',
    })
    .input(ValidateProjectSchemaSchema),
  putApiAdminProjectsProjectId: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}',
      tags: ['Projects'],
      summary: 'Update project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nUpdate a project with new configuration. Any fields not provided are ignored.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        name: type('string')
          .and(/^(?!\s*$).+/)
          .describe(
            'The new name of the project. The name must contain at least one non-whitespace character.',
          ),
        'description?': type('string').describe('A new description for the project'),
        'mode?': type("'open' | 'protected' | 'private'").describe(
          'A mode of the project affecting what actions are possible in this project',
        ),
        'defaultStickiness?': type('string').describe(
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        ),
      }),
    ),
  deleteApiAdminProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}',
      tags: ['Projects'],
      summary: 'Delete project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nPermanently delete the provided project. All feature flags in the project must be archived before you can delete it. This permanently deletes the project and its archived flags. It can not be undone.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string') })),
  putApiAdminProjectsProjectIdSettings: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/settings',
      tags: ['Projects'],
      summary: 'Update project enterprise settings',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nUpdate project enterprise settings with new values. Any fields not provided are ignored.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        'mode?': type("'open' | 'protected' | 'private'").describe(
          'A mode of the project affecting what actions are possible in this project',
        ),
        'featureNaming?': CreateFeatureNamingPatternSchemaSchema,
        'linkTemplates?': type(ProjectLinkTemplateSchemaSchema)
          .array()
          .describe(
            'A list of link templates that can be automatically added to new feature flags.',
          ),
      }),
    ),
  postApiAdminProjectsArchiveProjectId: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/archive/{projectId}',
      tags: ['Projects'],
      summary: 'Archive project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nArchive the provided project. All feature flags in the project must be archived before you can archive the project.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string') })),
  postApiAdminProjectsReviveProjectId: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/revive/{projectId}',
      tags: ['Projects'],
      summary: 'Revive project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRevive the specified project from the archive.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string') })),
  getApiAdminProjectsProjectIdAccess: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/access',
      tags: ['Projects'],
      summary: 'Get users and groups in project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGet all groups, users and their roles, and available roles for the given project.',
      successDescription: 'projectAccessSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(ProjectAccessSchemaSchema),
  postApiAdminProjectsProjectIdAccess: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/access',
      tags: ['Projects'],
      summary: 'Configure project access',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nConfigure project access for groups and single users. The provided users and groups will be given the roles specified in the payload.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        roles: type(type('number.integer >= 0').describe('A role ID'))
          .array()
          .describe('A list of role IDs'),
        groups: type(type('number.integer >= 0').describe('A group ID'))
          .array()
          .describe('A list of group IDs'),
        users: type(type('number.integer >= 0').describe('A user ID'))
          .array()
          .describe('A list of user IDs'),
      }),
    ),
  putApiAdminProjectsProjectIdAccess: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/access',
      tags: ['Projects'],
      summary: 'Set users and groups to roles in the current project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nSets all groups, users and their roles for the given project, overriding any existing configuration.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        roles: type(
          type({
            'id?': type('number.integer >= 1').describe('The id of the role.'),
            'groups?': type('number.integer[]').describe(
              'A list of group ids that will be assigned this role',
            ),
            'users?': type('number.integer[]').describe(
              'A list of user ids that will be assigned this role',
            ),
          }),
        )
          .array()
          .describe('A list of roles that are available within this project.'),
      }),
    ),
  getApiAdminProjectsRolesRoleIdAccess: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/roles/{roleId}/access',
      tags: ['Projects'],
      summary: 'Get project-role mappings',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nFor the provided role, retrieves a list of projects that use this role. For each project it also contains information about how the role used in that project, such as how many users, groups, or service accounts that use the role.',
      successDescription: 'projectRoleUsageSchema',
    })
    .input(type({ roleId: type('string') }))
    .output(ProjectRoleUsageSchemaSchema),
  putApiAdminProjectsProjectIdUsersUserIdRoles: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/users/{userId}/roles',
      tags: ['Projects'],
      summary: 'Sets roles for user',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nSets the roles a user has in the project.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), userId: type('string') })),
  deleteApiAdminProjectsProjectIdUsersUserIdRoles: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/users/{userId}/roles',
      tags: ['Projects'],
      summary: 'Remove project access for a user',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRemoves project access for a user by removing all of its roles for the project.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), userId: type('string') })),
  putApiAdminProjectsProjectIdGroupsGroupIdRoles: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/groups/{groupId}/roles',
      tags: ['Projects'],
      summary: 'Sets roles for group',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nSets the roles a group has in the project.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), groupId: type('string') })),
  deleteApiAdminProjectsProjectIdGroupsGroupIdRoles: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/groups/{groupId}/roles',
      tags: ['Projects'],
      summary: 'Remove project access for a group',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRemoves project access for a group by removing all of its roles for the project.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), groupId: type('string') })),
  postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProject: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/changeProject',
      tags: ['Features'],
      summary: 'Move feature to project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nMoves the specified feature to the new project in the request schema. Requires you to have permissions to move the feature flag in both projects. Features that are included in any active change requests can not be moved.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        newProjectId: type('string').describe('The project to move the feature flag to.'),
      }),
    ),
  getApiAdminPermissions: oc
    .route({
      method: 'GET',
      path: '/api/admin/permissions',
      tags: ['Auth'],
      summary: 'Gets available permissions',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nReturns a list of available permissions',
      successDescription: 'adminPermissionsSchema',
    })
    .output(AdminPermissionsSchemaSchema),
  getApiAdminMetricsRps: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/rps',
      tags: ['Metrics'],
      summary: 'Gets usage data',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets usage data per app/endpoint from a prometheus compatible metrics endpoint',
      successDescription: 'requestsPerSecondSegmentedSchema',
    })
    .output(RequestsPerSecondSegmentedSchemaSchema),
  getApiAdminMetricsTraffic: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/traffic',
      tags: ['Metrics'],
      summary: 'Get aggregated traffic data for a given time period.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets traffic usage data for the selected period, either aggregated by day or by month.',
      successDescription: 'trafficUsageDataSegmentedCombinedSchema',
    })
    .input(
      type({
        grouping: type("'daily' | 'monthly'"),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(TrafficUsageDataSegmentedCombinedSchemaSchema),
  getApiAdminMetricsConnection: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/connection',
      tags: ['Metrics'],
      summary: '[BETA] Get aggregated metered connections for a given time period.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nGets metered connections count for the selected period, either aggregated by day or by month.',
      successDescription: 'meteredConnectionsSchema',
    })
    .input(
      type({
        grouping: type("'daily' | 'monthly'"),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(MeteredConnectionsSchemaSchema),
  getApiAdminMetricsRequest: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/request',
      tags: ['Metrics'],
      summary: '[BETA] Get aggregated metered requests for a given time period.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nGets metered requests count for the selected period, either aggregated by day or by month.',
      successDescription: 'meteredRequestsSchema',
    })
    .input(
      type({
        grouping: type("'daily' | 'monthly'"),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(MeteredRequestsSchemaSchema),
  getApiAdminNotifications: oc
    .route({
      method: 'GET',
      path: '/api/admin/notifications',
      tags: ['Notifications'],
      summary: 'Retrieves a list of notifications',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nA user may get relevant notifications from the projects they are a member of',
      successDescription: 'notificationsSchema',
    })
    .output(NotificationsSchemaSchema),
  postApiAdminNotificationsRead: oc
    .route({
      method: 'POST',
      path: '/api/admin/notifications/read',
      tags: ['Notifications'],
      summary: 'Mark notifications as read',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nAllow to select which notifications were read and saving a read date',
      successDescription: 'This response has no body.',
    })
    .input(MarkNotificationsAsReadSchemaSchema),
  getApiAdminInsightsLifecycle: oc
    .route({
      method: 'GET',
      path: '/api/admin/insights/lifecycle',
      tags: ['Admin UI'],
      summary: 'Get lifecycle trends',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets lifecycle trends information showing feature flag progression across development, production, and cleanup stages.',
      successDescription: 'lifecycleTrendsSchema',
    })
    .input(type({ 'projects?': type('string') }))
    .output(LifecycleTrendsSchemaSchema),
  getApiAdminInsights: oc
    .route({
      method: 'GET',
      path: '/api/admin/insights',
      tags: ['Admin UI'],
      summary: 'Get instance information',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets high level information about the usage of this Unleash instance, including user, project, and flag information.',
      successDescription: 'instanceInsightsSchema',
    })
    .input(type({ 'from?': type('string'), 'to?': type('string') }))
    .output(InstanceInsightsSchemaSchema),
  putApiAdminEmailSubscriptionSubscription: oc
    .route({
      method: 'PUT',
      path: '/api/admin/email-subscription/{subscription}',
      tags: ['Notifications'],
      summary: '[BETA] Subscribe to email subscription',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nSubscribe to email subscription e.g. monthly productivity report. By default everyone is subscribed. This API is mostly used by hosted Unleash.',
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(type({ subscription: type('string') })),
  deleteApiAdminEmailSubscriptionSubscription: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/email-subscription/{subscription}',
      tags: ['Notifications'],
      summary: '[BETA] Unsubscribe from email subscription',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nUnsubscribe from email subscription e.g. monthly productivity report. This API is mostly used by hosted Unleash.',
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(type({ subscription: type('string') })),
  getApiAdminLicensedUsers: oc
    .route({
      method: 'GET',
      path: '/api/admin/licensed-users',
      tags: ['Users'],
      summary: 'Retrieves all licensed users data.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nFetches an array of licensed users with date and count.',
      successDescription: 'licensedUsersSchema',
    })
    .output(LicensedUsersSchemaSchema),
  postApiClientMetricsEdge: oc
    .route({
      method: 'POST',
      path: '/api/client/metrics/edge',
      tags: ['Unleash Edge'],
      summary: 'Register Edge observability metrics.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRegisters Edge observability metrics from downstream Edge instances to aggregate a comprehensive status view of connected Edges.',
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(EdgeInstanceDataSchemaSchema),
  postApiClientEdgeLicensingHeartbeat: oc
    .route({
      method: 'POST',
      path: '/api/client/edge-licensing/heartbeat',
      tags: ['Unleash Edge'],
      summary: 'Heartbeat for Enterprise Edge instances.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nReports that an Enterprise Edge instance is alive and in use. This is related to billing and usage tracking.',
      successStatus: 202,
      successDescription: '#/components/schemas/edgeLicenseStateSchema',
    })
    .output(EdgeLicenseStateSchemaSchema),
  getReady: oc
    .route({
      method: 'GET',
      path: '/ready',
      tags: ['Operational'],
      summary: 'Get instance readiness status',
      description:
        'This operation returns information about whether this Unleash instance is ready to serve requests or not. Typically used by your deployment orchestrator (e.g. Kubernetes, Docker Swarm, Mesos, et al.).',
      successDescription: 'readyCheckSchema',
    })
    .output(ReadyCheckSchemaSchema),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['Operational'],
      summary: 'Get instance operational status',
      description:
        'This operation returns information about whether this Unleash instance is healthy and ready to serve requests or not. Typically used by your deployment orchestrator (e.g. Kubernetes, Docker Swarm, Mesos, et al.).',
      successDescription: 'healthCheckSchema',
    })
    .output(HealthCheckSchemaSchema),
  getInviteTokenValidate: oc
    .route({
      method: 'GET',
      path: '/invite/{token}/validate',
      tags: ['Public signup tokens'],
      summary: 'Validate signup token',
      description:
        'Check whether the provided public sign-up token exists, has not expired and is enabled',
      successDescription: 'This response has no body.',
    })
    .input(type({ token: type('string') })),
  postInviteTokenSignup: oc
    .route({
      method: 'POST',
      path: '/invite/{token}/signup',
      tags: ['Public signup tokens'],
      summary: 'Add a user via a signup token',
      description:
        'Create a user with the viewer root role and link them to the provided signup token',
      successDescription: 'userSchema',
    })
    .input(
      type({
        token: type('string'),
        'username?': type('string').describe("The user's username. Must be unique if provided."),
        email: type('string').describe("The invited user's email address"),
        name: type('string').describe("The user's name"),
        password: type('string').describe("The user's password"),
      }),
    )
    .output(UserSchemaSchema),
  postAuthSimpleLogin: oc
    .route({
      method: 'POST',
      path: '/auth/simple/login',
      tags: ['Auth'],
      summary: 'Log in',
      description: 'Logs in the user and creates an active session',
      successDescription: 'userSchema',
    })
    .input(LoginSchemaSchema)
    .output(UserSchemaSchema),
  getAuthResetValidate: oc
    .route({
      method: 'GET',
      path: '/auth/reset/validate',
      tags: ['Auth'],
      summary: 'Validates a token',
      description: 'If the token is valid returns the user that owns the token',
      successDescription: 'tokenUserSchema',
    })
    .output(TokenUserSchemaSchema),
  postAuthResetPassword: oc
    .route({
      method: 'POST',
      path: '/auth/reset/password',
      tags: ['Auth'],
      summary: 'Changes a user password',
      description:
        'Allows users with a valid reset token to reset their password without remembering their old password',
      successDescription: 'This response has no body.',
    })
    .input(ChangePasswordSchemaSchema),
  postAuthResetValidatePassword: oc
    .route({
      method: 'POST',
      path: '/auth/reset/validate-password',
      tags: ['Auth'],
      summary: 'Validates password',
      description:
        'Verifies that the password adheres to the [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
      successDescription: 'This response has no body.',
    })
    .input(ValidatePasswordSchemaSchema),
  postAuthResetPasswordEmail: oc
    .route({
      method: 'POST',
      path: '/auth/reset/password-email',
      tags: ['Auth'],
      summary: 'Reset password',
      description:
        'Requests a password reset email for the user. This email can be used to reset the password for a user that has forgotten their password',
      successDescription: 'This response has no body.',
    })
    .input(EmailSchemaSchema),
  postApiAdminFeaturesValidate: oc
    .route({
      method: 'POST',
      path: '/api/admin/features/validate',
      tags: ['Features'],
      summary: 'Validate a feature flag name.',
      description:
        'Validates a feature flag name: checks whether the name is URL-friendly and whether a feature with the given name already exists. Returns 200 if the feature name is compliant and unused.',
      successDescription: 'This response has no body.',
    })
    .input(ValidateFeatureSchemaSchema),
  getApiAdminFeaturesFeatureNameTags: oc
    .route({
      method: 'GET',
      path: '/api/admin/features/{featureName}/tags',
      tags: ['Features'],
      summary: 'Get all tags for a feature.',
      description:
        'Retrieves all the tags for a feature name. If the feature does not exist it returns an empty list.',
      successDescription: 'tagsSchema',
    })
    .input(type({ featureName: type('string') }))
    .output(TagsSchemaSchema),
  postApiAdminFeaturesFeatureNameTags: oc
    .route({
      method: 'POST',
      path: '/api/admin/features/{featureName}/tags',
      tags: ['Features'],
      summary: 'Adds a tag to a feature.',
      description:
        'Adds a tag to a feature if the feature and tag type exist in the system. The operation is idempotent, so adding an existing tag will result in a successful response.',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(
      type({
        featureName: type('string'),
        value: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The value of the tag.'),
        type: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
          ),
        'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
          .or('null')
          .describe('The hexadecimal color code for the tag type.'),
      }),
    )
    .output(TagSchemaSchema),
  putApiAdminFeaturesFeatureNameTags: oc
    .route({
      method: 'PUT',
      path: '/api/admin/features/{featureName}/tags',
      tags: ['Features'],
      summary: 'Updates multiple tags for a feature.',
      description:
        'Receives a list of tags to add and a list of tags to remove that are mandatory but can be empty. All tags under addedTags are first added to the feature and then all tags under removedTags are removed from the feature.',
      successDescription: 'The resource was successfully created.',
    })
    .input(
      type({
        featureName: type('string'),
        addedTags: type(TagSchemaSchema).array().describe('Tags to add to the feature.'),
        removedTags: type(TagSchemaSchema).array().describe('Tags to remove from the feature.'),
      }),
    )
    .output(TagsSchemaSchema),
  deleteApiAdminFeaturesFeatureNameTagsTypeValue: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/features/{featureName}/tags/{type}/{value}',
      tags: ['Features'],
      summary: 'Removes a tag from a feature.',
      description:
        'Removes a tag from a feature. If the feature exists but the tag does not, it returns a successful response.',
      successDescription: 'This response has no body.',
    })
    .input(type({ featureName: type('string'), type: type('string'), value: type('string') })),
  getApiAdminFeatureTypes: oc
    .route({
      method: 'GET',
      path: '/api/admin/feature-types',
      tags: ['Feature Types'],
      summary: 'Get all feature types',
      description:
        'Retrieves all feature types that exist in this Unleash instance, along with their descriptions and lifetimes.',
      successDescription: 'featureTypesSchema',
    })
    .output(FeatureTypesSchemaSchema),
  putApiAdminFeatureTypesIdLifetime: oc
    .route({
      method: 'PUT',
      path: '/api/admin/feature-types/{id}/lifetime',
      tags: ['Feature Types'],
      summary: 'Update feature type lifetime',
      description:
        "Updates the lifetime configuration for the specified [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). The expected lifetime is an integer representing the number of days before Unleash marks a feature flag of that type as potentially stale. If set to `null` or `0`, then feature flags of that particular type will never be marked as potentially stale.\n\nWhen a feature flag type's expected lifetime is changed, this will also cause any feature flags of this type to be reevaluated for potential staleness.",
      successDescription: 'featureTypeSchema',
    })
    .input(
      type({
        id: type('string'),
        lifetimeDays: type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
        ),
      }),
    )
    .output(FeatureTypeSchemaSchema),
  deleteApiAdminArchiveFeatureName: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/archive/{featureName}',
      tags: ['Archive'],
      summary: 'Deletes an archived feature',
      description:
        'This endpoint deletes the specified feature if it is archived. If the feature is not archived, it is left unchanged.',
      successDescription: 'This response has no body.',
    })
    .input(type({ featureName: type('string') })),
  postApiAdminArchiveReviveFeatureName: oc
    .route({
      method: 'POST',
      path: '/api/admin/archive/revive/{featureName}',
      tags: ['Archive'],
      summary: 'Revives a feature',
      description: 'This endpoint revives the specified feature from archive.',
      successDescription: 'This response has no body.',
    })
    .input(type({ featureName: type('string') })),
  getApiAdminStrategies: oc
    .route({
      method: 'GET',
      path: '/api/admin/strategies',
      tags: ['Strategies'],
      summary: 'Get all strategies',
      description:
        'Retrieves all strategy types ([predefined](https://docs.getunleash.io/concepts/activation-strategies "predefined strategies") and [custom strategies](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies)) that are defined on this Unleash instance.',
      successDescription: 'strategiesSchema',
    })
    .output(StrategiesSchemaSchema),
  postApiAdminStrategies: oc
    .route({
      method: 'POST',
      path: '/api/admin/strategies',
      tags: ['Strategies'],
      summary: 'Create a strategy',
      description: 'Creates a custom strategy type based on the supplied data.',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(CreateStrategySchemaSchema)
    .output(StrategySchemaSchema),
  getApiAdminStrategiesName: oc
    .route({
      method: 'GET',
      path: '/api/admin/strategies/{name}',
      tags: ['Strategies'],
      summary: 'Get a strategy definition',
      description: 'Retrieves the definition of the strategy specified in the URL',
      successDescription: 'strategySchema',
    })
    .input(type({ name: type('string') }))
    .output(StrategySchemaSchema),
  putApiAdminStrategiesName: oc
    .route({
      method: 'PUT',
      path: '/api/admin/strategies/{name}',
      tags: ['Strategies'],
      summary: 'Update a strategy type',
      description:
        'Updates the specified strategy type. Any properties not specified in the request body are left untouched.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        name: type('string'),
        'description?': type('string').describe('A description of the strategy type.'),
        parameters: type(
          type({
            name: type('string').describe('The name of the parameter'),
            type: type("'string' | 'percentage' | 'list' | 'number' | 'boolean'").describe(
              'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
            ),
            'description?': type('string').describe(
              'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
            ),
            'required?': type('boolean').describe(
              'Whether this parameter must be configured when using the strategy. Defaults to `false`',
            ),
          }),
        )
          .array()
          .describe(
            'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
          ),
      }),
    ),
  deleteApiAdminStrategiesName: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/strategies/{name}',
      tags: ['Strategies'],
      summary: 'Delete a strategy',
      description: 'Deletes the specified strategy definition',
      successDescription: 'This response has no body.',
    })
    .input(type({ name: type('string') })),
  postApiAdminStrategiesStrategyNameDeprecate: oc
    .route({
      method: 'POST',
      path: '/api/admin/strategies/{strategyName}/deprecate',
      tags: ['Strategies'],
      summary: 'Deprecate a strategy',
      description: 'Marks the specified strategy as deprecated.',
      successDescription: 'This response has no body.',
    })
    .input(type({ strategyName: type('string') })),
  postApiAdminStrategiesStrategyNameReactivate: oc
    .route({
      method: 'POST',
      path: '/api/admin/strategies/{strategyName}/reactivate',
      tags: ['Strategies'],
      summary: 'Reactivate a strategy',
      description:
        "Marks the specified strategy as not deprecated. If the strategy wasn't already deprecated, nothing changes.",
      successDescription: 'This response has no body.',
    })
    .input(type({ strategyName: type('string') })),
  getApiAdminEvents: oc
    .route({
      method: 'GET',
      path: '/api/admin/events',
      tags: ['Events'],
      summary:
        'Get the most recent events from the Unleash instance or all events related to a project.',
      description:
        'Returns **the last 100** events from the Unleash instance when called without a query parameter. When called with a `project` parameter, returns **all events** for the specified project.\n\nIf the provided project does not exist, the list of events will be empty.',
      deprecated: true,
      successDescription: 'eventsSchema',
    })
    .input(type({ 'project?': type('string') }))
    .output(EventsSchemaSchema),
  getApiAdminEventsFeatureName: oc
    .route({
      method: 'GET',
      path: '/api/admin/events/{featureName}',
      tags: ['Events'],
      summary: 'Get all events related to a specific feature flag.',
      description:
        'Returns all events related to the specified feature flag. If the feature flag does not exist, the list of events will be empty.',
      deprecated: true,
      successDescription: 'featureEventsSchema',
    })
    .input(type({ featureName: type('string') }))
    .output(FeatureEventsSchemaSchema),
  getApiAdminEventCreators: oc
    .route({
      method: 'GET',
      path: '/api/admin/event-creators',
      tags: ['Events'],
      summary: 'Get a list of all users that have created events',
      description: 'Returns a list of all users that have created events in the system.',
      successDescription: 'eventCreatorsSchema',
    })
    .output(EventCreatorsSchemaSchema),
  postApiAdminPlayground: oc
    .route({
      method: 'POST',
      path: '/api/admin/playground',
      tags: ['Playground'],
      summary: 'Evaluate an Unleash context against a set of environments and projects.',
      description:
        'Deprecated. Will be removed in the next Unleash major update. Use the provided `context`, `environment`, and `projects` to evaluate toggles on this Unleash instance. Returns a list of all toggles that match the parameters and what they evaluate to. The response also contains the input parameters that were provided.',
      successDescription: 'playgroundResponseSchema',
    })
    .input(PlaygroundRequestSchemaSchema)
    .output(PlaygroundResponseSchemaSchema),
  postApiAdminPlaygroundAdvanced: oc
    .route({
      method: 'POST',
      path: '/api/admin/playground/advanced',
      tags: ['Playground'],
      summary: 'Batch evaluate an Unleash context against a set of environments and projects.',
      description:
        'Use the provided `context`, `environments`, and `projects` to evaluate toggles on this Unleash instance. You can use comma-separated values to provide multiple values to each context field. Returns a combinatorial list of all toggles that match the parameters and what they evaluate to. The response also contains the input parameters that were provided.',
      successDescription: 'advancedPlaygroundResponseSchema',
    })
    .input(AdvancedPlaygroundRequestSchemaSchema)
    .output(AdvancedPlaygroundResponseSchemaSchema),
  postApiAdminPlaygroundFeaturesFeatureName: oc
    .route({
      method: 'POST',
      path: '/api/admin/playground/features/{featureName}',
      tags: ['Playground'],
      summary:
        '[BETA] Evaluate a single feature flag against an Unleash context in an environment.',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nUse the provided `context` and `environment` to evaluate a single feature flag on this Unleash instance. The project is resolved from the flag name. Returns what the flag evaluates to, together with the input parameters that were provided.',
      successDescription: 'playgroundFeatureResponseSchema',
    })
    .input(
      type({
        featureName: type('string'),
        environment: type('string').describe('The environment to evaluate the feature flag in.'),
        context: SdkContextSchemaSchema,
      }),
    )
    .output(PlaygroundFeatureResponseSchemaSchema),
  getApiAdminMetricsUnknownFlags: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/unknown-flags',
      tags: ['Unknown Flags'],
      summary: 'Get unknown flags',
      description:
        'Returns a list of unknown flag reports from the last 24 hours, if any. Maximum of 1000.',
      successDescription: 'unknownFlagsResponseSchema',
    })
    .output(UnknownFlagsResponseSchemaSchema),
  getApiAdminMetricsApplicationsAppName: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/applications/{appName}',
      tags: ['Metrics'],
      summary: 'Get application data',
      description:
        'Returns data about the specified application (`appName`). The data contains information on the name of the application, sdkVersion (which sdk reported these metrics, typically `unleash-client-node:3.4.1` or `unleash-client-java:7.1.0`), as well as data about how to display this application in a list.',
      successDescription: 'applicationSchema',
    })
    .input(type({ appName: type('string') }))
    .output(ApplicationSchemaSchema),
  postApiAdminMetricsApplicationsAppName: oc
    .route({
      method: 'POST',
      path: '/api/admin/metrics/applications/{appName}',
      tags: ['Metrics'],
      summary: 'Create an application to connect reported metrics',
      description: 'Is used to report usage as well which sdk the application uses',
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        appName: type('string'),
        'strategies?': type('string[]').describe(
          'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
        ),
        'url?': type('string').describe(
          'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
        ),
        'color?': type('string').describe(
          "Css color to be used to color the application's entry in the application list",
        ),
        'icon?': type('string').describe(
          "An URL to an icon file to be used for the applications's entry in the application list",
        ),
      }),
    ),
  deleteApiAdminMetricsApplicationsAppName: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/metrics/applications/{appName}',
      tags: ['Metrics'],
      summary: 'Delete an application',
      description:
        "Delete the application specified in the request URL. Returns 200 OK if the application was successfully deleted or if it didn't exist. Returns 400 Bad Request if an API token is linked to the application.",
      successDescription: 'This response has no body.',
    })
    .input(type({ appName: type('string') })),
  getApiAdminMetricsApplications: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/applications',
      tags: ['Metrics'],
      summary: 'Get all applications',
      description:
        'Returns all applications registered with Unleash. Applications can be created via metrics reporting or manual creation',
      successDescription: 'applicationsSchema',
    })
    .input(
      type({
        'query?': type('string'),
        'offset?': type('string'),
        'limit?': type('string'),
        'sortBy?': type('string'),
        'sortOrder?': type('string'),
      }),
    )
    .output(ApplicationsSchemaSchema),
  getApiAdminMetricsApplicationsAppNameOverview: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/applications/{appName}/overview',
      tags: ['Metrics'],
      summary: 'Get application overview',
      description: 'Returns an overview of the specified application (`appName`).',
      successDescription: 'applicationOverviewSchema',
    })
    .input(type({ appName: type('string') }))
    .output(ApplicationOverviewSchemaSchema),
  getApiAdminMetricsInstancesAppNameEnvironmentEnvironment: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/instances/{appName}/environment/{environment}',
      tags: ['Metrics'],
      summary: 'Get application environment instances (Last 24h)',
      description:
        'Returns an overview of the instances for the given `appName` and `environment` that have received traffic in the last 24 hours.',
      successDescription: 'applicationEnvironmentInstancesSchema',
    })
    .input(type({ appName: type('string'), environment: type('string') }))
    .output(ApplicationEnvironmentInstancesSchemaSchema),
  getApiAdminMetricsSdksOutdated: oc
    .route({
      method: 'GET',
      path: '/api/admin/metrics/sdks/outdated',
      tags: ['Metrics'],
      summary: 'Get outdated SDKs',
      description: 'Returns a list of the outdated SDKS with the applications using them.',
      successDescription: 'outdatedSdksSchema',
    })
    .output(OutdatedSdksSchemaSchema),
  getApiAdminClientMetricsFeaturesNameRaw: oc
    .route({
      method: 'GET',
      path: '/api/admin/client-metrics/features/{name}/raw',
      tags: ['Metrics'],
      summary: 'Get feature metrics',
      description:
        'Get usage metrics for a specific feature for the last 48 hours, grouped by hour',
      successDescription: 'featureMetricsSchema',
    })
    .input(type({ name: type('string') }))
    .output(FeatureMetricsSchemaSchema),
  getApiAdminClientMetricsFeaturesName: oc
    .route({
      method: 'GET',
      path: '/api/admin/client-metrics/features/{name}',
      tags: ['Metrics'],
      summary:
        'Last hour of usage and a list of applications that have reported seeing this feature flag',
      description:
        'Separate counts for yes (enabled), no (disabled), as well as how many times each variant was selected during the last hour',
      successDescription: 'featureUsageSchema',
    })
    .input(type({ name: type('string') }))
    .output(FeatureUsageSchemaSchema),
  getApiAdminUser: oc
    .route({
      method: 'GET',
      path: '/api/admin/user',
      tags: ['Users'],
      summary: 'Get your own user details',
      description:
        'Detailed information about the current user, user permissions and user feedback',
      successDescription: 'meSchema',
    })
    .output(MeSchemaSchema),
  getApiAdminUserProfile: oc
    .route({
      method: 'GET',
      path: '/api/admin/user/profile',
      tags: ['Users'],
      summary: 'Get your own user profile',
      description: 'Detailed information about the current user root role and project membership',
      successDescription: 'profileSchema',
    })
    .output(ProfileSchemaSchema),
  postApiAdminUserChangePassword: oc
    .route({
      method: 'POST',
      path: '/api/admin/user/change-password',
      tags: ['Users'],
      summary: 'Change your own password',
      description: 'Requires specifying old password and confirming new password',
      successDescription: 'This response has no body.',
    })
    .input(PasswordSchemaSchema),
  getApiAdminUserRoles: oc
    .route({
      method: 'GET',
      path: '/api/admin/user/roles',
      tags: ['Users'],
      summary: 'Get roles for currently logged in user',
      description:
        'Gets roles assigned to currently logged in user. Both explicitly and transitively through group memberships',
      successDescription: 'rolesSchema',
    })
    .input(type({ 'projectId?': type('string') }))
    .output(RolesSchemaSchema),
  getApiAdminUserTokens: oc
    .route({
      method: 'GET',
      path: '/api/admin/user/tokens',
      tags: ['Personal access tokens'],
      summary: 'Get all personal access tokens (PATs) for the current user.',
      description:
        'Returns all of the [personal access tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens) (PATs) belonging to the current user.',
      successDescription: '#/components/schemas/patsSchema',
    })
    .output(PatsSchemaSchema),
  postApiAdminUserTokens: oc
    .route({
      method: 'POST',
      path: '/api/admin/user/tokens',
      tags: ['Personal access tokens'],
      summary: 'Create a new personal access token (PAT) for the current user.',
      description:
        'Creates a new [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens (PAT) belonging to the current user.',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(CreatePatSchemaSchema)
    .output(PatSchemaSchema),
  deleteApiAdminUserTokensId: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/user/tokens/{id}',
      tags: ['Personal access tokens'],
      summary: 'Delete a personal access token (PAT) for the current user.',
      description:
        'Deletes a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens) (PAT) belonging to the current user.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getApiAdminUiConfig: oc
    .route({
      method: 'GET',
      path: '/api/admin/ui-config',
      tags: ['Admin UI'],
      summary: 'Get UI configuration',
      description: 'Retrieves the full configuration used to set up the Unleash Admin UI.',
      successDescription: 'uiConfigSchema',
    })
    .output(UiConfigSchemaSchema),
  postApiAdminUiConfigCors: oc
    .route({
      method: 'POST',
      path: '/api/admin/ui-config/cors',
      tags: ['Admin UI'],
      summary: 'Sets allowed CORS origins',
      description: 'Sets Cross-Origin Resource Sharing headers for Frontend SDK API.',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(SetCorsSchemaSchema),
  getApiAdminContext: oc
    .route({
      method: 'GET',
      path: '/api/admin/context',
      tags: ['Context'],
      summary: 'Gets configured context fields',
      description:
        'Returns all configured [Context fields](https://docs.getunleash.io/concepts/unleash-context) that have been created.',
      successDescription: 'contextFieldsSchema',
    })
    .input(type({ 'include?': type('string') }))
    .output(ContextFieldsSchemaSchema),
  postApiAdminContext: oc
    .route({
      method: 'POST',
      path: '/api/admin/context',
      tags: ['Context'],
      summary: 'Create a context field',
      description:
        'Endpoint that allows creation of [custom context fields](https://docs.getunleash.io/concepts/unleash-context#custom-context-fields)',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(CreateContextFieldSchemaSchema)
    .output(ContextFieldSchemaSchema),
  getApiAdminContextContextField: oc
    .route({
      method: 'GET',
      path: '/api/admin/context/{contextField}',
      tags: ['Context'],
      summary: 'Gets context field',
      description:
        'Returns specific [context field](https://docs.getunleash.io/concepts/unleash-context) identified by the name in the path',
      successDescription: 'contextFieldSchema',
    })
    .input(type({ contextField: type('string') }))
    .output(ContextFieldSchemaSchema),
  putApiAdminContextContextField: oc
    .route({
      method: 'PUT',
      path: '/api/admin/context/{contextField}',
      tags: ['Context'],
      summary: 'Update an existing context field',
      description:
        'Endpoint that allows updating a custom context field. Used to toggle stickiness and add/remove legal values for this context field',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        contextField: type('string'),
        'description?': type('string').describe('A description of the context field'),
        'stickiness?': type('boolean').describe(
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        ),
        'sortOrder?': type('number.integer').describe(
          'How this context field should be sorted if no other sort order is selected',
        ),
        'legalValues?': type(LegalValueSchemaSchema)
          .array()
          .describe('A list of allowed values for this context field'),
        'project?': type('string').describe(
          'The project this context field belongs to (if it is project-specific)',
        ),
      }),
    ),
  deleteApiAdminContextContextField: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/context/{contextField}',
      tags: ['Context'],
      summary: 'Delete an existing context field',
      description:
        'Endpoint that allows deletion of a custom context field. Does not validate that context field is not in use, but since context field configuration is stored in a json blob for the strategy, existing strategies are safe.',
      successDescription: 'This response has no body.',
    })
    .input(type({ contextField: type('string') })),
  getApiAdminContextContextFieldStrategies: oc
    .route({
      method: 'GET',
      path: '/api/admin/context/{contextField}/strategies',
      tags: ['Strategies'],
      summary: 'Get strategies that use a context field',
      description:
        "Retrieves a list of all strategies that use the specified context field. If the context field doesn't exist, returns an empty list of strategies",
      successDescription: 'contextFieldStrategiesSchema',
    })
    .input(type({ contextField: type('string') }))
    .output(ContextFieldStrategiesSchemaSchema),
  postApiAdminContextContextFieldLegalValues: oc
    .route({
      method: 'POST',
      path: '/api/admin/context/{contextField}/legal-values',
      tags: ['Context'],
      summary: 'Add or update legal value for the context field',
      description:
        'Endpoint that allows adding or updating a single custom context field legal value. If the legal value already exists, it will be updated with the new description',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        contextField: type('string'),
        value: type('string').describe('The valid value'),
        'description?': type('string').describe('Describes this specific legal value'),
      }),
    ),
  deleteApiAdminContextContextFieldLegalValuesLegalValue: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/context/{contextField}/legal-values/{legalValue}',
      tags: ['Context'],
      summary: 'Delete legal value for the context field',
      description:
        'Removes the specified custom context field legal value. Does not validate that the legal value is not in use and does not remove usage from constraints that use it.',
      successDescription: 'This response has no body.',
    })
    .input(type({ contextField: type('string'), legalValue: type('string') })),
  postApiAdminContextValidate: oc
    .route({
      method: 'POST',
      path: '/api/admin/context/validate',
      tags: ['Context'],
      summary: 'Validate a context field',
      description:
        'Check whether the provided data can be used to create a context field. If the data is not valid, returns a 400 status code with the reason why it is not valid.',
      successDescription: 'This response has no body.',
    })
    .input(NameSchemaSchema),
  postApiAdminFeaturesBatchExport: oc
    .route({
      method: 'POST',
      path: '/api/admin/features-batch/export',
      tags: ['Import/Export'],
      summary: 'Export feature flags from an environment',
      description:
        "Exports all features listed in the `features` property from the environment specified in the request body. If set to `true`, the `downloadFile` property will let you download a file with the exported data. Otherwise, the export data is returned directly as JSON. Refer to the documentation for more information about [Unleash's export functionality](https://docs.getunleash.io/concepts/import-export#export-feature-flags).",
      successDescription: 'exportResultSchema',
    })
    .input(ExportQuerySchemaSchema)
    .output(ExportResultSchemaSchema),
  postApiAdminFeaturesBatchValidate: oc
    .route({
      method: 'POST',
      path: '/api/admin/features-batch/validate',
      tags: ['Import/Export'],
      summary: 'Validate feature import data',
      description:
        'Validates a feature flag data set. Checks whether the data can be imported into the specified project and environment. The returned value is an object that contains errors, warnings, and permissions required to perform the import, as described in the [import documentation](https://docs.getunleash.io/concepts/import-export#import-feature-flags).',
      successDescription: 'importTogglesValidateSchema',
    })
    .input(ImportTogglesSchemaSchema)
    .output(ImportTogglesValidateSchemaSchema),
  postApiAdminFeaturesBatchImport: oc
    .route({
      method: 'POST',
      path: '/api/admin/features-batch/import',
      tags: ['Import/Export'],
      summary: 'Import feature flags',
      description:
        '[Import feature flags](https://docs.getunleash.io/concepts/import-export#import-feature-flags) into a specific project and environment.',
      successDescription: 'This response has no body.',
    })
    .input(ImportTogglesSchemaSchema),
  getApiAdminTags: oc
    .route({
      method: 'GET',
      path: '/api/admin/tags',
      tags: ['Tags'],
      summary: 'List all tags.',
      description: 'List all tags available in Unleash.',
      successDescription: 'tagsSchema',
    })
    .output(TagsSchemaSchema),
  postApiAdminTags: oc
    .route({
      method: 'POST',
      path: '/api/admin/tags',
      tags: ['Tags'],
      summary: 'Create a new tag.',
      description: 'Create a new tag with the specified data.',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(CreateTagSchemaSchema)
    .output(TagWithVersionSchemaSchema),
  getApiAdminTagsType: oc
    .route({
      method: 'GET',
      path: '/api/admin/tags/{type}',
      tags: ['Tags'],
      summary: 'List all tags of a given type.',
      description:
        'List all tags of a given type. If the tag type does not exist it returns an empty list.',
      successDescription: 'tagsSchema',
    })
    .input(type({ type: type('string') }))
    .output(TagsSchemaSchema),
  getApiAdminTagsTypeValue: oc
    .route({
      method: 'GET',
      path: '/api/admin/tags/{type}/{value}',
      tags: ['Tags'],
      summary: 'Get a tag by type and value.',
      description:
        'Get a tag by type and value. Can be used to check whether a given tag already exists in Unleash or not.',
      successDescription: 'tagWithVersionSchema',
    })
    .input(type({ type: type('string'), value: type('string') }))
    .output(TagWithVersionSchemaSchema),
  deleteApiAdminTagsTypeValue: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/tags/{type}/{value}',
      tags: ['Tags'],
      summary: 'Delete a tag.',
      description:
        'Delete a tag by type and value. When a tag is deleted all references to the tag are removed.',
      successDescription: 'This response has no body.',
    })
    .input(type({ type: type('string'), value: type('string') })),
  postApiAdminTagsTypeValueRename: oc
    .route({
      method: 'POST',
      path: '/api/admin/tags/{type}/{value}/rename',
      tags: ['Tags'],
      summary: 'Rename a tag.',
      description:
        'Change the value of a tag. Every feature flag that has the tag gets the new value. If a tag with the new value already exists, the two are merged.',
      successDescription: 'tagWithVersionSchema',
    })
    .input(type({ type: type('string'), value: type('string') }))
    .output(TagWithVersionSchemaSchema),
  getApiAdminTagTypes: oc
    .route({
      method: 'GET',
      path: '/api/admin/tag-types',
      tags: ['Tags'],
      summary: 'Get all tag types',
      description: 'Get a list of all available tag types.',
      successDescription: 'tagTypesSchema',
    })
    .output(TagTypesSchemaSchema),
  postApiAdminTagTypes: oc
    .route({
      method: 'POST',
      path: '/api/admin/tag-types',
      tags: ['Tags'],
      summary: 'Create a tag type',
      description: 'Create a new tag type.',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(TagTypeSchemaSchema)
    .output(TagTypeSchemaSchema),
  postApiAdminTagTypesValidate: oc
    .route({
      method: 'POST',
      path: '/api/admin/tag-types/validate',
      tags: ['Tags'],
      summary: 'Validate a tag type',
      description:
        'Validates whether if the body of the request is a valid tag and whether the a tag type with that name already exists or not. If a tag type with the same name exists, this operation will return a 409 status code.',
      successDescription: 'validateTagTypeSchema',
    })
    .input(TagTypeSchemaSchema)
    .output(ValidateTagTypeSchemaSchema),
  getApiAdminTagTypesName: oc
    .route({
      method: 'GET',
      path: '/api/admin/tag-types/{name}',
      tags: ['Tags'],
      summary: 'Get a tag type',
      description: 'Get a tag type by name.',
      successDescription: 'tagTypeSchema',
    })
    .input(type({ name: type('string') }))
    .output(TagTypeSchemaSchema),
  putApiAdminTagTypesName: oc
    .route({
      method: 'PUT',
      path: '/api/admin/tag-types/{name}',
      tags: ['Tags'],
      summary: 'Update a tag type',
      description: 'Update the configuration for the specified tag type.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        name: type('string'),
        'description?': type('string').describe('The description of the tag type.'),
        'icon?': type('string').describe('The icon of the tag type.'),
        'color?': type('string')
          .and(/^#[0-9A-Fa-f]{6}$/)
          .describe('The hexadecimal color code for the tag type.'),
      }),
    ),
  deleteApiAdminTagTypesName: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/tag-types/{name}',
      tags: ['Tags'],
      summary: 'Delete a tag type',
      description:
        'Deletes a tag type. If any features have tags of this type, those tags will be deleted.',
      successDescription: 'This response has no body.',
    })
    .input(type({ name: type('string') })),
  getApiAdminTagTypesNameValues: oc
    .route({
      method: 'GET',
      path: '/api/admin/tag-types/{name}/values',
      tags: ['Tags'],
      summary: 'Get the values of a tag type with their usage',
      description:
        'Get a page of the values of a tag type, sorted by value, with how many active and archived flags use each value. Flags in projects the user cannot access are not counted.',
      successDescription: 'tagValuesUsageSchema',
    })
    .input(type({ name: type('string'), 'limit?': type('string'), 'offset?': type('string') }))
    .output(TagValuesUsageSchemaSchema),
  getApiAdminAddons: oc
    .route({
      method: 'GET',
      path: '/api/admin/addons',
      tags: ['Addons'],
      summary: 'Get all addons and providers',
      description: 'Retrieve all addons and providers that are defined on this Unleash instance.',
      successDescription: 'addonsSchema',
    })
    .input(type({ 'project?': type('string') }))
    .output(AddonsSchemaSchema),
  postApiAdminAddons: oc
    .route({
      method: 'POST',
      path: '/api/admin/addons',
      tags: ['Addons'],
      summary: 'Create a new addon',
      description:
        'Create an addon instance. The addon must use one of the providers available on this Unleash instance.',
      successDescription: 'addonSchema',
    })
    .input(AddonCreateUpdateSchemaSchema)
    .output(AddonSchemaSchema),
  getApiAdminAddonsId: oc
    .route({
      method: 'GET',
      path: '/api/admin/addons/{id}',
      tags: ['Addons'],
      summary: 'Get a specific addon',
      description:
        'Retrieve information about the addon whose ID matches the ID in the request URL.',
      successDescription: 'addonSchema',
    })
    .input(type({ id: type('string') }))
    .output(AddonSchemaSchema),
  putApiAdminAddonsId: oc
    .route({
      method: 'PUT',
      path: '/api/admin/addons/{id}',
      tags: ['Addons'],
      summary: 'Update an addon',
      description:
        "Update the addon with a specific ID. Any fields in the update object will be updated. Properties that are not included in the update object will not be affected. To empty a property, pass `null` as that property's value.\n\nNote: passing `null` as a value for the description property will set it to an empty string.",
      successDescription: 'addonSchema',
    })
    .input(
      type({
        id: type('string'),
        provider: type('string').describe(
          'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
        ),
        'description?': type('string').describe('A description of the addon.'),
        enabled: type('boolean').describe('Whether the addon should be enabled or not.'),
        parameters: type({ '[string]': 'unknown' }).describe(
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
        ),
        events: type('string[]').describe('The event types that will trigger this specific addon.'),
        'projects?': type('string[]').describe(
          'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
        ),
        'environments?': type('string[]').describe(
          'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
        ),
      }),
    )
    .output(AddonSchemaSchema),
  deleteApiAdminAddonsId: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/addons/{id}',
      tags: ['Addons'],
      summary: 'Delete an addon',
      description: 'Delete the addon specified by the ID in the request path.',
      successDescription: 'This response has no body.',
    })
    .input(type({ id: type('string') })),
  getApiAdminAddonsIdEvents: oc
    .route({
      method: 'GET',
      path: '/api/admin/addons/{id}/events',
      tags: ['Addons'],
      summary: 'Get integration events for a specific integration configuration.',
      description:
        'Returns a list of integration events belonging to a specific integration configuration, identified by its id.',
      successDescription: '#/components/schemas/integrationEventsSchema',
    })
    .input(type({ id: type('string'), 'limit?': type('string'), 'offset?': type('string') }))
    .output(IntegrationEventsSchemaSchema),
  getApiAdminApiTokens: oc
    .route({
      method: 'GET',
      path: '/api/admin/api-tokens',
      tags: ['API tokens'],
      summary: 'Get API tokens',
      description:
        'Retrieves all API tokens that exist in the Unleash instance. Use `appName` to get only the tokens linked to an application.',
      successDescription: 'apiTokensSchema',
    })
    .input(type({ 'appName?': type('string').and(/^IS:.+$/) }))
    .output(ApiTokensSchemaSchema),
  postApiAdminApiTokens: oc
    .route({
      method: 'POST',
      path: '/api/admin/api-tokens',
      tags: ['API tokens'],
      summary: 'Create API token',
      description:
        'Create an API token of a specific type: one of client, admin, frontend, backend.',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(CreateApiTokenSchemaSchema)
    .output(ApiTokenSchemaSchema),
  getApiAdminApiTokensName: oc
    .route({
      method: 'GET',
      path: '/api/admin/api-tokens/{name}',
      tags: ['API tokens'],
      summary: 'Get API tokens by name',
      description:
        'Retrieves all API tokens that match a given token name. Because token names are not unique, this endpoint will always return a list. If no tokens with the provided name exist, the list will be empty. Otherwise, it will contain all the tokens with the given name.',
      successDescription: 'apiTokensSchema',
    })
    .input(type({ name: type('string') }))
    .output(ApiTokensSchemaSchema),
  putApiAdminApiTokensToken: oc
    .route({
      method: 'PUT',
      path: '/api/admin/api-tokens/{token}',
      tags: ['API tokens'],
      summary: 'Update API token',
      description:
        "Updates an existing API token with a new expiry date. The `token` path parameter is the token's `secret`. If the token does not exist, this endpoint returns a 200 OK, but does nothing.",
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        token: type('string'),
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The new time when this token should expire.'),
      }),
    ),
  deleteApiAdminApiTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/api-tokens/{token}',
      tags: ['API tokens'],
      summary: 'Delete API token',
      description:
        "Deletes an existing API token. The `token` path parameter is the token's `secret`. If the token does not exist, this endpoint returns a 200 OK, but does nothing.",
      successDescription: 'This response has no body.',
    })
    .input(type({ token: type('string') })),
  getApiAdminUserAdminInactive: oc
    .route({
      method: 'GET',
      path: '/api/admin/user-admin/inactive',
      tags: ['Users'],
      summary: 'Gets inactive users',
      description:
        'Gets all inactive users. An inactive user is a user that has not logged in in the last 180 days',
      successDescription: 'inactiveUsersSchema',
    })
    .output(InactiveUsersSchemaSchema),
  postApiAdminUserAdminInactiveDelete: oc
    .route({
      method: 'POST',
      path: '/api/admin/user-admin/inactive/delete',
      tags: ['Users'],
      summary: 'Deletes inactive users',
      description: 'Deletes users present in the id list passed in',
      successDescription: 'This response has no body.',
    })
    .input(IdsSchemaSchema),
  deleteApiAdminUserAdminInactiveDelete: oc.route({
    method: 'DELETE',
    path: '/api/admin/user-admin/inactive/delete',
    tags: ['Users'],
    summary: '[BETA] Deletes inactive users',
    description:
      '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nDeletes all inactive users. An inactive user is a user that has not logged in in the last 180 days',
    successDescription: 'This response has no body.',
  }),
  postApiAdminUserAdminValidatePassword: oc
    .route({
      method: 'POST',
      path: '/api/admin/user-admin/validate-password',
      tags: ['Users'],
      summary: 'Validate password for a user',
      description:
        'Validate the password strength. Minimum 10 characters, uppercase letter, number, special character.',
      successDescription: 'This response has no body.',
    })
    .input(PasswordSchemaSchema),
  postApiAdminUserAdminIdChangePassword: oc
    .route({
      method: 'POST',
      path: '/api/admin/user-admin/{id}/change-password',
      tags: ['Users'],
      summary: 'Change password for a user',
      description: 'Change password for a user as an admin',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        password: type('string').describe('The new password to change or validate.'),
        'oldPassword?': type('string').describe(
          'The old password the user is changing. This field is for the non-admin users changing their own password.',
        ),
        'confirmPassword?': type('string').describe(
          'The confirmation of the new password. This field is for the non-admin users changing their own password.',
        ),
      }),
    ),
  postApiAdminUserAdminResetPassword: oc
    .route({
      method: 'POST',
      path: '/api/admin/user-admin/reset-password',
      tags: ['Users'],
      summary: 'Reset user password',
      description: 'Reset user password as an admin',
      successDescription: 'resetPasswordSchema',
    })
    .input(IdSchemaSchema)
    .output(ResetPasswordSchemaSchema),
  getApiAdminUserAdmin: oc
    .route({
      method: 'GET',
      path: '/api/admin/user-admin',
      tags: ['Users'],
      summary:
        'Get all users and [root roles](https://docs.getunleash.io/concepts/rbac#predefined-roles)',
      description: 'Will return all users and all available root roles for the Unleash instance.',
      successDescription: 'usersSchema',
    })
    .output(UsersSchemaSchema),
  postApiAdminUserAdmin: oc
    .route({
      method: 'POST',
      path: '/api/admin/user-admin',
      tags: ['Users'],
      summary: 'Create a new user',
      description: 'Creates a new user with the given root role.',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(CreateUserSchemaSchema)
    .output(CreateUserResponseSchemaSchema),
  getApiAdminUserAdminSearch: oc
    .route({
      method: 'GET',
      path: '/api/admin/user-admin/search',
      tags: ['Users'],
      summary: 'Search users',
      description:
        ' It will preform a simple search based on name and email matching the given query. Requires minimum 2 characters',
      successDescription: 'usersSearchSchema',
    })
    .input(type({ 'q?': type('string') }))
    .output(UsersSearchSchemaSchema),
  getApiAdminUserAdminAccess: oc
    .route({
      method: 'GET',
      path: '/api/admin/user-admin/access',
      tags: ['Users'],
      summary: 'Get basic user and group information',
      description: 'Get a subset of user and group information eligible even for non-admin users',
      successDescription: 'usersGroupsBaseSchema',
    })
    .output(UsersGroupsBaseSchemaSchema),
  getApiAdminUserAdminAdminCount: oc
    .route({
      method: 'GET',
      path: '/api/admin/user-admin/admin-count',
      tags: ['Users'],
      summary: 'Get total count of admin accounts',
      description:
        'Get a total count of admins with password, without password and admin service accounts',
      successDescription: 'adminCountSchema',
    })
    .output(AdminCountSchemaSchema),
  getApiAdminUserAdminId: oc
    .route({
      method: 'GET',
      path: '/api/admin/user-admin/{id}',
      tags: ['Users'],
      summary: 'Get user',
      description: 'Will return a single user by id',
      successDescription: 'userSchema',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserSchemaSchema),
  putApiAdminUserAdminId: oc
    .route({
      method: 'PUT',
      path: '/api/admin/user-admin/{id}',
      tags: ['Users'],
      summary: 'Update a user',
      description: 'Only the explicitly specified fields get updated.',
      successDescription: 'createUserResponseSchema',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'email?': type('string').describe(
          "The user's email address. Must be provided if username is not provided.",
        ),
        'name?': type('string').describe("The user's name (not the user's username)."),
        'rootRole?': type(
          "number.integer >= 0 | 'Admin' | 'Editor' | 'Viewer' | 'Owner' | 'Member' | 'Reader'",
        ).describe(
          "The role to assign to the user. Can be either the role's ID or its unique name.",
        ),
      }),
    )
    .output(CreateUserResponseSchemaSchema),
  deleteApiAdminUserAdminId: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/user-admin/{id}',
      tags: ['Users'],
      summary: 'Delete a user',
      description: 'Deletes the user with the given userId',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  deleteApiAdminUserAdminScimUsers: oc.route({
    method: 'DELETE',
    path: '/api/admin/user-admin/scim-users',
    tags: ['Users'],
    summary: 'Delete all SCIM users',
    description: 'Deletes all users managed by SCIM',
    successDescription: 'This response has no body.',
  }),
  postApiAdminFeedback: oc
    .route({
      method: 'POST',
      path: '/api/admin/feedback',
      tags: ['Admin UI'],
      summary: 'Send Unleash feedback',
      description:
        'Sends feedback gathered from the Unleash UI to the Unleash server. Must be called with a token with an identifiable user (either from being sent from the UI or from using a [PAT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens)).',
      successDescription: 'feedbackResponseSchema',
    })
    .input(FeedbackCreateSchemaSchema)
    .output(FeedbackResponseSchemaSchema),
  putApiAdminFeedbackId: oc
    .route({
      method: 'PUT',
      path: '/api/admin/feedback/{id}',
      tags: ['Admin UI'],
      summary: 'Update Unleash feedback',
      description:
        'Updates the feedback with the provided ID. Only provided fields are updated. Fields left out are left untouched. Must be called with a token with an identifiable user (either from being sent from the UI or from using a [PAT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens)).',
      successDescription: 'feedbackResponseSchema',
    })
    .input(
      type({
        id: type('string'),
        'userId?': type('number.integer').describe('The ID of the user that gave the feedback.'),
        'neverShow?': type('boolean').describe(
          '`true` if the user has asked never to see this feedback questionnaire again.',
        ),
        'given?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When this feedback was given'),
      }),
    )
    .output(FeedbackResponseSchemaSchema),
  getApiAdminProjectsProjectIdOverview: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/overview',
      tags: ['Projects'],
      summary: 'Get an overview of a project.',
      description:
        'This endpoint returns an overview of the specified projects stats, project health, number of members, which environments are configured, and the features types in the project.',
      successDescription: 'projectOverviewSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(ProjectOverviewSchemaSchema),
  getApiAdminProjectsProjectIdDora: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/dora',
      tags: ['Projects'],
      summary: 'Get an overview project dora metrics.',
      description: 'This endpoint returns an overview of the specified dora metrics',
      deprecated: true,
      successDescription: 'projectDoraMetricsSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(ProjectDoraMetricsSchemaSchema),
  getApiAdminProjectsProjectIdApplications: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/applications',
      tags: ['Projects'],
      summary: 'Get a list of all applications for a project.',
      description: 'This endpoint returns an list of all the applications for a project.',
      successDescription: 'projectApplicationsSchema',
    })
    .input(
      type({
        projectId: type('string'),
        'query?': type('string'),
        'offset?': type('string'),
        'limit?': type('string'),
        'sortBy?': type('string'),
        'sortOrder?': type('string'),
      }),
    )
    .output(ProjectApplicationsSchemaSchema),
  getApiAdminProjectsProjectIdFlagCreators: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/flag-creators',
      tags: ['Projects'],
      summary: 'Get a list of all flag creators for a project.',
      description: 'This endpoint returns every user who created a flag in the project.',
      successDescription: 'projectFlagCreatorsSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(ProjectFlagCreatorsSchemaSchema),
  getApiAdminProjectsProjectIdSdksOutdated: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/sdks/outdated',
      tags: ['Projects'],
      summary: 'Get outdated project SDKs',
      description: 'Returns a list of the outdated SDKS with the applications using them.',
      successDescription: 'outdatedSdksSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(OutdatedSdksSchemaSchema),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironment: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}',
      tags: ['Features'],
      summary: 'Get a feature environment',
      description:
        'Information about the enablement status and strategies for a feature flag in specified environment.',
      successDescription: 'featureEnvironmentSchema',
    })
    .input(
      type({ projectId: type('string'), featureName: type('string'), environment: type('string') }),
    )
    .output(FeatureEnvironmentSchemaSchema),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOff: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/off',
      tags: ['Features'],
      summary: 'Disable a feature flag',
      description: 'Disable a feature flag in the specified environment.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({ projectId: type('string'), featureName: type('string'), environment: type('string') }),
    ),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOn: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/on',
      tags: ['Features'],
      summary: 'Enable a feature flag',
      description: 'Enable a feature flag in the specified environment.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({ projectId: type('string'), featureName: type('string'), environment: type('string') }),
    ),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOn: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/bulk_features/environments/{environment}/on',
      tags: ['Features'],
      summary: 'Bulk enable a list of features',
      description: 'This endpoint enables multiple feature flags.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        environment: type('string'),
        features: type(type('string').describe('The feature name we want to toggle'))
          .array()
          .describe('The features that we want to bulk toggle'),
      }),
    ),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOff: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/bulk_features/environments/{environment}/off',
      tags: ['Features'],
      summary: 'Bulk disable a list of features',
      description: 'This endpoint disables multiple feature flags.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        environment: type('string'),
        features: type(type('string').describe('The feature name we want to toggle'))
          .array()
          .describe('The features that we want to bulk toggle'),
      }),
    ),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies',
      tags: ['Features'],
      summary: 'Get feature flag strategies',
      description: 'Get strategies defined for a feature flag in the specified environment.',
      successDescription: 'featureStrategySchema',
    })
    .input(
      type({ projectId: type('string'), featureName: type('string'), environment: type('string') }),
    )
    .output(FeatureStrategySchemaSchema),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies',
      tags: ['Features'],
      summary: 'Add a strategy to a feature flag',
      description: 'Add a strategy to a feature flag in the specified environment.',
      successDescription: 'featureStrategySchema',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        environment: type('string'),
        name: type('string').describe('The name of the strategy type'),
        'title?': type('string | null').describe('A descriptive title for the strategy'),
        'disabled?': type('boolean | null').describe(
          'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        ),
        'sortOrder?': type('number').describe('The order of the strategy in the list'),
        'constraints?': type(ConstraintSchemaSchema)
          .array()
          .describe(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
        'variants?': type(CreateStrategyVariantSchemaSchema)
          .array()
          .describe('Strategy level variants'),
        'parameters?': ParametersSchemaSchema,
        'segments?': type('number[]').describe('Ids of segments to use for this strategy'),
      }),
    )
    .output(FeatureStrategySchemaSchema),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
      tags: ['Features'],
      summary: 'Get a strategy configuration',
      description: 'Get a strategy configuration for an environment in a feature flag.',
      successDescription: 'featureStrategySchema',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        environment: type('string'),
        strategyId: type('string'),
      }),
    )
    .output(FeatureStrategySchemaSchema),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
      tags: ['Features'],
      summary: 'Update a strategy',
      description:
        'Replace strategy configuration for a feature flag in the specified environment.',
      successDescription: 'featureStrategySchema',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        environment: type('string'),
        strategyId: type('string'),
        'name?': type('string').describe(
          "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
        ),
        'sortOrder?': type('number').describe(
          'The order of the strategy in the list in feature environment configuration',
        ),
        'constraints?': type(ConstraintSchemaSchema)
          .array()
          .describe(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
        'title?': type('string | null').describe('A descriptive title for the strategy'),
        'disabled?': type('boolean | null').describe(
          'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
        ),
        'variants?': type(StrategyVariantSchemaSchema).array().describe('Strategy level variants'),
        'segments?': type('number[]').describe('A list of segment ids attached to the strategy'),
        'parameters?': ParametersSchemaSchema,
      }),
    )
    .output(FeatureStrategySchemaSchema),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
      tags: ['Features'],
      summary: 'Delete a strategy from a feature flag',
      description:
        'Delete a strategy configuration from a feature flag in the specified environment.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        environment: type('string'),
        strategyId: type('string'),
      }),
    ),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId: oc
    .route({
      method: 'PATCH',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
      tags: ['Features'],
      summary: 'Change specific properties of a strategy',
      description: 'Change specific properties of a strategy configuration in a feature flag.',
      successDescription: 'featureStrategySchema',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        environment: type('string'),
        strategyId: type('string'),
      }),
    )
    .output(FeatureStrategySchemaSchema),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrder: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/set-sort-order',
      tags: ['Features'],
      summary: 'Set strategy sort order',
      description: 'Set the sort order of the provided list of strategies.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({ projectId: type('string'), featureName: type('string'), environment: type('string') }),
    ),
  getApiAdminProjectsProjectIdFeatures: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/features',
      tags: ['Features'],
      summary: 'Get all features in a project',
      description: 'A list of all features for the specified project.',
      successDescription: 'projectFeaturesSchema',
    })
    .input(type({ projectId: type('string'), 'view?': type("'core'") }))
    .output(ProjectFeaturesSchemaSchema),
  postApiAdminProjectsProjectIdFeatures: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features',
      tags: ['Features'],
      summary: 'Add a new feature flag',
      description: 'Create a new feature flag in a specified project.',
      successDescription: 'featureSchema',
    })
    .input(
      type({
        projectId: type('string'),
        name: type('string').describe('Unique feature name'),
        'type?': type(
          "'experiment' | 'kill-switch' | 'release' | 'operational' | 'permission' | 'sunset'",
        ).describe(
          "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
        ),
        'description?': type('string | null').describe('Detailed description of the feature'),
        'impressionData?': type('boolean').describe(
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        ),
        'tags?': type(TagSchemaSchema).array().describe('Tags to add to the feature.'),
      }),
    )
    .output(FeatureSchemaSchema),
  postApiAdminProjectsProjectIdFeaturesFeatureNameClone: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/clone',
      tags: ['Features'],
      summary: 'Clone a feature flag',
      description:
        'Creates a copy of the specified feature flag. The copy can be created in any project.',
      successDescription: 'featureSchema',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        name: type('string').describe('The name of the new feature'),
        'replaceGroupId?': type('boolean').describe(
          'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
        ),
      }),
    )
    .output(FeatureSchemaSchema),
  getApiAdminProjectsProjectIdFeaturesFeatureName: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/features/{featureName}',
      tags: ['Features'],
      summary: 'Get a feature',
      description:
        'This endpoint returns the information about the requested feature if the feature belongs to the specified project.',
      successDescription: 'featureSchema',
    })
    .input(type({ projectId: type('string'), featureName: type('string') }))
    .output(FeatureSchemaSchema),
  putApiAdminProjectsProjectIdFeaturesFeatureName: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/features/{featureName}',
      tags: ['Features'],
      summary: 'Update a feature flag',
      description:
        'Updates the specified feature if the feature belongs to the specified project. Only the provided properties are updated; any feature properties left out of the request body are left untouched.',
      successDescription: 'featureSchema',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        'description?': type('string').describe('Detailed description of the feature'),
        'type?': type(
          "'experiment' | 'kill-switch' | 'release' | 'operational' | 'permission' | 'sunset'",
        ).describe(
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
        ),
        'stale?': type('boolean').describe('`true` if the feature is archived'),
        'archived?': type('boolean').describe(
          'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
        ),
        'impressionData?': type('boolean').describe(
          '`true` if the impression data collection is enabled for the feature',
        ),
      }),
    )
    .output(FeatureSchemaSchema),
  deleteApiAdminProjectsProjectIdFeaturesFeatureName: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/features/{featureName}',
      tags: ['Features'],
      summary: 'Archive a feature flag',
      description:
        'This endpoint archives the specified feature if the feature belongs to the specified project.',
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), featureName: type('string') })),
  patchApiAdminProjectsProjectIdFeaturesFeatureName: oc
    .route({
      method: 'PATCH',
      path: '/api/admin/projects/{projectId}/features/{featureName}',
      tags: ['Features'],
      summary: 'Modify a feature flag',
      description: 'Change specific properties of a feature flag.',
      successDescription: 'featureSchema',
    })
    .input(type({ projectId: type('string'), featureName: type('string') }))
    .output(FeatureSchemaSchema),
  postApiAdminProjectsProjectIdStale: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/stale',
      tags: ['Features'],
      summary: 'Mark features as stale / not stale',
      description:
        "This endpoint marks the provided list of features as either [stale](https://docs.getunleash.io/concepts/technical-debt#stale-and-potentially-stale-flags) or not stale depending on the request body you send. Any provided features that don't exist are ignored.",
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        features: type(type('string').describe('A feature name'))
          .array()
          .describe('A list of features to mark as (not) stale'),
        stale: type('boolean').describe(
          'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
        ),
      }),
    ),
  putApiAdminProjectsProjectIdTags: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/tags',
      tags: ['Tags'],
      summary: 'Adds a tag to the specified features',
      description: 'Add a tag to a list of features. Create tags if needed.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        features: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('The list of features that will be affected by the tag changes.'),
        tags: UpdateTagsSchemaSchema,
      }),
    ),
  postApiAdminProjectsProjectIdFeaturesChildDependencies: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{child}/dependencies',
      tags: ['Dependencies'],
      summary: 'Add a feature dependency.',
      description:
        'Add a dependency to a parent feature. Each environment will resolve corresponding dependency independently.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        child: type('string'),
        feature: type('string').describe('The name of the feature we depend on.'),
        'enabled?': type('boolean').describe(
          'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
        ),
        'variants?': type('string[]').describe(
          'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
        ),
      }),
    ),
  deleteApiAdminProjectsProjectIdFeaturesChildDependencies: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/features/{child}/dependencies',
      tags: ['Dependencies'],
      summary: 'Deletes feature dependencies.',
      description: 'Remove dependencies to all parent features.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), child: type('string') })),
  deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParent: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/features/{child}/dependencies/{parent}',
      tags: ['Dependencies'],
      summary: 'Deletes a feature dependency.',
      description: 'Remove a dependency to a parent feature.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), child: type('string'), parent: type('string') })),
  getApiAdminProjectsProjectIdFeaturesChildParents: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/features/{child}/parents',
      tags: ['Dependencies'],
      summary: 'List parent options.',
      description: 'List available parents who have no transitive dependencies.',
      successDescription: 'parentFeatureOptionsSchema',
    })
    .input(type({ projectId: type('string'), child: type('string') }))
    .output(ParentFeatureOptionsSchemaSchema),
  getApiAdminProjectsProjectIdFeaturesParentParentVariants: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/features/{parent}/parent-variants',
      tags: ['Dependencies'],
      summary: 'List parent feature variants.',
      description:
        'List available parent variants across all strategy variants and feature environment variants.',
      successDescription: 'parentVariantOptionsSchema',
    })
    .input(type({ projectId: type('string'), parent: type('string') }))
    .output(ParentVariantOptionsSchemaSchema),
  getApiAdminProjectsProjectIdDependencies: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/dependencies',
      tags: ['Dependencies'],
      summary: 'Check dependencies exist.',
      description: 'Check if any dependencies exist in this Unleash instance',
      successDescription: 'dependenciesExistSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(DependenciesExistSchemaSchema),
  postApiAdminProjectsProjectIdEnvironments: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/environments',
      tags: ['Projects'],
      summary: 'Add an environment to a project.',
      description:
        'This endpoint adds the provided environment to the specified project, with optional support for enabling and disabling change requests for the environment and project.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        environment: type('string').describe('The environment to add to the project'),
        'changeRequestsEnabled?': type('boolean').describe(
          'Whether change requests should be enabled or for this environment on the project or not',
        ),
        'defaultStrategy?': CreateFeatureStrategySchemaSchema,
      }),
    ),
  deleteApiAdminProjectsProjectIdEnvironmentsEnvironment: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/environments/{environment}',
      tags: ['Projects'],
      summary: 'Remove an environment from a project.',
      description: 'This endpoint removes the specified environment from the project.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), environment: type('string') })),
  postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategy: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/environments/{environment}/default-strategy',
      tags: ['Projects'],
      summary: 'Set environment-default strategy',
      description:
        'Sets a default strategy for this environment. Unleash will use this strategy by default when enabling a feature flag. Use the wild card "*" for `:environment` to add to all environments. ',
      successDescription: 'createFeatureStrategySchema',
    })
    .input(
      type({
        projectId: type('string'),
        environment: type('string'),
        name: type('string').describe('The name of the strategy type'),
        'title?': type('string | null').describe('A descriptive title for the strategy'),
        'disabled?': type('boolean | null').describe(
          'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        ),
        'sortOrder?': type('number').describe('The order of the strategy in the list'),
        'constraints?': type(ConstraintSchemaSchema)
          .array()
          .describe(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
        'variants?': type(CreateStrategyVariantSchemaSchema)
          .array()
          .describe('Strategy level variants'),
        'parameters?': ParametersSchemaSchema,
        'segments?': type('number[]').describe('Ids of segments to use for this strategy'),
      }),
    )
    .output(CreateFeatureStrategySchemaSchema),
  getApiAdminProjectsProjectIdHealthReport: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/health-report',
      tags: ['Projects'],
      summary: 'Get a health report for a project.',
      description:
        'This endpoint returns a health report for the specified project. This data is used for [the technical debt insights](https://docs.getunleash.io/concepts/technical-debt)',
      deprecated: true,
      successDescription: 'healthReportSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(HealthReportSchemaSchema),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
      tags: ['Features'],
      summary: 'Get variants for a feature in an environment',
      description:
        'Returns the variants for a feature in a specific environment. If the feature has no variants it will return an empty array of variants',
      successDescription: 'featureVariantsSchema',
    })
    .input(
      type({ projectId: type('string'), featureName: type('string'), environment: type('string') }),
    )
    .output(FeatureVariantsSchemaSchema),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
      tags: ['Features'],
      summary: 'Create (overwrite) variants for a feature in an environment',
      description:
        'This overwrites the current variants for the feature flag in the :featureName parameter for the :environment parameter.\n\nThe backend will validate the input for the following invariants:\n\n* If there are variants, there needs to be at least one variant with `weightType: variable`\n\n* The sum of the weights of variants with `weightType: fix` must be strictly less than 1000 (< 1000)\n\nThe backend will also distribute remaining weight up to 1000 after adding the variants with `weightType: fix` together amongst the variants of `weightType: variable`',
      successDescription: 'featureVariantsSchema',
    })
    .input(
      type({ projectId: type('string'), featureName: type('string'), environment: type('string') }),
    )
    .output(FeatureVariantsSchemaSchema),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: oc
    .route({
      method: 'PATCH',
      path: '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
      tags: ['Features'],
      summary: "Patch a feature's variants in an environment",
      description:
        'Apply a list of patches to the features environments in the specified environment. The patch objects should conform to the [JSON-patch format (RFC 6902)](https://www.rfc-editor.org/rfc/rfc6902).',
      successDescription: 'featureVariantsSchema',
    })
    .input(
      type({ projectId: type('string'), featureName: type('string'), environment: type('string') }),
    )
    .output(FeatureVariantsSchemaSchema),
  putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatch: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/features/{featureName}/variants-batch',
      tags: ['Features'],
      summary: 'Create (overwrite) variants for a feature flag in multiple environments',
      description:
        'This overwrites the current variants for the feature flag in the :featureName parameter for the :environment parameter.',
      successDescription: 'featureVariantsSchema',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        'variants?': type(VariantSchemaSchema)
          .array()
          .describe('The variants to write to the provided environments'),
        'environments?': type('string[]').describe(
          'The enviromnents to write the provided variants to',
        ),
      }),
    )
    .output(FeatureVariantsSchemaSchema),
  getApiAdminProjectsProjectIdApiTokens: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/api-tokens',
      tags: ['Projects'],
      summary: 'Get api tokens for project.',
      description:
        'Returns the project-specific [API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys) that have been created for this project.',
      successDescription: 'apiTokensSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(ApiTokensSchemaSchema),
  postApiAdminProjectsProjectIdApiTokens: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/api-tokens',
      tags: ['Projects'],
      summary: 'Create a project API token.',
      description:
        'Endpoint that allows creation of [project API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#api-token-visibility) for the specified project.',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(
      type({
        projectId: type('string'),
        type: type('string')
          .and(
            /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
          )
          .describe(
            'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
          ),
        'environment?': type('string').describe(
          'The environment that the token should be valid for. Defaults to "default".',
        ),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time when the token should expire. The date should be in ISO 8601 format.',
        ),
        tokenName: type('string').describe('A unique name for this particular token'),
      }),
    )
    .output(ApiTokenSchemaSchema),
  deleteApiAdminProjectsProjectIdApiTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/api-tokens/{token}',
      tags: ['Projects'],
      summary: 'Delete a project API token.',
      description:
        "This operation deletes the API token specified in the request URL. If the token doesn't exist, returns an OK response (status code 200).",
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), token: type('string') })),
  postApiAdminProjectsProjectIdDelete: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/delete',
      tags: ['Archive'],
      summary: 'Deletes a list of features',
      description: 'This endpoint deletes the specified features, that are in archive.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        features: type('string[]').describe('List of feature flag names'),
      }),
    ),
  postApiAdminProjectsProjectIdRevive: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/revive',
      tags: ['Archive'],
      summary: 'Revives a list of features',
      description: 'This endpoint revives the specified features.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        features: type('string[]').describe('List of feature flag names'),
      }),
    ),
  postApiAdminProjectsProjectIdArchiveValidate: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/archive/validate',
      tags: ['Features'],
      summary: 'Validates archive features',
      description: 'This endpoint return info about the archive features impact.',
      successDescription: 'validateArchiveFeaturesSchema',
    })
    .input(
      type({
        projectId: type('string'),
        features: type('string[]').describe('List of feature flag names'),
      }),
    )
    .output(ValidateArchiveFeaturesSchemaSchema),
  postApiAdminProjectsProjectIdArchive: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/archive',
      tags: ['Features'],
      summary: 'Archives a list of features',
      description:
        "This endpoint archives the specified features. Any features that are already archived or that don't exist are ignored. All existing features (whether already archived or not) that are provided must belong to the specified project.",
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        features: type('string[]').describe('List of feature flag names'),
      }),
    ),
  getApiAdminProjectsProjectIdInsights: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/insights',
      tags: ['Projects'],
      summary: 'Get an overview of a project insights.',
      description:
        'This endpoint returns insights into the specified projects stats, health, lead time for changes, feature types used, members and change requests.',
      deprecated: true,
      successDescription: 'projectInsightsSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(ProjectInsightsSchemaSchema),
  getApiAdminProjectsProjectIdStatus: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/status',
      tags: ['Projects'],
      summary: 'Get project status',
      description:
        'This endpoint returns information on the status the project, including activities, health, resources, and aggregated flag lifecycle data.',
      successDescription: 'projectStatusSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(ProjectStatusSchemaSchema),
  getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycle: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/features/{featureName}/lifecycle',
      tags: ['Features'],
      summary: 'Get feature lifecycle',
      description: 'Information about the lifecycle stages of the feature.',
      successDescription: 'featureLifecycleSchema',
    })
    .input(type({ projectId: type('string'), featureName: type('string') }))
    .output(FeatureLifecycleSchemaSchema),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleComplete: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/lifecycle/complete',
      tags: ['Features'],
      summary: 'Set feature completed',
      description: 'This will set the feature as completed.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        status: type("'kept' | 'discarded'").describe(
          'The status of the feature after it has been marked as completed',
        ),
        'statusValue?': type('string').describe(
          'The metadata value passed in together with status',
        ),
      }),
    ),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncomplete: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/lifecycle/uncomplete',
      tags: ['Features'],
      summary: 'Set feature uncompleted',
      description: 'This will set the feature as uncompleted.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), featureName: type('string') })),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLink: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/link',
      tags: ['Features'],
      summary: 'Create a feature link',
      description: 'Create a new link for a feature.',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        url: type('string').describe('The URL the feature is linked to'),
        'title?': type('string | null').describe('The description of the link'),
      }),
    ),
  putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/features/{featureName}/link/{linkId}',
      tags: ['Features'],
      summary: 'Update a feature link',
      description: 'Update an existing feature link.',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        featureName: type('string'),
        linkId: type('string'),
        url: type('string').describe('The URL the feature is linked to'),
        'title?': type('string | null').describe('The description of the link'),
      }),
    ),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/features/{featureName}/link/{linkId}',
      tags: ['Features'],
      summary: 'Delete a feature link',
      description: 'Delete a feature link by id.',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(
      type({ projectId: type('string'), featureName: type('string'), linkId: type('string') }),
    ),
  getApiAdminProjectsProjectIdContext: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/context',
      tags: ['Context'],
      summary: '[BETA] Gets configured context fields',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nReturns all configured [Context fields](https://docs.getunleash.io/concepts/unleash-context) that have been created.',
      successDescription: 'contextFieldsSchema',
    })
    .input(type({ projectId: type('string'), 'include?': type('string') }))
    .output(ContextFieldsSchemaSchema),
  postApiAdminProjectsProjectIdContext: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/context',
      tags: ['Context'],
      summary: '[BETA] Create a context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows creation of [custom context fields](https://docs.getunleash.io/concepts/unleash-context#custom-context-fields)',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(
      type({
        projectId: type('string'),
        'description?': type('string').describe('A description of the context field'),
        'stickiness?': type('boolean').describe(
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        ),
        'sortOrder?': type('number.integer').describe(
          'How this context field should be sorted if no other sort order is selected',
        ),
        'legalValues?': type(LegalValueSchemaSchema)
          .array()
          .describe('A list of allowed values for this context field'),
        'project?': type('string').describe(
          'The project this context field belongs to (if it is project-specific)',
        ),
        name: type('string').describe('The name of the context field.'),
      }),
    )
    .output(ContextFieldSchemaSchema),
  getApiAdminProjectsProjectIdContextContextField: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/context/{contextField}',
      tags: ['Context'],
      summary: '[BETA] Gets context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nReturns specific [context field](https://docs.getunleash.io/concepts/unleash-context) identified by the name in the path',
      successDescription: 'contextFieldSchema',
    })
    .input(type({ projectId: type('string'), contextField: type('string') }))
    .output(ContextFieldSchemaSchema),
  putApiAdminProjectsProjectIdContextContextField: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/context/{contextField}',
      tags: ['Context'],
      summary: '[BETA] Update an existing context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows updating a custom context field. Used to toggle stickiness and add/remove legal values for this context field',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        contextField: type('string'),
        'description?': type('string').describe('A description of the context field'),
        'stickiness?': type('boolean').describe(
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        ),
        'sortOrder?': type('number.integer').describe(
          'How this context field should be sorted if no other sort order is selected',
        ),
        'legalValues?': type(LegalValueSchemaSchema)
          .array()
          .describe('A list of allowed values for this context field'),
        'project?': type('string').describe(
          'The project this context field belongs to (if it is project-specific)',
        ),
      }),
    ),
  deleteApiAdminProjectsProjectIdContextContextField: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/context/{contextField}',
      tags: ['Context'],
      summary: '[BETA] Delete an existing context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows deletion of a custom context field. Does not validate that context field is not in use, but since context field configuration is stored in a json blob for the strategy, existing strategies are safe.',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), contextField: type('string') })),
  getApiAdminProjectsProjectIdContextContextFieldStrategies: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/context/{contextField}/strategies',
      tags: ['Strategies'],
      summary: '[BETA] Get strategies that use a context field',
      description:
        "**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nRetrieves a list of all strategies that use the specified context field. If the context field doesn't exist, returns an empty list of strategies",
      successDescription: 'contextFieldStrategiesSchema',
    })
    .input(type({ projectId: type('string'), contextField: type('string') }))
    .output(ContextFieldStrategiesSchemaSchema),
  postApiAdminProjectsProjectIdContextContextFieldLegalValues: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/context/{contextField}/legal-values',
      tags: ['Context'],
      summary: '[BETA] Add or update legal value for the context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows adding or updating a single custom context field legal value. If the legal value already exists, it will be updated with the new description',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        contextField: type('string'),
        value: type('string').describe('The valid value'),
        'description?': type('string').describe('Describes this specific legal value'),
      }),
    ),
  deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValue: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/context/{contextField}/legal-values/{legalValue}',
      tags: ['Context'],
      summary: '[BETA] Delete legal value for the context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nRemoves the specified custom context field legal value. Does not validate that the legal value is not in use and does not remove usage from constraints that use it.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({ projectId: type('string'), contextField: type('string'), legalValue: type('string') }),
    ),
  postApiAdminProjectsProjectIdContextValidate: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/context/validate',
      tags: ['Context'],
      summary: '[BETA] Validate a context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nCheck whether the provided data can be used to create a context field. If the data is not valid, returns a 400 status code with the reason why it is not valid.',
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        projectId: type('string'),
        name: type('string').describe('The name of the represented object.'),
      }),
    ),
  getApiAdminProjectsProjectIdAddons: oc
    .route({
      method: 'GET',
      path: '/api/admin/projects/{projectId}/addons',
      tags: ['Addons'],
      summary: '[BETA] Get all addons for a project',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nRetrieve the addons that belong to this project, along with the providers that are available on this Unleash instance.',
      successDescription: 'addonsSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(AddonsSchemaSchema),
  postApiAdminProjectsProjectIdAddons: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/addons',
      tags: ['Addons'],
      summary: '[BETA] Create a new addon for a project',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nCreate an addon instance belonging to this project. The addon must use one of the providers available on this Unleash instance.',
      successDescription: 'addonSchema',
    })
    .input(
      type({
        projectId: type('string'),
        provider: type('string').describe(
          'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
        ),
        'description?': type('string').describe('A description of the addon.'),
        enabled: type('boolean').describe('Whether the addon should be enabled or not.'),
        parameters: type({ '[string]': 'unknown' }).describe(
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
        ),
        events: type('string[]').describe('The event types that will trigger this specific addon.'),
        'projects?': type('string[]').describe(
          'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
        ),
        'environments?': type('string[]').describe(
          'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
        ),
      }),
    )
    .output(AddonSchemaSchema),
  putApiAdminProjectsProjectIdAddonsId: oc
    .route({
      method: 'PUT',
      path: '/api/admin/projects/{projectId}/addons/{id}',
      tags: ['Addons'],
      summary: "[BETA] Update one of a project's addons",
      description:
        "**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nUpdate the addon with a specific ID. Any fields in the update object will be updated. Properties that are not included in the update object will not be affected. To empty a property, pass `null` as that property's value.\n\nNote: passing `null` as a value for the description property will set it to an empty string.",
      successDescription: 'addonSchema',
    })
    .input(
      type({
        projectId: type('string'),
        id: type('string'),
        provider: type('string').describe(
          'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
        ),
        'description?': type('string').describe('A description of the addon.'),
        enabled: type('boolean').describe('Whether the addon should be enabled or not.'),
        parameters: type({ '[string]': 'unknown' }).describe(
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
        ),
        events: type('string[]').describe('The event types that will trigger this specific addon.'),
        'projects?': type('string[]').describe(
          'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
        ),
        'environments?': type('string[]').describe(
          'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
        ),
      }),
    )
    .output(AddonSchemaSchema),
  getApiAdminLifecycleCount: oc
    .route({
      method: 'GET',
      path: '/api/admin/lifecycle/count',
      tags: ['Features'],
      summary: 'Get all features lifecycle stage count',
      description: 'Information about the number of features in each lifecycle stage.',
      successDescription: 'featureLifecycleCountSchema',
    })
    .output(FeatureLifecycleCountSchemaSchema),
  getApiAdminPersonalDashboard: oc
    .route({
      method: 'GET',
      path: '/api/admin/personal-dashboard',
      tags: ['Projects'],
      summary: 'Get personal dashboard',
      description: 'Return all projects and flags that are relevant to the user.',
      successDescription: 'personalDashboardSchema',
    })
    .output(PersonalDashboardSchemaSchema),
  getApiAdminPersonalDashboardProjectId: oc
    .route({
      method: 'GET',
      path: '/api/admin/personal-dashboard/{projectId}',
      tags: ['Projects'],
      summary: 'Get personal project details',
      description:
        'Return personal dashboard project events, owners, user roles and onboarding status',
      successDescription: 'personalDashboardProjectDetailsSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(PersonalDashboardProjectDetailsSchemaSchema),
  getApiAdminEnvironments: oc
    .route({
      method: 'GET',
      path: '/api/admin/environments',
      tags: ['Environments'],
      summary: 'Get all environments',
      description: 'Retrieves all environments that exist in this Unleash instance.',
      successDescription: 'environmentsSchema',
    })
    .output(EnvironmentsSchemaSchema),
  getApiAdminEnvironmentsName: oc
    .route({
      method: 'GET',
      path: '/api/admin/environments/{name}',
      tags: ['Environments'],
      summary: 'Get the environment with `name`',
      description: 'Retrieves the environment with `name` if it exists in this Unleash instance',
      successDescription: 'environmentSchema',
    })
    .input(type({ name: type('string') }))
    .output(EnvironmentSchemaSchema),
  getApiAdminEnvironmentsProjectProjectId: oc
    .route({
      method: 'GET',
      path: '/api/admin/environments/project/{projectId}',
      tags: ['Environments'],
      summary: 'Get the environments available to a project',
      description:
        'Gets the environments that are available for this project. An environment is available for a project if enabled in the [project configuration](https://docs.getunleash.io/concepts/environments#enable-an-environment)',
      successDescription: 'environmentsProjectSchema',
    })
    .input(type({ projectId: type('string') }))
    .output(EnvironmentsProjectSchemaSchema),
  putApiAdminEnvironmentsSortOrder: oc
    .route({
      method: 'PUT',
      path: '/api/admin/environments/sort-order',
      tags: ['Environments'],
      summary: 'Update environment sort orders',
      description:
        'Updates sort orders for the named environments. Environments not specified are unaffected.',
      successDescription: 'This response has no body.',
    })
    .input(SortOrderSchemaSchema),
  postApiAdminEnvironmentsNameOn: oc
    .route({
      method: 'POST',
      path: '/api/admin/environments/{name}/on',
      tags: ['Environments'],
      summary: 'Toggle the environment with `name` on',
      description:
        'Makes it possible to enable this environment for a project. An environment must first be globally enabled using this endpoint before it can be enabled for a project',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(type({ name: type('string') })),
  postApiAdminEnvironmentsNameOff: oc
    .route({
      method: 'POST',
      path: '/api/admin/environments/{name}/off',
      tags: ['Environments'],
      summary: 'Toggle the environment with `name` off',
      description:
        'Removes this environment from the list of available environments for projects to use',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(type({ name: type('string') })),
  postApiAdminSplashId: oc
    .route({
      method: 'POST',
      path: '/api/admin/splash/{id}',
      tags: ['Admin UI'],
      summary: 'Update splash settings',
      description:
        'This operation updates splash settings for a user, indicating that they have seen a particualar splash screen.',
      successDescription: 'splashResponseSchema',
    })
    .input(type({ id: type('string') }))
    .output(SplashResponseSchemaSchema),
  postApiAdminConstraintsValidate: oc
    .route({
      method: 'POST',
      path: '/api/admin/constraints/validate',
      tags: ['Features'],
      summary: 'Validate constraint',
      description:
        'Validates a constraint definition. Checks whether the context field exists and whether the applied configuration is valid. Additional properties are not allowed on data objects that you send to this endpoint.',
      successStatus: 204,
      successDescription: 'The constraint is valid',
    })
    .input(ConstraintSchemaSchema),
  getApiAdminInviteLinkTokens: oc
    .route({
      method: 'GET',
      path: '/api/admin/invite-link/tokens',
      tags: ['Public signup tokens'],
      summary: 'Get public signup tokens',
      description: 'Retrieves all existing public signup tokens.',
      successDescription: 'publicSignupTokensSchema',
    })
    .output(PublicSignupTokensSchemaSchema),
  postApiAdminInviteLinkTokens: oc
    .route({
      method: 'POST',
      path: '/api/admin/invite-link/tokens',
      tags: ['Public signup tokens'],
      summary: 'Create a public signup token',
      description:
        'Lets administrators create a invite link to share with colleagues.  People that join using the public invite are assigned the `Viewer` role',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(PublicSignupTokenCreateSchemaSchema)
    .output(PublicSignupTokenSchemaSchema),
  getApiAdminInviteLinkTokensToken: oc
    .route({
      method: 'GET',
      path: '/api/admin/invite-link/tokens/{token}',
      tags: ['Public signup tokens'],
      summary: 'Retrieve a token',
      description:
        "Get information about a specific token. The `:token` part of the URL should be the token's secret.",
      successDescription: 'publicSignupTokenSchema',
    })
    .input(type({ token: type('string') }))
    .output(PublicSignupTokenSchemaSchema),
  putApiAdminInviteLinkTokensToken: oc
    .route({
      method: 'PUT',
      path: '/api/admin/invite-link/tokens/{token}',
      tags: ['Public signup tokens'],
      summary: 'Update a public signup token',
      description:
        "Update information about a specific token. The `:token` part of the URL should be the token's secret.",
      successDescription: 'publicSignupTokenSchema',
    })
    .input(
      type({
        token: type('string'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("The token's expiration date."),
        'enabled?': type('boolean').describe('Whether the token is active or not.'),
      }),
    )
    .output(PublicSignupTokenSchemaSchema),
  getApiAdminInstanceAdminStatisticsCsv: oc.route({
    method: 'GET',
    path: '/api/admin/instance-admin/statistics/csv',
    tags: ['Instance Admin'],
    summary: 'Instance usage statistics',
    description:
      'Provides statistics about various features of Unleash to allow for reporting of usage for self-hosted customers. The response contains data such as the number of users, groups, features, strategies, versions, etc.',
    successDescription: 'instanceAdminStatsSchemaCsv',
  }),
  getApiAdminInstanceAdminStatistics: oc
    .route({
      method: 'GET',
      path: '/api/admin/instance-admin/statistics',
      tags: ['Instance Admin'],
      summary: 'Instance usage statistics',
      description:
        'Provides statistics about various features of Unleash to allow for reporting of usage for self-hosted customers. The response contains data such as the number of users, groups, features, strategies, versions, etc.',
      successDescription: 'instanceAdminStatsSchema',
    })
    .output(InstanceAdminStatsSchemaSchema),
  postApiAdminProjectsProjectIdFeaturesFeatureNameFavorites: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/features/{featureName}/favorites',
      tags: ['Features'],
      summary: 'Add feature to favorites',
      description: 'This endpoint marks the feature in the url as favorite',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), featureName: type('string') })),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavorites: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/features/{featureName}/favorites',
      tags: ['Features'],
      summary: 'Remove feature from favorites',
      description: 'This endpoint removes the feature in the url from favorites',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string'), featureName: type('string') })),
  postApiAdminProjectsProjectIdFavorites: oc
    .route({
      method: 'POST',
      path: '/api/admin/projects/{projectId}/favorites',
      tags: ['Features'],
      summary: 'Add project to favorites',
      description: 'This endpoint marks the project in the url as favorite',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string') })),
  deleteApiAdminProjectsProjectIdFavorites: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/projects/{projectId}/favorites',
      tags: ['Features'],
      summary: 'Remove project from favorites',
      description: 'This endpoint removes the project in the url from favorites',
      successDescription: 'This response has no body.',
    })
    .input(type({ projectId: type('string') })),
  postApiAdminSegmentsValidate: oc
    .route({
      method: 'POST',
      path: '/api/admin/segments/validate',
      tags: ['Segments'],
      summary: 'Validates if a segment name exists',
      description:
        'Uses the name provided in the body of the request to validate if the given name exists or not',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(NameSchemaSchema),
  getApiAdminSegmentsStrategiesStrategyId: oc
    .route({
      method: 'GET',
      path: '/api/admin/segments/strategies/{strategyId}',
      tags: ['Segments'],
      summary: 'Get strategy segments',
      description:
        "Retrieve all segments that are referenced by the specified strategy. Returns an empty list of segments if the strategy ID doesn't exist.",
      successDescription: 'segmentsSchema',
    })
    .input(type({ strategyId: type('string') }))
    .output(SegmentsSchemaSchema),
  postApiAdminSegmentsStrategies: oc
    .route({
      method: 'POST',
      path: '/api/admin/segments/strategies',
      tags: ['Strategies'],
      summary: 'Update strategy segments',
      description:
        'Sets the segments of the strategy specified to be exactly the ones passed in the payload. Any segments that were used by the strategy before will be removed if they are not in the provided list of segments.',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(UpdateFeatureStrategySegmentsSchemaSchema)
    .output(UpdateFeatureStrategySegmentsSchemaSchema),
  getApiAdminSegmentsIdStrategies: oc
    .route({
      method: 'GET',
      path: '/api/admin/segments/{id}/strategies',
      tags: ['Segments'],
      summary: 'Get strategies that reference segment',
      description: 'Retrieve all strategies that reference the specified segment.',
      successDescription: 'segmentStrategiesSchema',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SegmentStrategiesSchemaSchema),
  getApiAdminSegmentsId: oc
    .route({
      method: 'GET',
      path: '/api/admin/segments/{id}',
      tags: ['Segments'],
      summary: 'Get a segment',
      description: 'Retrieves a segment based on its ID.',
      successDescription: 'adminSegmentSchema',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AdminSegmentSchemaSchema),
  putApiAdminSegmentsId: oc
    .route({
      method: 'PUT',
      path: '/api/admin/segments/{id}',
      tags: ['Segments'],
      summary: 'Update segment by id',
      description:
        'Updates the content of the segment with the provided payload. Requires `name` and `constraints` to be present. If `project` is not present, it will be set to `null`. Any other fields not specified will be left untouched.',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').describe('The name of the segment'),
        'description?': type('string | null').describe('A description of what the segment is for'),
        'project?': type('string | null').describe('The project the segment belongs to if any.'),
        constraints: type(ConstraintSchemaSchema)
          .array()
          .describe('The list of constraints that make up this segment'),
      }),
    ),
  deleteApiAdminSegmentsId: oc
    .route({
      method: 'DELETE',
      path: '/api/admin/segments/{id}',
      tags: ['Segments'],
      summary: 'Deletes a segment by id',
      description: 'Deletes a segment by its id, if not found returns a 409 error',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getApiAdminSegments: oc
    .route({
      method: 'GET',
      path: '/api/admin/segments',
      tags: ['Segments'],
      summary: 'Get all segments',
      description: 'Retrieves all segments that exist in this Unleash instance.',
      successDescription: 'segmentsSchema',
    })
    .output(SegmentsSchemaSchema),
  postApiAdminSegments: oc
    .route({
      method: 'POST',
      path: '/api/admin/segments',
      tags: ['Segments'],
      summary: 'Create a new segment',
      description: 'Creates a new segment using the payload provided',
      successStatus: 201,
      successDescription: 'The resource was successfully created.',
    })
    .input(UpsertSegmentSchemaSchema)
    .output(AdminSegmentSchemaSchema),
  getApiAdminMaintenance: oc
    .route({
      method: 'GET',
      path: '/api/admin/maintenance',
      tags: ['Maintenance'],
      summary: 'Get maintenance mode status',
      description: 'Tells you whether maintenance mode is enabled or disabled',
      successDescription: 'maintenanceSchema',
    })
    .output(MaintenanceSchemaSchema),
  postApiAdminMaintenance: oc
    .route({
      method: 'POST',
      path: '/api/admin/maintenance',
      tags: ['Maintenance'],
      summary: 'Enabled/disabled maintenance mode',
      description:
        'Lets administrators put Unleash into a mostly read-only mode. While Unleash is in maintenance mode, users can not change any configuration settings',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(ToggleMaintenanceSchemaSchema),
  getApiAdminTelemetrySettings: oc
    .route({
      method: 'GET',
      path: '/api/admin/telemetry/settings',
      tags: ['Telemetry'],
      summary: 'Get telemetry settings',
      description:
        'Provides the configured settings for [telemetry information collection](https://docs.getunleash.io/privacy-and-compliance/data-privacy)',
      successDescription: 'telemetrySettingsSchema',
    })
    .output(TelemetrySettingsSchemaSchema),
  getApiAdminSearchFeatures: oc
    .route({
      method: 'GET',
      path: '/api/admin/search/features',
      tags: ['Search'],
      summary: 'Search and filter features',
      description: 'Search and filter by selected fields.',
      successDescription: 'searchFeaturesSchema',
    })
    .input(
      type({
        'query?': type('string'),
        'project?': type('string').and(
          /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'state?': type('string').and(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'lifecycle?': type('string').and(
          /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'type?': type('string').and(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'createdBy?': type('string').and(
          /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'tag?': type('string').and(
          /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
        ),
        'segment?': type('string').and(
          /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string'),
        'limit?': type('string'),
        'sortBy?': type('string'),
        'sortOrder?': type("'asc' | 'desc'"),
        'favoritesFirst?': type('string'),
        'archived?': type('string').and(/^IS:(true|false)$/),
        'favorite?': type('string').and(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/),
        'createdAt?': type('string').and(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
        'lastSeenAt?': type('string').and(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
      }),
    )
    .output(SearchFeaturesSchemaSchema),
  getApiAdminSearchEvents: oc
    .route({
      method: 'GET',
      path: '/api/admin/search/events',
      tags: ['Events'],
      summary: 'Search for events',
      description: 'Allows searching for events that match the query parameter criteria.',
      successDescription: 'eventSearchResponseSchema',
    })
    .input(
      type({
        'query?': type('string'),
        'id?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/),
        'groupId?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/),
        'feature?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'project?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'type?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'createdBy?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'from?': type('string').and(/^(IS):\d{4}-\d{2}-\d{2}$/),
        'to?': type('string').and(/^(IS):\d{4}-\d{2}-\d{2}$/),
        'offset?': type('string'),
        'limit?': type('string'),
        'environment?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      }),
    )
    .output(EventSearchResponseSchemaSchema),
  getApiAdminFlagCreators: oc
    .route({
      method: 'GET',
      path: '/api/admin/flag-creators',
      tags: ['Users'],
      summary: '[BETA] List users who have created flags in accessible projects.',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nReturns a paginated list of distinct users who have created flags in projects the caller can access. Supports search via `query` against user name, username, or email.',
      successDescription: 'flagCreatorsSchema',
    })
    .input(type({ 'q?': type('string'), 'offset?': type('string'), 'limit?': type('string') }))
    .output(FlagCreatorsSchemaSchema),
  postApiAdminRecordUiError: oc
    .route({
      method: 'POST',
      path: '/api/admin/record-ui-error',
      tags: ['Admin UI'],
      summary: 'Accepts errors from the UI client',
      description:
        'This endpoint accepts error reports from the UI client, so that we can add observability on UI errors.',
      successStatus: 204,
      successDescription: 'This response has no body.',
    })
    .input(RecordUiErrorSchemaSchema),
  getApiClientFeaturesFeatureName: oc
    .route({
      method: 'GET',
      path: '/api/client/features/{featureName}',
      tags: ['Client'],
      summary: 'Get a single feature flag',
      description:
        'Gets all the client data for a single flag. Contains the exact same information about a flag as the `/api/client/features` endpoint does, but only contains data about the specified flag. All SDKs should use `/api/client/features`',
      successDescription: 'clientFeatureSchema',
    })
    .input(type({ featureName: type('string') }))
    .output(ClientFeatureSchemaSchema),
  getApiClientFeatures: oc
    .route({
      method: 'GET',
      path: '/api/client/features',
      tags: ['Client'],
      summary: 'Get all flags (SDK)',
      description:
        'Returns the SDK configuration for all feature flags that are available to the provided API key. Used by SDKs to configure local evaluation',
      successDescription: 'clientFeaturesSchema',
    })
    .output(ClientFeaturesSchemaSchema),
  postApiClientMetrics: oc
    .route({
      method: 'POST',
      path: '/api/client/metrics',
      tags: ['Client'],
      summary: 'Register client usage metrics',
      description:
        "Registers usage metrics. Stores information about how many times each flag was evaluated to enabled and disabled within a time frame. If provided, this operation will also store data on how many times each feature flag's variants were displayed to the end user.",
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(ClientMetricsSchemaSchema),
  postApiClientMetricsBulk: oc
    .route({
      method: 'POST',
      path: '/api/client/metrics/bulk',
      tags: ['Unleash Edge'],
      summary: 'Send metrics in bulk',
      description:
        "This operation accepts batched metrics from any client. Metrics will be inserted into Unleash's metrics storage",
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(BulkMetricsSchemaSchema),
  postApiClientRegister: oc
    .route({
      method: 'POST',
      path: '/api/client/register',
      tags: ['Client'],
      summary: 'Register a client SDK',
      description:
        'Register a client SDK with Unleash. SDKs call this endpoint on startup to tell Unleash about their existence. Used to track custom strategies in use as well as SDK versions.',
      successStatus: 202,
      successDescription: 'This response has no body.',
    })
    .input(ClientApplicationSchemaSchema),
  getApiFrontend: oc
    .route({
      method: 'GET',
      path: '/api/frontend',
      tags: ['Frontend API'],
      summary: 'Retrieve enabled feature flags for the provided context.',
      description:
        'This endpoint returns the list of feature flags that the frontend API evaluates to enabled for the given context. Context values are provided as query parameters. If the Frontend API is disabled 404 is returned.',
      successDescription: 'frontendApiFeaturesSchema',
    })
    .output(FrontendApiFeaturesSchemaSchema),
  postApiFrontend: oc
    .route({
      method: 'POST',
      path: '/api/frontend',
      tags: ['Frontend API'],
      summary: 'Retrieve enabled feature flags for the provided context, using POST.',
      description:
        'This endpoint returns the list of feature flags that the frontend API evaluates to enabled for the given context, using POST. Context values are provided as a `context` property in the request body. If the Frontend API is disabled 404 is returned.',
      successDescription: 'frontendApiFeaturesSchema',
    })
    .input(FrontendApiFeaturesPostSchemaSchema)
    .output(FrontendApiFeaturesSchemaSchema),
  postApiFrontendClientMetrics: oc
    .route({
      method: 'POST',
      path: '/api/frontend/client/metrics',
      tags: ['Frontend API'],
      summary: 'Register client usage metrics',
      description:
        "Registers usage metrics. Stores information about how many times each flag was evaluated to enabled and disabled within a time frame. If provided, this operation will also store data on how many times each feature flag's variants were displayed to the end user. If the Frontend API is disabled 404 is returned.",
      successDescription: 'This response has no body.',
    })
    .input(ClientMetricsSchemaSchema),
  postApiFrontendClientRegister: oc
    .route({
      method: 'POST',
      path: '/api/frontend/client/register',
      tags: ['Frontend API'],
      summary: 'Register a client SDK',
      description:
        'This is for future use. Currently Frontend client registration is not supported. Returning 200 for clients that expect this status code. If the Frontend API is disabled 404 is returned.',
      successDescription: 'This response has no body.',
    })
    .input(FrontendApiClientSchemaSchema),
  postEdgeValidate: oc
    .route({
      method: 'POST',
      path: '/edge/validate',
      tags: ['Unleash Edge'],
      summary: 'Check which tokens are valid',
      description:
        'This operation accepts a list of tokens to validate. Unleash will validate each token you provide. For each valid token you provide, Unleash will return the token along with its type and which projects it has access to.',
      successDescription: 'validatedEdgeTokensSchema',
    })
    .input(TokenStringListSchemaSchema)
    .output(ValidatedEdgeTokensSchemaSchema),
  postEdgeIssueToken: oc
    .route({
      method: 'POST',
      path: '/edge/issue-token',
      tags: ['Unleash Edge'],
      summary: 'Get or create valid tokens for the requested environment',
      description:
        'This operation accepts a list of environments/project pairs to return tokens for. If they do not exist, Unleash will generate them',
      successDescription: 'validatedEdgeTokensSchema',
    })
    .input(EdgeEnvironmentProjectsListSchemaSchema)
    .output(ValidatedEdgeTokensSchemaSchema),
}
