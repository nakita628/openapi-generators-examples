import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ archived: v.boolean(), view: v.literal('core') })))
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
      v.object({
        projectId: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^(?!\s*$).+/)),
          v.description(
            'The new name of the project. The name must contain at least one non-whitespace character.',
          ),
          v.metadata({ examples: ['my-renamed-project'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A new description for the project'),
            v.metadata({ examples: ['Anything related to the new UI'] }),
          ),
        ),
        mode: v.optional(
          v.pipe(
            v.picklist(['open', 'protected', 'private']),
            v.description(
              'A mode of the project affecting what actions are possible in this project',
            ),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        defaultStickiness: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
            ),
            v.metadata({ examples: ['userId'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectId: t.procedure
    .input(v.object({ projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdSettings: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        mode: v.optional(
          v.pipe(
            v.picklist(['open', 'protected', 'private']),
            v.description(
              'A mode of the project affecting what actions are possible in this project',
            ),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        featureNaming: v.optional(CreateFeatureNamingPatternSchemaSchema),
        linkTemplates: v.optional(
          v.pipe(
            v.array(ProjectLinkTemplateSchemaSchema),
            v.description(
              'A list of link templates that can be automatically added to new feature flags.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsArchiveProjectId: t.procedure
    .input(v.object({ projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsReviveProjectId: t.procedure
    .input(v.object({ projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdAccess: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(ProjectAccessSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdAccess: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        roles: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1)),
                  v.description('The id of the role.'),
                  v.metadata({ examples: [1] }),
                ),
                groups: v.pipe(
                  v.array(v.pipe(v.number(), v.integer())),
                  v.description('A list of group ids that will be assigned this role'),
                  v.metadata({ examples: [[1, 2, 3]] }),
                ),
                users: v.pipe(
                  v.array(v.pipe(v.number(), v.integer())),
                  v.description('A list of user ids that will be assigned this role'),
                  v.metadata({ examples: [[1, 2, 3]] }),
                ),
              }),
            ),
          ),
          v.description('A list of roles that are available within this project.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdAccess: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        roles: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('A role ID'),
              v.metadata({ examples: [5] }),
            ),
          ),
          v.description('A list of role IDs'),
        ),
        groups: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('A group ID'),
              v.metadata({ examples: [5] }),
            ),
          ),
          v.description('A list of group IDs'),
        ),
        users: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('A user ID'),
              v.metadata({ examples: [5] }),
            ),
          ),
          v.description('A list of user IDs'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsRolesRoleIdAccess: t.procedure
    .input(v.object({ roleId: v.string() }))
    .output(ProjectRoleUsageSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdUsersUserIdRoles: t.procedure
    .input(v.object({ projectId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdUsersUserIdRoles: t.procedure
    .input(v.object({ projectId: v.string(), userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdGroupsGroupIdRoles: t.procedure
    .input(v.object({ projectId: v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdGroupsGroupIdRoles: t.procedure
    .input(v.object({ projectId: v.string(), groupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProject: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        newProjectId: v.pipe(
          v.string(),
          v.description('The project to move the feature flag to.'),
          v.metadata({ examples: ['newProject'] }),
        ),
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
      v.object({
        grouping: v.pipe(v.picklist(['daily', 'monthly']), v.metadata({ examples: ['daily'] })),
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-01'] }),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-31'] }),
        ),
      }),
    )
    .output(TrafficUsageDataSegmentedCombinedSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsConnection: t.procedure
    .input(
      v.object({
        grouping: v.pipe(v.picklist(['daily', 'monthly']), v.metadata({ examples: ['daily'] })),
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-01'] }),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-31'] }),
        ),
      }),
    )
    .output(MeteredConnectionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsRequest: t.procedure
    .input(
      v.object({
        grouping: v.pipe(v.picklist(['daily', 'monthly']), v.metadata({ examples: ['daily'] })),
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-01'] }),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2024-01-31'] }),
        ),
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
      v.partial(
        v.object({
          projects: v.pipe(v.string(), v.metadata({ examples: ['project1,project2,project3'] })),
        }),
      ),
    )
    .output(LifecycleTrendsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInsights: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(v.string(), v.metadata({ examples: ['2024-01-01'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['2024-01-31'] })),
        }),
      ),
    )
    .output(InstanceInsightsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminEmailSubscriptionSubscription: t.procedure
    .input(v.object({ subscription: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminEmailSubscriptionSubscription: t.procedure
    .input(v.object({ subscription: v.string() }))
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
    .input(v.object({ featureName: v.string() }))
    .output(TagsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminFeaturesFeatureNameTags: t.procedure
    .input(
      v.object({
        featureName: v.string(),
        addedTags: v.pipe(v.array(TagSchemaSchema), v.description('Tags to add to the feature.')),
        removedTags: v.pipe(
          v.array(TagSchemaSchema),
          v.description('Tags to remove from the feature.'),
        ),
      }),
    )
    .output(TagsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesFeatureNameTags: t.procedure
    .input(
      v.object({
        featureName: v.string(),
        value: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
          v.description('The value of the tag.'),
          v.metadata({ examples: ['a-tag-value'] }),
        ),
        type: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
          v.description(
            'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
          ),
          v.metadata({ examples: ['simple'] }),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
            v.description('The hexadecimal color code for the tag type.'),
            v.metadata({ examples: ['#FFFFFF'] }),
          ),
        ),
      }),
    )
    .output(TagSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminFeaturesFeatureNameTagsTypeValue: t.procedure
    .input(v.object({ featureName: v.string(), type: v.string(), value: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminFeatureTypes: t.procedure.output(FeatureTypesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiAdminFeatureTypesIdLifetime: t.procedure
    .input(
      v.object({
        id: v.string(),
        lifetimeDays: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
          v.description(
            'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
          ),
          v.metadata({ examples: [7] }),
        ),
      }),
    )
    .output(FeatureTypeSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminArchiveFeatureName: t.procedure
    .input(v.object({ featureName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminArchiveReviveFeatureName: t.procedure
    .input(v.object({ featureName: v.string() }))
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
    .input(v.object({ name: v.string() }))
    .output(StrategySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminStrategiesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the strategy type.'),
            v.metadata({
              examples: ['Enable the feature for users who have not logged in before.'],
            }),
          ),
        ),
        parameters: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the parameter'),
                v.metadata({ examples: ['Rollout percentage'] }),
              ),
              type: v.pipe(
                v.picklist(['string', 'percentage', 'list', 'number', 'boolean']),
                v.description(
                  'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
                ),
                v.metadata({ examples: ['percentage'] }),
              ),
              description: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
                  ),
                  v.metadata({ examples: ['How many percent of users should see this feature?'] }),
                ),
              ),
              required: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether this parameter must be configured when using the strategy. Defaults to `false`',
                  ),
                  v.metadata({ examples: [false] }),
                ),
              ),
            }),
          ),
          v.description(
            'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminStrategiesName: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminStrategiesStrategyNameDeprecate: t.procedure
    .input(v.object({ strategyName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminStrategiesStrategyNameReactivate: t.procedure
    .input(v.object({ strategyName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEvents: t.procedure
    .input(v.partial(v.object({ project: v.string() })))
    .output(EventsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEventsFeatureName: t.procedure
    .input(v.object({ featureName: v.string() }))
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
      v.object({
        featureName: v.string(),
        environment: v.pipe(
          v.string(),
          v.description('The environment to evaluate the feature flag in.'),
          v.metadata({ examples: ['development'] }),
        ),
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
    .input(v.object({ appName: v.string() }))
    .output(ApplicationSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminMetricsApplicationsAppName: t.procedure
    .input(
      v.object({
        appName: v.string(),
        strategies: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
            ),
            v.metadata({ examples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
            ),
            v.metadata({ examples: ['https://github.com/Unleash/unleash-proxy-client-js'] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Css color to be used to color the application's entry in the application list",
            ),
            v.metadata({ examples: ['red'] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "An URL to an icon file to be used for the applications's entry in the application list",
            ),
            v.metadata({ examples: ['https://github.com/favicon.ico'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminMetricsApplicationsAppName: t.procedure
    .input(v.object({ appName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsApplications: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['first_app'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          sortBy: v.pipe(v.string(), v.metadata({ examples: ['type'] })),
          sortOrder: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
        }),
      ),
    )
    .output(ApplicationsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsApplicationsAppNameOverview: t.procedure
    .input(v.object({ appName: v.string() }))
    .output(ApplicationOverviewSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsInstancesAppNameEnvironmentEnvironment: t.procedure
    .input(v.object({ appName: v.string(), environment: v.string() }))
    .output(ApplicationEnvironmentInstancesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsSdksOutdated: t.procedure.output(OutdatedSdksSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminClientMetricsFeaturesNameRaw: t.procedure
    .input(v.object({ name: v.string() }))
    .output(FeatureMetricsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminClientMetricsFeaturesName: t.procedure
    .input(v.object({ name: v.string() }))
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
    .input(v.partial(v.object({ projectId: v.string() })))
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
  deleteApiAdminUserTokensId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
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
      v.partial(v.object({ include: v.pipe(v.string(), v.metadata({ examples: ['project'] })) })),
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
    .input(v.object({ contextField: v.string() }))
    .output(ContextFieldSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminContextContextField: t.procedure
    .input(
      v.object({
        contextField: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the context field'),
            v.metadata({ examples: ["The user's subscription tier"] }),
          ),
        ),
        stickiness: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'How this context field should be sorted if no other sort order is selected',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        legalValues: v.optional(
          v.pipe(
            v.array(LegalValueSchemaSchema),
            v.description('A list of allowed values for this context field'),
            v.metadata({
              examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
            }),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.description('The project this context field belongs to (if it is project-specific)'),
            v.metadata({ examples: ['my-project'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminContextContextField: t.procedure
    .input(v.object({ contextField: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminContextContextFieldStrategies: t.procedure
    .input(v.object({ contextField: v.string() }))
    .output(ContextFieldStrategiesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContextContextFieldLegalValues: t.procedure
    .input(
      v.object({
        contextField: v.string(),
        value: v.pipe(
          v.string(),
          v.description('The valid value'),
          v.metadata({ examples: ['#c154c1'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Describes this specific legal value'),
            v.metadata({ examples: ['Deep fuchsia'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminContextContextFieldLegalValuesLegalValue: t.procedure
    .input(v.object({ contextField: v.string(), legalValue: v.string() }))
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
    .input(v.object({ type: v.string() }))
    .output(TagsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagsTypeValue: t.procedure
    .input(v.object({ type: v.string(), value: v.string() }))
    .output(TagWithVersionSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminTagsTypeValue: t.procedure
    .input(v.object({ type: v.string(), value: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminTagsTypeValueRename: t.procedure
    .input(v.object({ type: v.string(), value: v.string() }))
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
    .input(v.object({ name: v.string() }))
    .output(TagTypeSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminTagTypesName: t.procedure
    .input(
      v.object({
        name: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the tag type.'),
            v.metadata({ examples: ['A tag type for describing the color of a tag.'] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description('The icon of the tag type.'),
            v.metadata({ examples: ['not-really-used'] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
            v.description('The hexadecimal color code for the tag type.'),
            v.metadata({ examples: ['#FFFFFF'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminTagTypesName: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminTagTypesNameValues: t.procedure
    .input(
      v.object({
        name: v.string(),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
      }),
    )
    .output(TagValuesUsageSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminAddons: t.procedure
    .input(v.partial(v.object({ project: v.string() })))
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
    .input(v.object({ id: v.string() }))
    .output(AddonSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminAddonsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        provider: v.pipe(
          v.string(),
          v.description(
            'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
          ),
          v.metadata({ examples: ['webhook'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the addon.'),
            v.metadata({
              examples: [
                'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
              ],
            }),
          ),
        ),
        enabled: v.pipe(v.boolean(), v.description('Whether the addon should be enabled or not.')),
        parameters: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
          ),
          v.metadata({ examples: [{ url: 'http://localhost:4242/webhook' }] }),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description('The event types that will trigger this specific addon.'),
          v.metadata({ examples: [['feature-created', 'feature-updated']] }),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
            ),
            v.metadata({ examples: [['new-landing-project', 'signups-v2']] }),
          ),
        ),
        environments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
            ),
            v.metadata({ examples: [['development', 'production']] }),
          ),
        ),
      }),
    )
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminAddonsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminAddonsIdEvents: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
      }),
    )
    .output(IntegrationEventsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminApiTokens: t.procedure
    .input(
      v.partial(
        v.object({
          appName: v.pipe(
            v.pipe(v.string(), v.regex(/^IS:.+$/)),
            v.metadata({ examples: ['IS:my-application-name'] }),
          ),
        }),
      ),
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
    .input(v.object({ name: v.string() }))
    .output(ApiTokensSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminApiTokensToken: t.procedure
    .input(
      v.object({
        token: v.string(),
        expiresAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The new time when this token should expire.'),
          v.metadata({ examples: ['2023-09-04T11:26:24+02:00'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminApiTokensToken: t.procedure.input(v.object({ token: v.string() })).mutation(() => {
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
      v.object({
        id: v.pipe(v.number(), v.integer()),
        password: v.pipe(
          v.string(),
          v.description('The new password to change or validate.'),
          v.metadata({ examples: ['k!5As3HquUrQ'] }),
        ),
        oldPassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The old password the user is changing. This field is for the non-admin users changing their own password.',
            ),
            v.metadata({ examples: ['Oldk!5As3HquUrQ'] }),
          ),
        ),
        confirmPassword: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The confirmation of the new password. This field is for the non-admin users changing their own password.',
            ),
            v.metadata({ examples: ['k!5As3HquUrQ'] }),
          ),
        ),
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
    .input(v.partial(v.object({ q: v.string() })))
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(UserSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUserAdminId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's email address. Must be provided if username is not provided.",
            ),
            v.metadata({ examples: ['user@example.com'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's name (not the user's username)."),
            v.metadata({ examples: ['Sam Seawright'] }),
          ),
        ),
        rootRole: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [1] })),
              v.pipe(
                v.picklist(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader']),
                v.metadata({ examples: ['Admin'] }),
              ),
            ]),
            v.description(
              "The role to assign to the user. Can be either the role's ID or its unique name.",
            ),
          ),
        ),
      }),
    )
    .output(CreateUserResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUserAdminId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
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
      v.object({
        id: v.string(),
        userId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of the user that gave the feedback.'),
            v.metadata({ examples: [2] }),
          ),
        ),
        neverShow: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '`true` if the user has asked never to see this feedback questionnaire again.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        given: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When this feedback was given'),
            v.metadata({ examples: ['2023-07-06T08:29:21.282Z'] }),
          ),
        ),
      }),
    )
    .output(FeedbackResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdOverview: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(ProjectOverviewSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdDora: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(ProjectDoraMetricsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdApplications: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first_app'] }))),
        offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
        limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
        sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['type'] }))),
        sortOrder: v.optional(v.pipe(v.string(), v.metadata({ examples: ['desc'] }))),
      }),
    )
    .output(ProjectApplicationsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFlagCreators: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(ProjectFlagCreatorsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdSdksOutdated: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(OutdatedSdksSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironment: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }))
    .output(FeatureEnvironmentSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOff: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOn: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOn: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        environment: v.string(),
        features: v.pipe(
          v.array(v.pipe(v.string(), v.description('The feature name we want to toggle'))),
          v.description('The features that we want to bulk toggle'),
          v.metadata({ examples: [['feature-a', 'feature-b']] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOff: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        environment: v.string(),
        features: v.pipe(
          v.array(v.pipe(v.string(), v.description('The feature name we want to toggle'))),
          v.description('The features that we want to bulk toggle'),
          v.metadata({ examples: [['feature-a', 'feature-b']] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }))
    .output(FeatureStrategySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        environment: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the strategy type'),
          v.metadata({ examples: ['flexibleRollout'] }),
        ),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A descriptive title for the strategy'),
            v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
          ),
        ),
        disabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.number(),
            v.description('The order of the strategy in the list'),
            v.metadata({ examples: [9999] }),
          ),
        ),
        constraints: v.optional(
          v.pipe(
            v.array(ConstraintSchemaSchema),
            v.description(
              'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
            ),
            v.metadata({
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
            }),
          ),
        ),
        variants: v.optional(
          v.pipe(
            v.array(CreateStrategyVariantSchemaSchema),
            v.description('Strategy level variants'),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            ParametersSchemaSchema,
            v.description('An object containing the parameters for the strategy'),
            v.metadata({
              examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
            }),
          ),
        ),
        segments: v.optional(
          v.pipe(
            v.array(v.number()),
            v.description('Ids of segments to use for this strategy'),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
      }),
    )
    .output(FeatureStrategySchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        v.object({
          projectId: v.string(),
          featureName: v.string(),
          environment: v.string(),
          strategyId: v.string(),
        }),
      )
      .output(FeatureStrategySchemaSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        v.object({
          projectId: v.string(),
          featureName: v.string(),
          environment: v.string(),
          strategyId: v.string(),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          sortOrder: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The order of the strategy in the list in feature environment configuration',
              ),
            ),
          ),
          constraints: v.optional(
            v.pipe(
              v.array(ConstraintSchemaSchema),
              v.description(
                'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
              ),
            ),
          ),
          title: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('A descriptive title for the strategy'),
              v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
            ),
          ),
          disabled: v.optional(
            v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
              ),
              v.metadata({ examples: [false] }),
            ),
          ),
          variants: v.optional(
            v.pipe(v.array(StrategyVariantSchemaSchema), v.description('Strategy level variants')),
          ),
          segments: v.optional(
            v.pipe(
              v.array(v.number()),
              v.description('A list of segment ids attached to the strategy'),
              v.metadata({ examples: [[1, 2]] }),
            ),
          ),
          parameters: v.optional(ParametersSchemaSchema),
        }),
      )
      .output(FeatureStrategySchemaSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        v.object({
          projectId: v.string(),
          featureName: v.string(),
          environment: v.string(),
          strategyId: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        v.object({
          projectId: v.string(),
          featureName: v.string(),
          environment: v.string(),
          strategyId: v.string(),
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
        v.object({
          projectId: v.string(),
          featureName: v.string(),
          environment: v.string(),
          body: SetStrategySortOrderSchemaSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAdminProjectsProjectIdFeatures: t.procedure
    .input(v.object({ projectId: v.string(), view: v.optional(v.literal('core')) }))
    .output(ProjectFeaturesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeatures: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        name: v.pipe(
          v.string(),
          v.description('Unique feature name'),
          v.metadata({ examples: ['disable-comments'] }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'experiment',
              'kill-switch',
              'release',
              'operational',
              'permission',
              'sunset',
            ]),
            v.description(
              "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
            ),
            v.metadata({ examples: ['release'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Detailed description of the feature'),
            v.metadata({
              examples: ['Controls disabling of the comments section in case of an incident'],
            }),
          ),
        ),
        impressionData: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        tags: v.optional(
          v.pipe(v.array(TagSchemaSchema), v.description('Tags to add to the feature.')),
        ),
      }),
    )
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameClone: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the new feature'),
          v.metadata({ examples: ['new-feature'] }),
        ),
        replaceGroupId: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string() }))
    .output(FeatureSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Detailed description of the feature'),
            v.metadata({
              examples: ['Controls disabling of the comments section in case of an incident'],
            }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'experiment',
              'kill-switch',
              'release',
              'operational',
              'permission',
              'sunset',
            ]),
            v.description(
              'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
            ),
            v.metadata({ examples: ['kill-switch'] }),
          ),
        ),
        stale: v.optional(
          v.pipe(
            v.boolean(),
            v.description('`true` if the feature is archived'),
            v.metadata({ examples: [true] }),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        impressionData: v.optional(
          v.pipe(
            v.boolean(),
            v.description('`true` if the impression data collection is enabled for the feature'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string(), body: PatchesSchemaSchema }))
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdStale: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        features: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('A feature name'),
              v.metadata({ examples: ['my-feature-5'] }),
            ),
          ),
          v.description('A list of features to mark as (not) stale'),
          v.metadata({ examples: [['my-feature-1', 'my-feature-2', 'my-feature-3']] }),
        ),
        stale: v.pipe(
          v.boolean(),
          v.description(
            'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdTags: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        features: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('The list of features that will be affected by the tag changes.'),
        ),
        tags: v.pipe(
          UpdateTagsSchemaSchema,
          v.description('The tag changes to be applied to the features.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesChildDependencies: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        child: v.string(),
        feature: v.pipe(
          v.string(),
          v.description('The name of the feature we depend on.'),
          v.metadata({ examples: ['parent_feature'] }),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        variants: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
            ),
            v.metadata({ examples: [['variantA', 'variantB']] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesChildDependencies: t.procedure
    .input(v.object({ projectId: v.string(), child: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParent: t.procedure
    .input(v.object({ projectId: v.string(), child: v.string(), parent: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesChildParents: t.procedure
    .input(v.object({ projectId: v.string(), child: v.string() }))
    .output(ParentFeatureOptionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesParentParentVariants: t.procedure
    .input(v.object({ projectId: v.string(), parent: v.string() }))
    .output(ParentVariantOptionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdDependencies: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(DependenciesExistSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdEnvironments: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        environment: v.pipe(
          v.string(),
          v.description('The environment to add to the project'),
          v.metadata({ examples: ['development'] }),
        ),
        changeRequestsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether change requests should be enabled or for this environment on the project or not',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        defaultStrategy: v.optional(
          v.pipe(
            CreateFeatureStrategySchemaSchema,
            v.description('A default strategy to create for this environment on the project.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdEnvironmentsEnvironment: t.procedure
    .input(v.object({ projectId: v.string(), environment: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategy: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        environment: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the strategy type'),
          v.metadata({ examples: ['flexibleRollout'] }),
        ),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A descriptive title for the strategy'),
            v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
          ),
        ),
        disabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.number(),
            v.description('The order of the strategy in the list'),
            v.metadata({ examples: [9999] }),
          ),
        ),
        constraints: v.optional(
          v.pipe(
            v.array(ConstraintSchemaSchema),
            v.description(
              'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
            ),
            v.metadata({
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
            }),
          ),
        ),
        variants: v.optional(
          v.pipe(
            v.array(CreateStrategyVariantSchemaSchema),
            v.description('Strategy level variants'),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            ParametersSchemaSchema,
            v.description('An object containing the parameters for the strategy'),
            v.metadata({
              examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
            }),
          ),
        ),
        segments: v.optional(
          v.pipe(
            v.array(v.number()),
            v.description('Ids of segments to use for this strategy'),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
      }),
    )
    .output(CreateFeatureStrategySchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdHealthReport: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(HealthReportSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string(), environment: v.string() }))
    .output(FeatureVariantsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        environment: v.string(),
        body: VariantsSchemaSchema,
      }),
    )
    .output(FeatureVariantsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        environment: v.string(),
        body: PatchesSchemaSchema,
      }),
    )
    .output(FeatureVariantsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatch: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        variants: v.optional(
          v.pipe(
            v.array(VariantSchemaSchema),
            v.description('The variants to write to the provided environments'),
          ),
        ),
        environments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The enviromnents to write the provided variants to'),
          ),
        ),
      }),
    )
    .output(FeatureVariantsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdApiTokens: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(ApiTokensSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdApiTokens: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
            ),
          ),
          v.description(
            'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
          ),
          v.metadata({ examples: ['frontend'] }),
        ),
        environment: v.pipe(
          v.optional(v.string(), 'default'),
          v.description(
            'The environment that the token should be valid for. Defaults to "default".',
          ),
          v.metadata({ examples: ['development'] }),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the token should expire. The date should be in ISO 8601 format.',
            ),
            v.metadata({ examples: ['2023-10-01T00:00:00Z'] }),
          ),
        ),
        tokenName: v.pipe(
          v.string(),
          v.description('A unique name for this particular token'),
          v.metadata({ examples: ['some-user'] }),
        ),
      }),
    )
    .output(ApiTokenSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdApiTokensToken: t.procedure
    .input(v.object({ projectId: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdDelete: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        features: v.pipe(
          v.array(v.string()),
          v.description('List of feature flag names'),
          v.metadata({ examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdRevive: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        features: v.pipe(
          v.array(v.string()),
          v.description('List of feature flag names'),
          v.metadata({ examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdArchiveValidate: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        features: v.pipe(
          v.array(v.string()),
          v.description('List of feature flag names'),
          v.metadata({ examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']] }),
        ),
      }),
    )
    .output(ValidateArchiveFeaturesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdArchive: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        features: v.pipe(
          v.array(v.string()),
          v.description('List of feature flag names'),
          v.metadata({ examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdInsights: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(ProjectInsightsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdStatus: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(ProjectStatusSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycle: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string() }))
    .output(FeatureLifecycleSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleComplete: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        status: v.pipe(
          v.picklist(['kept', 'discarded']),
          v.description('The status of the feature after it has been marked as completed'),
          v.metadata({ examples: ['kept'] }),
        ),
        statusValue: v.optional(
          v.pipe(
            v.string(),
            v.description('The metadata value passed in together with status'),
            v.metadata({ examples: ['variant1'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncomplete: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLink: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        url: v.pipe(
          v.string(),
          v.description('The URL the feature is linked to'),
          v.metadata({ examples: ['https://github.com/search?q=cleanupReminder&type=code'] }),
        ),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The description of the link'),
            v.metadata({ examples: ['Github cleanup'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        featureName: v.string(),
        linkId: v.string(),
        url: v.pipe(
          v.string(),
          v.description('The URL the feature is linked to'),
          v.metadata({ examples: ['https://github.com/search?q=cleanupReminder&type=code'] }),
        ),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The description of the link'),
            v.metadata({ examples: ['Github cleanup'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string(), linkId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContext: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        include: v.optional(v.pipe(v.string(), v.metadata({ examples: ['project'] }))),
      }),
    )
    .output(ContextFieldsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContext: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the context field'),
            v.metadata({ examples: ["The user's subscription tier"] }),
          ),
        ),
        stickiness: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'How this context field should be sorted if no other sort order is selected',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        legalValues: v.optional(
          v.pipe(
            v.array(LegalValueSchemaSchema),
            v.description('A list of allowed values for this context field'),
            v.metadata({
              examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
            }),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.description('The project this context field belongs to (if it is project-specific)'),
            v.metadata({ examples: ['my-project'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the context field.'),
          v.metadata({ examples: ['subscriptionTier'] }),
        ),
      }),
    )
    .output(ContextFieldSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(v.object({ projectId: v.string(), contextField: v.string() }))
    .output(ContextFieldSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        contextField: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the context field'),
            v.metadata({ examples: ["The user's subscription tier"] }),
          ),
        ),
        stickiness: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'How this context field should be sorted if no other sort order is selected',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        legalValues: v.optional(
          v.pipe(
            v.array(LegalValueSchemaSchema),
            v.description('A list of allowed values for this context field'),
            v.metadata({
              examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
            }),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.description('The project this context field belongs to (if it is project-specific)'),
            v.metadata({ examples: ['my-project'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(v.object({ projectId: v.string(), contextField: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContextContextFieldStrategies: t.procedure
    .input(v.object({ projectId: v.string(), contextField: v.string() }))
    .output(ContextFieldStrategiesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContextContextFieldLegalValues: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        contextField: v.string(),
        value: v.pipe(
          v.string(),
          v.description('The valid value'),
          v.metadata({ examples: ['#c154c1'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Describes this specific legal value'),
            v.metadata({ examples: ['Deep fuchsia'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValue: t.procedure
    .input(v.object({ projectId: v.string(), contextField: v.string(), legalValue: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContextValidate: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the represented object.'),
          v.metadata({ examples: ['betaUser'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdAddons: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(AddonsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdAddons: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        provider: v.pipe(
          v.string(),
          v.description(
            'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
          ),
          v.metadata({ examples: ['webhook'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the addon.'),
            v.metadata({
              examples: [
                'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
              ],
            }),
          ),
        ),
        enabled: v.pipe(v.boolean(), v.description('Whether the addon should be enabled or not.')),
        parameters: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
          ),
          v.metadata({ examples: [{ url: 'http://localhost:4242/webhook' }] }),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description('The event types that will trigger this specific addon.'),
          v.metadata({ examples: [['feature-created', 'feature-updated']] }),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
            ),
            v.metadata({ examples: [['new-landing-project', 'signups-v2']] }),
          ),
        ),
        environments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
            ),
            v.metadata({ examples: [['development', 'production']] }),
          ),
        ),
      }),
    )
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdAddonsId: t.procedure
    .input(
      v.object({
        projectId: v.string(),
        id: v.string(),
        provider: v.pipe(
          v.string(),
          v.description(
            'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
          ),
          v.metadata({ examples: ['webhook'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the addon.'),
            v.metadata({
              examples: [
                'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
              ],
            }),
          ),
        ),
        enabled: v.pipe(v.boolean(), v.description('Whether the addon should be enabled or not.')),
        parameters: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
          ),
          v.metadata({ examples: [{ url: 'http://localhost:4242/webhook' }] }),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description('The event types that will trigger this specific addon.'),
          v.metadata({ examples: [['feature-created', 'feature-updated']] }),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
            ),
            v.metadata({ examples: [['new-landing-project', 'signups-v2']] }),
          ),
        ),
        environments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
            ),
            v.metadata({ examples: [['development', 'production']] }),
          ),
        ),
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
    .input(v.object({ projectId: v.string() }))
    .output(PersonalDashboardProjectDetailsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEnvironments: t.procedure.output(EnvironmentsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminEnvironmentsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(EnvironmentSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEnvironmentsProjectProjectId: t.procedure
    .input(v.object({ projectId: v.string() }))
    .output(EnvironmentsProjectSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminEnvironmentsSortOrder: t.procedure.input(SortOrderSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminEnvironmentsNameOn: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminEnvironmentsNameOff: t.procedure
    .input(v.object({ name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSplashId: t.procedure
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ token: v.string() }))
    .output(PublicSignupTokenSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminInviteLinkTokensToken: t.procedure
    .input(
      v.object({
        token: v.string(),
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The token's expiration date."),
            v.metadata({ examples: ['2023-04-11T15:46:56Z'] }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the token is active or not.'),
            v.metadata({ examples: [true] }),
          ),
        ),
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
    .input(v.object({ projectId: v.string(), featureName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavorites: t.procedure
    .input(v.object({ projectId: v.string(), featureName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFavorites: t.procedure
    .input(v.object({ projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFavorites: t.procedure
    .input(v.object({ projectId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSegmentsValidate: t.procedure.input(NameSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminSegmentsStrategiesStrategyId: t.procedure
    .input(v.object({ strategyId: v.string() }))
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SegmentStrategiesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSegmentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AdminSegmentSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminSegmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(
          v.string(),
          v.description('The name of the segment'),
          v.metadata({ examples: ['beta-users'] }),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A description of what the segment is for'),
            v.metadata({ examples: ['Users willing to help us test and build new features.'] }),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The project the segment belongs to if any.'),
            v.metadata({ examples: ['red-vista'] }),
          ),
        ),
        constraints: v.pipe(
          v.array(ConstraintSchemaSchema),
          v.description('The list of constraints that make up this segment'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminSegmentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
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
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['feature_a'] })),
          project: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:default'] }),
          ),
          state: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:active'] }),
          ),
          lifecycle: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:initial'] }),
          ),
          type: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:release'] }),
          ),
          createdBy: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ),
            v.metadata({ examples: ['IS:1'] }),
          ),
          tag: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
              ),
            ),
            v.metadata({ examples: ['INCLUDE:simple:my_tag'] }),
          ),
          segment: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
              ),
            ),
            v.metadata({ examples: ['INCLUDE:pro-users'] }),
          ),
          status: v.array(v.pipe(v.string(), v.metadata({ examples: ['production:enabled'] }))),
          offset: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          sortBy: v.pipe(v.string(), v.metadata({ examples: ['type'] })),
          sortOrder: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] })),
          favoritesFirst: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          archived: v.pipe(
            v.pipe(v.string(), v.regex(/^IS:(true|false)$/)),
            v.metadata({ examples: ['IS:true'] }),
          ),
          favorite: v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/)),
            v.metadata({ examples: ['IS:true'] }),
          ),
          createdAt: v.pipe(
            v.pipe(v.string(), v.regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)),
            v.metadata({ examples: ['IS_ON_OR_AFTER:2023-01-28'] }),
          ),
          lastSeenAt: v.pipe(
            v.pipe(v.string(), v.regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)),
            v.metadata({ examples: ['IS_ON_OR_AFTER:2023-01-28'] }),
          ),
        }),
      ),
    )
    .output(SearchFeaturesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSearchEvents: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['admin@example.com'] }))),
        id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)),
            v.metadata({ examples: ['IS:123'] }),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)),
            v.metadata({ examples: ['IS:123'] }),
          ),
        ),
        feature: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:myfeature'] }),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:default'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:change-added'] }),
          ),
        ),
        createdBy: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:2'] }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS):\d{4}-\d{2}-\d{2}$/)),
            v.metadata({ examples: ['IS:2024-01-01'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS):\d{4}-\d{2}-\d{2}$/)),
            v.metadata({ examples: ['IS:2024-01-31'] }),
          ),
        ),
        offset: v.pipe(v.optional(v.string(), '0'), v.metadata({ examples: ['50'] })),
        limit: v.pipe(v.optional(v.string(), '50'), v.metadata({ examples: ['50'] })),
        environment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)),
            v.metadata({ examples: ['IS:production'] }),
          ),
        ),
      }),
    )
    .output(EventSearchResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminFlagCreators: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.pipe(v.string(), v.metadata({ examples: ['ali'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        }),
      ),
    )
    .output(FlagCreatorsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminRecordUiError: t.procedure.input(RecordUiErrorSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiClientFeaturesFeatureName: t.procedure
    .input(v.object({ featureName: v.string() }))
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
