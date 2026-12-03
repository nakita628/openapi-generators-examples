import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  EdgeInstanceDataSchemaSchema,
  EdgeLicenseStateSchemaSchema,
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
  PatchesSchemaSchema,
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
  RecordUiErrorSchemaSchema,
  RequestsPerSecondSegmentedSchemaSchema,
  ResetPasswordSchemaSchema,
  RolesSchemaSchema,
  SdkContextSchemaSchema,
  SearchFeaturesSchemaSchema,
  SegmentStrategiesSchemaSchema,
  SegmentsSchemaSchema,
  SetCorsSchemaSchema,
  SetStrategySortOrderSchemaSchema,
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
  ValidateProjectSchemaSchema,
  ValidateTagTypeSchemaSchema,
  VariantSchemaSchema,
  VariantsSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAdminProjects: t.procedure
    .input(
      z.object({ archived: z.boolean().exactOptional(), view: z.literal('core').exactOptional() }),
    )
    .output(ProjectsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjects: t.procedure
    .input(CreateProjectSchemaSchema)
    .output(ProjectCreatedSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsValidate: t.procedure.input(ValidateProjectSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiAdminProjectsProjectId: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        name: z
          .string()
          .regex(/^(?!\s*$).+/)
          .meta({
            description:
              'The new name of the project. The name must contain at least one non-whitespace character.',
            examples: ['my-renamed-project'],
          }),
        description: z
          .string()
          .meta({
            description: 'A new description for the project',
            examples: ['Anything related to the new UI'],
          })
          .exactOptional(),
        mode: z
          .enum(['open', 'protected', 'private'])
          .meta({
            description:
              'A mode of the project affecting what actions are possible in this project',
            examples: ['open'],
          })
          .exactOptional(),
        defaultStickiness: z
          .string()
          .meta({
            description:
              'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
            examples: ['userId'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectId: t.procedure
    .input(z.object({ projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdSettings: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        mode: z
          .enum(['open', 'protected', 'private'])
          .meta({
            description:
              'A mode of the project affecting what actions are possible in this project',
            examples: ['open'],
          })
          .exactOptional(),
        featureNaming: CreateFeatureNamingPatternSchemaSchema.exactOptional(),
        linkTemplates: z
          .array(ProjectLinkTemplateSchemaSchema)
          .meta({
            description:
              'A list of link templates that can be automatically added to new feature flags.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsArchiveProjectId: t.procedure
    .input(z.object({ projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsReviveProjectId: t.procedure
    .input(z.object({ projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdAccess: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(ProjectAccessSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdAccess: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        roles: z
          .array(
            z.object({
              id: z
                .int()
                .min(1)
                .meta({ description: 'The id of the role.', examples: [1] })
                .exactOptional(),
              groups: z
                .array(z.int())
                .meta({
                  description: 'A list of group ids that will be assigned this role',
                  examples: [[1, 2, 3]],
                })
                .exactOptional(),
              users: z
                .array(z.int())
                .meta({
                  description: 'A list of user ids that will be assigned this role',
                  examples: [[1, 2, 3]],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'A list of roles that are available within this project.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdAccess: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        roles: z
          .array(
            z
              .int()
              .min(0)
              .meta({ description: 'A role ID', examples: [5] }),
          )
          .meta({ description: 'A list of role IDs' }),
        groups: z
          .array(
            z
              .int()
              .min(0)
              .meta({ description: 'A group ID', examples: [5] }),
          )
          .meta({ description: 'A list of group IDs' }),
        users: z
          .array(
            z
              .int()
              .min(0)
              .meta({ description: 'A user ID', examples: [5] }),
          )
          .meta({ description: 'A list of user IDs' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsRolesRoleIdAccess: t.procedure
    .input(z.object({ roleId: z.string() }))
    .output(ProjectRoleUsageSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdUsersUserIdRoles: t.procedure
    .input(z.object({ projectId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdUsersUserIdRoles: t.procedure
    .input(z.object({ projectId: z.string(), userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdGroupsGroupIdRoles: t.procedure
    .input(z.object({ projectId: z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdGroupsGroupIdRoles: t.procedure
    .input(z.object({ projectId: z.string(), groupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProject: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        newProjectId: z
          .string()
          .meta({
            description: 'The project to move the feature flag to.',
            examples: ['newProject'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminPermissions: t.procedure.output(AdminPermissionsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminMetricsRps: t.procedure.output(RequestsPerSecondSegmentedSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminMetricsTraffic: t.procedure
    .input(
      z.object({
        grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
        from: z.iso.date().meta({ examples: ['2024-01-01'] }),
        to: z.iso.date().meta({ examples: ['2024-01-31'] }),
      }),
    )
    .output(TrafficUsageDataSegmentedCombinedSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsConnection: t.procedure
    .input(
      z.object({
        grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
        from: z.iso.date().meta({ examples: ['2024-01-01'] }),
        to: z.iso.date().meta({ examples: ['2024-01-31'] }),
      }),
    )
    .output(MeteredConnectionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsRequest: t.procedure
    .input(
      z.object({
        grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
        from: z.iso.date().meta({ examples: ['2024-01-01'] }),
        to: z.iso.date().meta({ examples: ['2024-01-31'] }),
      }),
    )
    .output(MeteredRequestsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminNotifications: t.procedure.output(NotificationsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminNotificationsRead: t.procedure
    .input(MarkNotificationsAsReadSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInsightsLifecycle: t.procedure
    .input(
      z.object({
        projects: z
          .string()
          .meta({ examples: ['project1,project2,project3'] })
          .exactOptional(),
      }),
    )
    .output(LifecycleTrendsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInsights: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        to: z
          .string()
          .meta({ examples: ['2024-01-31'] })
          .exactOptional(),
      }),
    )
    .output(InstanceInsightsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminEmailSubscriptionSubscription: t.procedure
    .input(z.object({ subscription: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminEmailSubscriptionSubscription: t.procedure
    .input(z.object({ subscription: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminLicensedUsers: t.procedure.output(LicensedUsersSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientMetricsEdge: t.procedure.input(EdgeInstanceDataSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientEdgeLicensingHeartbeat: t.procedure
    .output(EdgeLicenseStateSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesValidate: t.procedure.input(ValidateFeatureSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminFeaturesFeatureNameTags: t.procedure
    .input(z.object({ featureName: z.string() }))
    .output(TagsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminFeaturesFeatureNameTags: t.procedure
    .input(
      z.object({
        featureName: z.string(),
        addedTags: z.array(TagSchemaSchema).meta({ description: 'Tags to add to the feature.' }),
        removedTags: z
          .array(TagSchemaSchema)
          .meta({ description: 'Tags to remove from the feature.' }),
      }),
    )
    .output(TagsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesFeatureNameTags: t.procedure
    .input(
      z.object({
        featureName: z.string(),
        value: z
          .string()
          .min(2)
          .max(50)
          .meta({ description: 'The value of the tag.', examples: ['a-tag-value'] }),
        type: z
          .string()
          .min(2)
          .max(50)
          .meta({
            description:
              'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
            examples: ['simple'],
          }),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .nullable()
          .meta({
            description: 'The hexadecimal color code for the tag type.',
            examples: ['#FFFFFF'],
          })
          .exactOptional(),
      }),
    )
    .output(TagSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminFeaturesFeatureNameTagsTypeValue: t.procedure
    .input(z.object({ featureName: z.string(), type: z.string(), value: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminFeatureTypes: t.procedure.output(FeatureTypesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiAdminFeatureTypesIdLifetime: t.procedure
    .input(
      z.object({
        id: z.string(),
        lifetimeDays: z
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
            examples: [7],
          }),
      }),
    )
    .output(FeatureTypeSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminArchiveFeatureName: t.procedure
    .input(z.object({ featureName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminArchiveReviveFeatureName: t.procedure
    .input(z.object({ featureName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminStrategies: t.procedure.output(StrategiesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminStrategies: t.procedure
    .input(CreateStrategySchemaSchema)
    .output(StrategySchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminStrategiesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(StrategySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminStrategiesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        description: z
          .string()
          .meta({
            description: 'A description of the strategy type.',
            examples: ['Enable the feature for users who have not logged in before.'],
          })
          .exactOptional(),
        parameters: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description: 'The name of the parameter',
                  examples: ['Rollout percentage'],
                }),
              type: z
                .enum(['string', 'percentage', 'list', 'number', 'boolean'])
                .meta({
                  description:
                    'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
                  examples: ['percentage'],
                }),
              description: z
                .string()
                .meta({
                  description:
                    'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
                  examples: ['How many percent of users should see this feature?'],
                })
                .exactOptional(),
              required: z
                .boolean()
                .meta({
                  description:
                    'Whether this parameter must be configured when using the strategy. Defaults to `false`',
                  examples: [false],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminStrategiesName: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminStrategiesStrategyNameDeprecate: t.procedure
    .input(z.object({ strategyName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminStrategiesStrategyNameReactivate: t.procedure
    .input(z.object({ strategyName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEvents: t.procedure
    .input(z.object({ project: z.string().exactOptional() }))
    .output(EventsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEventsFeatureName: t.procedure
    .input(z.object({ featureName: z.string() }))
    .output(FeatureEventsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEventCreators: t.procedure.output(EventCreatorsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminPlayground: t.procedure
    .input(PlaygroundRequestSchemaSchema)
    .output(PlaygroundResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminPlaygroundAdvanced: t.procedure
    .input(AdvancedPlaygroundRequestSchemaSchema)
    .output(AdvancedPlaygroundResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminPlaygroundFeaturesFeatureName: t.procedure
    .input(
      z.object({
        featureName: z.string(),
        environment: z
          .string()
          .meta({
            description: 'The environment to evaluate the feature flag in.',
            examples: ['development'],
          }),
        context: SdkContextSchemaSchema,
      }),
    )
    .output(PlaygroundFeatureResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsUnknownFlags: t.procedure.output(UnknownFlagsResponseSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminMetricsApplicationsAppName: t.procedure
    .input(z.object({ appName: z.string() }))
    .output(ApplicationSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminMetricsApplicationsAppName: t.procedure
    .input(
      z.object({
        appName: z.string(),
        strategies: z
          .array(z.string())
          .meta({
            description:
              'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
            examples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
            examples: ['https://github.com/Unleash/unleash-proxy-client-js'],
          })
          .exactOptional(),
        color: z
          .string()
          .meta({
            description:
              "Css color to be used to color the application's entry in the application list",
            examples: ['red'],
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              "An URL to an icon file to be used for the applications's entry in the application list",
            examples: ['https://github.com/favicon.ico'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminMetricsApplicationsAppName: t.procedure
    .input(z.object({ appName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsApplications: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['first_app'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['type'] })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    )
    .output(ApplicationsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsApplicationsAppNameOverview: t.procedure
    .input(z.object({ appName: z.string() }))
    .output(ApplicationOverviewSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsInstancesAppNameEnvironmentEnvironment: t.procedure
    .input(z.object({ appName: z.string(), environment: z.string() }))
    .output(ApplicationEnvironmentInstancesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsSdksOutdated: t.procedure.output(OutdatedSdksSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminClientMetricsFeaturesNameRaw: t.procedure
    .input(z.object({ name: z.string() }))
    .output(FeatureMetricsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminClientMetricsFeaturesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(FeatureUsageSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUser: t.procedure.output(MeSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserProfile: t.procedure.output(ProfileSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserChangePassword: t.procedure.input(PasswordSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserRoles: t.procedure
    .input(z.object({ projectId: z.string().exactOptional() }))
    .output(RolesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserTokens: t.procedure.output(PatsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserTokens: t.procedure
    .input(CreatePatSchemaSchema)
    .output(PatSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUserTokensId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUiConfig: t.procedure.output(UiConfigSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUiConfigCors: t.procedure.input(SetCorsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminContext: t.procedure
    .input(
      z.object({
        include: z
          .string()
          .meta({ examples: ['project'] })
          .exactOptional(),
      }),
    )
    .output(ContextFieldsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContext: t.procedure
    .input(CreateContextFieldSchemaSchema)
    .output(ContextFieldSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminContextContextField: t.procedure
    .input(z.object({ contextField: z.string() }))
    .output(ContextFieldSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminContextContextField: t.procedure
    .input(
      z.object({
        contextField: z.string(),
        description: z
          .string()
          .meta({
            description: 'A description of the context field',
            examples: ["The user's subscription tier"],
          })
          .exactOptional(),
        stickiness: z
          .boolean()
          .meta({
            description:
              '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
            examples: [false],
          })
          .exactOptional(),
        sortOrder: z
          .int()
          .meta({
            description:
              'How this context field should be sorted if no other sort order is selected',
            examples: [2],
          })
          .exactOptional(),
        legalValues: z
          .array(LegalValueSchemaSchema)
          .meta({
            description: 'A list of allowed values for this context field',
            examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
          })
          .exactOptional(),
        project: z
          .string()
          .meta({
            description: 'The project this context field belongs to (if it is project-specific)',
            examples: ['my-project'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminContextContextField: t.procedure
    .input(z.object({ contextField: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminContextContextFieldStrategies: t.procedure
    .input(z.object({ contextField: z.string() }))
    .output(ContextFieldStrategiesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContextContextFieldLegalValues: t.procedure
    .input(
      z.object({
        contextField: z.string(),
        value: z.string().meta({ description: 'The valid value', examples: ['#c154c1'] }),
        description: z
          .string()
          .meta({ description: 'Describes this specific legal value', examples: ['Deep fuchsia'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminContextContextFieldLegalValuesLegalValue: t.procedure
    .input(z.object({ contextField: z.string(), legalValue: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContextValidate: t.procedure.input(NameSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminFeaturesBatchExport: t.procedure
    .input(ExportQuerySchemaSchema)
    .output(ExportResultSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesBatchValidate: t.procedure
    .input(ImportTogglesSchemaSchema)
    .output(ImportTogglesValidateSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesBatchImport: t.procedure.input(ImportTogglesSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminTags: t.procedure.output(TagsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminTags: t.procedure
    .input(CreateTagSchemaSchema)
    .output(TagWithVersionSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagsType: t.procedure
    .input(z.object({ type: z.string() }))
    .output(TagsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagsTypeValue: t.procedure
    .input(z.object({ type: z.string(), value: z.string() }))
    .output(TagWithVersionSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminTagsTypeValue: t.procedure
    .input(z.object({ type: z.string(), value: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminTagsTypeValueRename: t.procedure
    .input(z.object({ type: z.string(), value: z.string() }))
    .output(TagWithVersionSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagTypes: t.procedure.output(TagTypesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminTagTypes: t.procedure
    .input(TagTypeSchemaSchema)
    .output(TagTypeSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminTagTypesValidate: t.procedure
    .input(TagTypeSchemaSchema)
    .output(ValidateTagTypeSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagTypesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(TagTypeSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminTagTypesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        description: z
          .string()
          .meta({
            description: 'The description of the tag type.',
            examples: ['A tag type for describing the color of a tag.'],
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({ description: 'The icon of the tag type.', examples: ['not-really-used'] })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .meta({
            description: 'The hexadecimal color code for the tag type.',
            examples: ['#FFFFFF'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminTagTypesName: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminTagTypesNameValues: t.procedure
    .input(
      z.object({
        name: z.string(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    )
    .output(TagValuesUsageSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminAddons: t.procedure
    .input(z.object({ project: z.string().exactOptional() }))
    .output(AddonsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAddons: t.procedure
    .input(AddonCreateUpdateSchemaSchema)
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminAddonsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AddonSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminAddonsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        provider: z
          .string()
          .meta({
            description:
              'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
            examples: ['webhook'],
          }),
        description: z
          .string()
          .meta({
            description: 'A description of the addon.',
            examples: [
              'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
            ],
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Whether the addon should be enabled or not.' }),
        parameters: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
            examples: [{ url: 'http://localhost:4242/webhook' }],
          }),
        events: z
          .array(z.string())
          .meta({
            description: 'The event types that will trigger this specific addon.',
            examples: [['feature-created', 'feature-updated']],
          }),
        projects: z
          .array(z.string())
          .meta({
            description:
              'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
            examples: [['new-landing-project', 'signups-v2']],
          })
          .exactOptional(),
        environments: z
          .array(z.string())
          .meta({
            description:
              'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
            examples: [['development', 'production']],
          })
          .exactOptional(),
      }),
    )
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminAddonsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminAddonsIdEvents: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    )
    .output(IntegrationEventsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminApiTokens: t.procedure
    .input(
      z.object({
        appName: z
          .string()
          .regex(/^IS:.+$/)
          .meta({ examples: ['IS:my-application-name'] })
          .exactOptional(),
      }),
    )
    .output(ApiTokensSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminApiTokens: t.procedure
    .input(CreateApiTokenSchemaSchema)
    .output(ApiTokenSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminApiTokensName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ApiTokensSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminApiTokensToken: t.procedure
    .input(
      z.object({
        token: z.string(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The new time when this token should expire.',
            examples: ['2023-09-04T11:26:24+02:00'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminApiTokensToken: t.procedure.input(z.object({ token: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserAdminInactive: t.procedure.output(InactiveUsersSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserAdminInactiveDelete: t.procedure.input(IdsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiAdminUserAdminInactiveDelete: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserAdminValidatePassword: t.procedure.input(PasswordSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserAdminIdChangePassword: t.procedure
    .input(
      z.object({
        id: z.int(),
        password: z
          .string()
          .meta({
            description: 'The new password to change or validate.',
            examples: ['k!5As3HquUrQ'],
          }),
        oldPassword: z
          .string()
          .meta({
            description:
              'The old password the user is changing. This field is for the non-admin users changing their own password.',
            examples: ['Oldk!5As3HquUrQ'],
          })
          .exactOptional(),
        confirmPassword: z
          .string()
          .meta({
            description:
              'The confirmation of the new password. This field is for the non-admin users changing their own password.',
            examples: ['k!5As3HquUrQ'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUserAdminResetPassword: t.procedure
    .input(IdSchemaSchema)
    .output(ResetPasswordSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdmin: t.procedure.output(UsersSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserAdmin: t.procedure
    .input(CreateUserSchemaSchema)
    .output(CreateUserResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdminSearch: t.procedure
    .input(z.object({ q: z.string().exactOptional() }))
    .output(UsersSearchSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdminAccess: t.procedure.output(UsersGroupsBaseSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserAdminAdminCount: t.procedure.output(AdminCountSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserAdminId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(UserSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUserAdminId: t.procedure
    .input(
      z.object({
        id: z.int(),
        email: z
          .string()
          .meta({
            description: "The user's email address. Must be provided if username is not provided.",
            examples: ['user@example.com'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: "The user's name (not the user's username).",
            examples: ['Sam Seawright'],
          })
          .exactOptional(),
        rootRole: z
          .xor([
            z
              .int()
              .min(0)
              .meta({ examples: [1] }),
            z
              .enum(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader'])
              .meta({ examples: ['Admin'] }),
          ])
          .meta({
            description:
              "The role to assign to the user. Can be either the role's ID or its unique name.",
          })
          .exactOptional(),
      }),
    )
    .output(CreateUserResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUserAdminId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiAdminUserAdminScimUsers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminFeedback: t.procedure
    .input(FeedbackCreateSchemaSchema)
    .output(FeedbackResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminFeedbackId: t.procedure
    .input(
      z.object({
        id: z.string(),
        userId: z
          .int()
          .meta({ description: 'The ID of the user that gave the feedback.', examples: [2] })
          .exactOptional(),
        neverShow: z
          .boolean()
          .meta({
            description:
              '`true` if the user has asked never to see this feedback questionnaire again.',
            examples: [false],
          })
          .exactOptional(),
        given: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'When this feedback was given',
            examples: ['2023-07-06T08:29:21.282Z'],
          })
          .exactOptional(),
      }),
    )
    .output(FeedbackResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdOverview: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(ProjectOverviewSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdDora: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(ProjectDoraMetricsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdApplications: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        query: z
          .string()
          .meta({ examples: ['first_app'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['type'] })
          .exactOptional(),
        sortOrder: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    )
    .output(ProjectApplicationsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFlagCreators: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(ProjectFlagCreatorsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdSdksOutdated: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(OutdatedSdksSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironment: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }))
    .output(FeatureEnvironmentSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOff: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOn: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOn: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        environment: z.string(),
        features: z
          .array(z.string().meta({ description: 'The feature name we want to toggle' }))
          .meta({
            description: 'The features that we want to bulk toggle',
            examples: [['feature-a', 'feature-b']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOff: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        environment: z.string(),
        features: z
          .array(z.string().meta({ description: 'The feature name we want to toggle' }))
          .meta({
            description: 'The features that we want to bulk toggle',
            examples: [['feature-a', 'feature-b']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }))
    .output(FeatureStrategySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the strategy type', examples: ['flexibleRollout'] }),
        title: z
          .string()
          .nullable()
          .meta({
            description: 'A descriptive title for the strategy',
            examples: ['Gradual Rollout 25-Prod'],
          })
          .exactOptional(),
        disabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
            examples: [false],
          })
          .exactOptional(),
        sortOrder: z
          .number()
          .meta({ description: 'The order of the strategy in the list', examples: [9999] })
          .exactOptional(),
        constraints: z
          .array(ConstraintSchemaSchema)
          .meta({
            description:
              'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
            examples: [
              [
                {
                  values: ['1', '2'],
                  inverted: false,
                  operator: 'IN',
                  contextName: 'appName',
                  caseInsensitive: false,
                },
              ],
            ],
          })
          .exactOptional(),
        variants: z
          .array(CreateStrategyVariantSchemaSchema)
          .meta({ description: 'Strategy level variants' })
          .exactOptional(),
        parameters: ParametersSchemaSchema.meta({
          description: 'An object containing the parameters for the strategy',
          examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
        }).exactOptional(),
        segments: z
          .array(z.number())
          .meta({ description: 'Ids of segments to use for this strategy', examples: [[1, 2]] })
          .exactOptional(),
      }),
    )
    .output(FeatureStrategySchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        z.object({
          projectId: z.string(),
          featureName: z.string(),
          environment: z.string(),
          strategyId: z.string(),
        }),
      )
      .output(FeatureStrategySchemaSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        z.object({
          projectId: z.string(),
          featureName: z.string(),
          environment: z.string(),
          strategyId: z.string(),
          name: z
            .string()
            .meta({
              description:
                "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
              deprecated: true,
            })
            .exactOptional(),
          sortOrder: z
            .number()
            .meta({
              description:
                'The order of the strategy in the list in feature environment configuration',
            })
            .exactOptional(),
          constraints: z
            .array(ConstraintSchemaSchema)
            .meta({
              description:
                'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
            })
            .exactOptional(),
          title: z
            .string()
            .nullable()
            .meta({
              description: 'A descriptive title for the strategy',
              examples: ['Gradual Rollout 25-Prod'],
            })
            .exactOptional(),
          disabled: z
            .boolean()
            .nullable()
            .meta({
              description:
                'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
              examples: [false],
            })
            .exactOptional(),
          variants: z
            .array(StrategyVariantSchemaSchema)
            .meta({ description: 'Strategy level variants' })
            .exactOptional(),
          segments: z
            .array(z.number())
            .meta({
              description: 'A list of segment ids attached to the strategy',
              examples: [[1, 2]],
            })
            .exactOptional(),
          parameters: ParametersSchemaSchema.exactOptional(),
        }),
      )
      .output(FeatureStrategySchemaSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        z.object({
          projectId: z.string(),
          featureName: z.string(),
          environment: z.string(),
          strategyId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        z.object({
          projectId: z.string(),
          featureName: z.string(),
          environment: z.string(),
          strategyId: z.string(),
          body: PatchesSchemaSchema,
        }),
      )
      .output(FeatureStrategySchemaSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrder:
    t.procedure
      .input(
        z.object({
          projectId: z.string(),
          featureName: z.string(),
          environment: z.string(),
          body: SetStrategySortOrderSchemaSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAdminProjectsProjectIdFeatures: t.procedure
    .input(z.object({ projectId: z.string(), view: z.literal('core').exactOptional() }))
    .output(ProjectFeaturesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeatures: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        name: z
          .string()
          .meta({ description: 'Unique feature name', examples: ['disable-comments'] }),
        type: z
          .enum(['experiment', 'kill-switch', 'release', 'operational', 'permission', 'sunset'])
          .meta({
            description:
              "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
            examples: ['release'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Detailed description of the feature',
            examples: ['Controls disabling of the comments section in case of an incident'],
          })
          .exactOptional(),
        impressionData: z
          .boolean()
          .meta({
            description:
              '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
            examples: [false],
          })
          .exactOptional(),
        tags: z
          .array(TagSchemaSchema)
          .meta({ description: 'Tags to add to the feature.' })
          .exactOptional(),
      }),
    )
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameClone: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the new feature', examples: ['new-feature'] }),
        replaceGroupId: z
          .boolean()
          .meta({
            description:
              'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string() }))
    .output(FeatureSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        description: z
          .string()
          .meta({
            description: 'Detailed description of the feature',
            examples: ['Controls disabling of the comments section in case of an incident'],
          })
          .exactOptional(),
        type: z
          .enum(['experiment', 'kill-switch', 'release', 'operational', 'permission', 'sunset'])
          .meta({
            description:
              'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
            examples: ['kill-switch'],
          })
          .exactOptional(),
        stale: z
          .boolean()
          .meta({ description: '`true` if the feature is archived', examples: [true] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
            examples: [true],
          })
          .exactOptional(),
        impressionData: z
          .boolean()
          .meta({
            description: '`true` if the impression data collection is enabled for the feature',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string(), body: PatchesSchemaSchema }))
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdStale: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        features: z
          .array(z.string().meta({ description: 'A feature name', examples: ['my-feature-5'] }))
          .meta({
            description: 'A list of features to mark as (not) stale',
            examples: [['my-feature-1', 'my-feature-2', 'my-feature-3']],
          }),
        stale: z
          .boolean()
          .meta({
            description:
              'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
            examples: [true],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdTags: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        features: z
          .array(z.string().min(1))
          .meta({ description: 'The list of features that will be affected by the tag changes.' }),
        tags: UpdateTagsSchemaSchema.meta({
          description: 'The tag changes to be applied to the features.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesChildDependencies: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        child: z.string(),
        feature: z
          .string()
          .meta({
            description: 'The name of the feature we depend on.',
            examples: ['parent_feature'],
          }),
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
            examples: [false],
          })
          .exactOptional(),
        variants: z
          .array(z.string())
          .meta({
            description:
              'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
            examples: [['variantA', 'variantB']],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesChildDependencies: t.procedure
    .input(z.object({ projectId: z.string(), child: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParent: t.procedure
    .input(z.object({ projectId: z.string(), child: z.string(), parent: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesChildParents: t.procedure
    .input(z.object({ projectId: z.string(), child: z.string() }))
    .output(ParentFeatureOptionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesParentParentVariants: t.procedure
    .input(z.object({ projectId: z.string(), parent: z.string() }))
    .output(ParentVariantOptionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdDependencies: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(DependenciesExistSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdEnvironments: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        environment: z
          .string()
          .meta({
            description: 'The environment to add to the project',
            examples: ['development'],
          }),
        changeRequestsEnabled: z
          .boolean()
          .meta({
            description:
              'Whether change requests should be enabled or for this environment on the project or not',
            examples: [true],
          })
          .exactOptional(),
        defaultStrategy: CreateFeatureStrategySchemaSchema.meta({
          description: 'A default strategy to create for this environment on the project.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdEnvironmentsEnvironment: t.procedure
    .input(z.object({ projectId: z.string(), environment: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategy: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        environment: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the strategy type', examples: ['flexibleRollout'] }),
        title: z
          .string()
          .nullable()
          .meta({
            description: 'A descriptive title for the strategy',
            examples: ['Gradual Rollout 25-Prod'],
          })
          .exactOptional(),
        disabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
            examples: [false],
          })
          .exactOptional(),
        sortOrder: z
          .number()
          .meta({ description: 'The order of the strategy in the list', examples: [9999] })
          .exactOptional(),
        constraints: z
          .array(ConstraintSchemaSchema)
          .meta({
            description:
              'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
            examples: [
              [
                {
                  values: ['1', '2'],
                  inverted: false,
                  operator: 'IN',
                  contextName: 'appName',
                  caseInsensitive: false,
                },
              ],
            ],
          })
          .exactOptional(),
        variants: z
          .array(CreateStrategyVariantSchemaSchema)
          .meta({ description: 'Strategy level variants' })
          .exactOptional(),
        parameters: ParametersSchemaSchema.meta({
          description: 'An object containing the parameters for the strategy',
          examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
        }).exactOptional(),
        segments: z
          .array(z.number())
          .meta({ description: 'Ids of segments to use for this strategy', examples: [[1, 2]] })
          .exactOptional(),
      }),
    )
    .output(CreateFeatureStrategySchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdHealthReport: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(HealthReportSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }))
    .output(FeatureVariantsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        body: VariantsSchemaSchema,
      }),
    )
    .output(FeatureVariantsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        environment: z.string(),
        body: PatchesSchemaSchema,
      }),
    )
    .output(FeatureVariantsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatch: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        variants: z
          .array(VariantSchemaSchema)
          .meta({ description: 'The variants to write to the provided environments' })
          .exactOptional(),
        environments: z
          .array(z.string())
          .meta({ description: 'The enviromnents to write the provided variants to' })
          .exactOptional(),
      }),
    )
    .output(FeatureVariantsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdApiTokens: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(ApiTokensSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdApiTokens: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        type: z
          .string()
          .regex(
            /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
          )
          .meta({
            description:
              'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
            examples: ['frontend'],
          }),
        environment: z
          .string()
          .default('default')
          .meta({
            description:
              'The environment that the token should be valid for. Defaults to "default".',
            examples: ['development'],
          })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time when the token should expire. The date should be in ISO 8601 format.',
            examples: ['2023-10-01T00:00:00Z'],
          })
          .exactOptional(),
        tokenName: z
          .string()
          .meta({
            description: 'A unique name for this particular token',
            examples: ['some-user'],
          }),
      }),
    )
    .output(ApiTokenSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdApiTokensToken: t.procedure
    .input(z.object({ projectId: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdDelete: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        features: z
          .array(z.string())
          .meta({
            description: 'List of feature flag names',
            examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdRevive: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        features: z
          .array(z.string())
          .meta({
            description: 'List of feature flag names',
            examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdArchiveValidate: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        features: z
          .array(z.string())
          .meta({
            description: 'List of feature flag names',
            examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
          }),
      }),
    )
    .output(ValidateArchiveFeaturesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdArchive: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        features: z
          .array(z.string())
          .meta({
            description: 'List of feature flag names',
            examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdInsights: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(ProjectInsightsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdStatus: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(ProjectStatusSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycle: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string() }))
    .output(FeatureLifecycleSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleComplete: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        status: z
          .enum(['kept', 'discarded'])
          .meta({
            description: 'The status of the feature after it has been marked as completed',
            examples: ['kept'],
          }),
        statusValue: z
          .string()
          .meta({
            description: 'The metadata value passed in together with status',
            examples: ['variant1'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncomplete: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLink: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        url: z
          .string()
          .meta({
            description: 'The URL the feature is linked to',
            examples: ['https://github.com/search?q=cleanupReminder&type=code'],
          }),
        title: z
          .string()
          .nullable()
          .meta({ description: 'The description of the link', examples: ['Github cleanup'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        featureName: z.string(),
        linkId: z.string(),
        url: z
          .string()
          .meta({
            description: 'The URL the feature is linked to',
            examples: ['https://github.com/search?q=cleanupReminder&type=code'],
          }),
        title: z
          .string()
          .nullable()
          .meta({ description: 'The description of the link', examples: ['Github cleanup'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string(), linkId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContext: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        include: z
          .string()
          .meta({ examples: ['project'] })
          .exactOptional(),
      }),
    )
    .output(ContextFieldsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContext: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        description: z
          .string()
          .meta({
            description: 'A description of the context field',
            examples: ["The user's subscription tier"],
          })
          .exactOptional(),
        stickiness: z
          .boolean()
          .meta({
            description:
              '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
            examples: [false],
          })
          .exactOptional(),
        sortOrder: z
          .int()
          .meta({
            description:
              'How this context field should be sorted if no other sort order is selected',
            examples: [2],
          })
          .exactOptional(),
        legalValues: z
          .array(LegalValueSchemaSchema)
          .meta({
            description: 'A list of allowed values for this context field',
            examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
          })
          .exactOptional(),
        project: z
          .string()
          .meta({
            description: 'The project this context field belongs to (if it is project-specific)',
            examples: ['my-project'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the context field.', examples: ['subscriptionTier'] }),
      }),
    )
    .output(ContextFieldSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(z.object({ projectId: z.string(), contextField: z.string() }))
    .output(ContextFieldSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        contextField: z.string(),
        description: z
          .string()
          .meta({
            description: 'A description of the context field',
            examples: ["The user's subscription tier"],
          })
          .exactOptional(),
        stickiness: z
          .boolean()
          .meta({
            description:
              '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
            examples: [false],
          })
          .exactOptional(),
        sortOrder: z
          .int()
          .meta({
            description:
              'How this context field should be sorted if no other sort order is selected',
            examples: [2],
          })
          .exactOptional(),
        legalValues: z
          .array(LegalValueSchemaSchema)
          .meta({
            description: 'A list of allowed values for this context field',
            examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
          })
          .exactOptional(),
        project: z
          .string()
          .meta({
            description: 'The project this context field belongs to (if it is project-specific)',
            examples: ['my-project'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(z.object({ projectId: z.string(), contextField: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContextContextFieldStrategies: t.procedure
    .input(z.object({ projectId: z.string(), contextField: z.string() }))
    .output(ContextFieldStrategiesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContextContextFieldLegalValues: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        contextField: z.string(),
        value: z.string().meta({ description: 'The valid value', examples: ['#c154c1'] }),
        description: z
          .string()
          .meta({ description: 'Describes this specific legal value', examples: ['Deep fuchsia'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValue: t.procedure
    .input(z.object({ projectId: z.string(), contextField: z.string(), legalValue: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContextValidate: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the represented object.', examples: ['betaUser'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdAddons: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(AddonsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdAddons: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        provider: z
          .string()
          .meta({
            description:
              'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
            examples: ['webhook'],
          }),
        description: z
          .string()
          .meta({
            description: 'A description of the addon.',
            examples: [
              'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
            ],
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Whether the addon should be enabled or not.' }),
        parameters: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
            examples: [{ url: 'http://localhost:4242/webhook' }],
          }),
        events: z
          .array(z.string())
          .meta({
            description: 'The event types that will trigger this specific addon.',
            examples: [['feature-created', 'feature-updated']],
          }),
        projects: z
          .array(z.string())
          .meta({
            description:
              'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
            examples: [['new-landing-project', 'signups-v2']],
          })
          .exactOptional(),
        environments: z
          .array(z.string())
          .meta({
            description:
              'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
            examples: [['development', 'production']],
          })
          .exactOptional(),
      }),
    )
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdAddonsId: t.procedure
    .input(
      z.object({
        projectId: z.string(),
        id: z.string(),
        provider: z
          .string()
          .meta({
            description:
              'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
            examples: ['webhook'],
          }),
        description: z
          .string()
          .meta({
            description: 'A description of the addon.',
            examples: [
              'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
            ],
          })
          .exactOptional(),
        enabled: z.boolean().meta({ description: 'Whether the addon should be enabled or not.' }),
        parameters: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
            examples: [{ url: 'http://localhost:4242/webhook' }],
          }),
        events: z
          .array(z.string())
          .meta({
            description: 'The event types that will trigger this specific addon.',
            examples: [['feature-created', 'feature-updated']],
          }),
        projects: z
          .array(z.string())
          .meta({
            description:
              'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
            examples: [['new-landing-project', 'signups-v2']],
          })
          .exactOptional(),
        environments: z
          .array(z.string())
          .meta({
            description:
              'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
            examples: [['development', 'production']],
          })
          .exactOptional(),
      }),
    )
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminLifecycleCount: t.procedure.output(FeatureLifecycleCountSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminPersonalDashboard: t.procedure.output(PersonalDashboardSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminPersonalDashboardProjectId: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(PersonalDashboardProjectDetailsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEnvironments: t.procedure.output(EnvironmentsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminEnvironmentsName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(EnvironmentSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEnvironmentsProjectProjectId: t.procedure
    .input(z.object({ projectId: z.string() }))
    .output(EnvironmentsProjectSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminEnvironmentsSortOrder: t.procedure.input(SortOrderSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminEnvironmentsNameOn: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminEnvironmentsNameOff: t.procedure
    .input(z.object({ name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSplashId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SplashResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConstraintsValidate: t.procedure.input(ConstraintSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminInviteLinkTokens: t.procedure.output(PublicSignupTokensSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminInviteLinkTokens: t.procedure
    .input(PublicSignupTokenCreateSchemaSchema)
    .output(PublicSignupTokenSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInviteLinkTokensToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(PublicSignupTokenSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminInviteLinkTokensToken: t.procedure
    .input(
      z.object({
        token: z.string(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({ description: "The token's expiration date.", examples: ['2023-04-11T15:46:56Z'] })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Whether the token is active or not.', examples: [true] })
          .exactOptional(),
      }),
    )
    .output(PublicSignupTokenSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInstanceAdminStatisticsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminInstanceAdminStatistics: t.procedure
    .output(InstanceAdminStatsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameFavorites: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavorites: t.procedure
    .input(z.object({ projectId: z.string(), featureName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFavorites: t.procedure
    .input(z.object({ projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFavorites: t.procedure
    .input(z.object({ projectId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSegmentsValidate: t.procedure.input(NameSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminSegmentsStrategiesStrategyId: t.procedure
    .input(z.object({ strategyId: z.string() }))
    .output(SegmentsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSegmentsStrategies: t.procedure
    .input(UpdateFeatureStrategySegmentsSchemaSchema)
    .output(UpdateFeatureStrategySegmentsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSegmentsIdStrategies: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SegmentStrategiesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSegmentsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AdminSegmentSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminSegmentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().meta({ description: 'The name of the segment', examples: ['beta-users'] }),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'A description of what the segment is for',
            examples: ['Users willing to help us test and build new features.'],
          })
          .exactOptional(),
        project: z
          .string()
          .nullable()
          .meta({
            description: 'The project the segment belongs to if any.',
            examples: ['red-vista'],
          })
          .exactOptional(),
        constraints: z
          .array(ConstraintSchemaSchema)
          .meta({ description: 'The list of constraints that make up this segment' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminSegmentsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminSegments: t.procedure.output(SegmentsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminSegments: t.procedure
    .input(UpsertSegmentSchemaSchema)
    .output(AdminSegmentSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMaintenance: t.procedure.output(MaintenanceSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminMaintenance: t.procedure.input(ToggleMaintenanceSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminTelemetrySettings: t.procedure.output(TelemetrySettingsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminSearchFeatures: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['feature_a'] })
          .exactOptional(),
        project: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:default'] })
          .exactOptional(),
        state: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:active'] })
          .exactOptional(),
        lifecycle: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:initial'] })
          .exactOptional(),
        type: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:release'] })
          .exactOptional(),
        createdBy: z
          .string()
          .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:1'] })
          .exactOptional(),
        tag: z
          .string()
          .regex(
            /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
          )
          .meta({ examples: ['INCLUDE:simple:my_tag'] })
          .exactOptional(),
        segment: z
          .string()
          .regex(
            /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
          )
          .meta({ examples: ['INCLUDE:pro-users'] })
          .exactOptional(),
        status: z.array(z.string().meta({ examples: ['production:enabled'] })).exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['type'] })
          .exactOptional(),
        sortOrder: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['desc'] })
          .exactOptional(),
        favoritesFirst: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        archived: z
          .string()
          .regex(/^IS:(true|false)$/)
          .meta({ examples: ['IS:true'] })
          .exactOptional(),
        favorite: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/)
          .meta({ examples: ['IS:true'] })
          .exactOptional(),
        createdAt: z
          .string()
          .regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS_ON_OR_AFTER:2023-01-28'] })
          .exactOptional(),
        lastSeenAt: z
          .string()
          .regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS_ON_OR_AFTER:2023-01-28'] })
          .exactOptional(),
      }),
    )
    .output(SearchFeaturesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSearchEvents: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['admin@example.com'] })
          .exactOptional(),
        id: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)
          .meta({ examples: ['IS:123'] })
          .exactOptional(),
        groupId: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)
          .meta({ examples: ['IS:123'] })
          .exactOptional(),
        feature: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:myfeature'] })
          .exactOptional(),
        project: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:default'] })
          .exactOptional(),
        type: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:change-added'] })
          .exactOptional(),
        createdBy: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:2'] })
          .exactOptional(),
        from: z
          .string()
          .regex(/^(IS):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS:2024-01-01'] })
          .exactOptional(),
        to: z
          .string()
          .regex(/^(IS):\d{4}-\d{2}-\d{2}$/)
          .meta({ examples: ['IS:2024-01-31'] })
          .exactOptional(),
        offset: z
          .string()
          .default('0')
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .default('50')
          .meta({ examples: ['50'] })
          .exactOptional(),
        environment: z
          .string()
          .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
          .meta({ examples: ['IS:production'] })
          .exactOptional(),
      }),
    )
    .output(EventSearchResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminFlagCreators: t.procedure
    .input(
      z.object({
        q: z
          .string()
          .meta({ examples: ['ali'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    )
    .output(FlagCreatorsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminRecordUiError: t.procedure.input(RecordUiErrorSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiClientFeaturesFeatureName: t.procedure
    .input(z.object({ featureName: z.string() }))
    .output(ClientFeatureSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientFeatures: t.procedure.output(ClientFeaturesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientMetrics: t.procedure.input(ClientMetricsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientMetricsBulk: t.procedure.input(BulkMetricsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientRegister: t.procedure.input(ClientApplicationSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFrontend: t.procedure.output(FrontendApiFeaturesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFrontend: t.procedure
    .input(FrontendApiFeaturesPostSchemaSchema)
    .output(FrontendApiFeaturesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFrontendClientMetrics: t.procedure.input(ClientMetricsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFrontendClientRegister: t.procedure.input(FrontendApiClientSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
