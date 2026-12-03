import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.optionalKey(Schema.Boolean),
          view: Schema.optionalKey(Schema.Literal('core')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjects: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProjectSchemaSchema))
    .output(Schema.toStandardSchemaV1(ProjectCreatedSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsValidate: t.procedure
    .input(Schema.toStandardSchemaV1(ValidateProjectSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          name: Schema.String.check(Schema.isPattern(/^(?!\s*$).+/)).annotate({
            description:
              'The new name of the project. The name must contain at least one non-whitespace character.',
            jsonSchemaExamples: ['my-renamed-project'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new description for the project',
              jsonSchemaExamples: ['Anything related to the new UI'],
            }),
          ),
          mode: Schema.optionalKey(
            Schema.Literals(['open', 'protected', 'private']).annotate({
              description:
                'A mode of the project affecting what actions are possible in this project',
              jsonSchemaExamples: ['open'],
            }),
          ),
          defaultStickiness: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
              jsonSchemaExamples: ['userId'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          mode: Schema.optionalKey(
            Schema.Literals(['open', 'protected', 'private']).annotate({
              description:
                'A mode of the project affecting what actions are possible in this project',
              jsonSchemaExamples: ['open'],
            }),
          ),
          featureNaming: Schema.optionalKey(CreateFeatureNamingPatternSchemaSchema),
          linkTemplates: Schema.optionalKey(
            Schema.Array(ProjectLinkTemplateSchemaSchema).annotate({
              description:
                'A list of link templates that can be automatically added to new feature flags.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsArchiveProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsReviveProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectAccessSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          roles: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'The id of the role.',
                  jsonSchemaExamples: [1],
                }),
              ),
              groups: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'A list of group ids that will be assigned this role',
                  jsonSchemaExamples: [[1, 2, 3]],
                }),
              ),
              users: Schema.optionalKey(
                Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'A list of user ids that will be assigned this role',
                  jsonSchemaExamples: [[1, 2, 3]],
                }),
              ),
            }),
          ).annotate({ description: 'A list of roles that are available within this project.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          roles: Schema.Array(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'A role ID',
              jsonSchemaExamples: [5],
            }),
          ).annotate({ description: 'A list of role IDs' }),
          groups: Schema.Array(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'A group ID',
              jsonSchemaExamples: [5],
            }),
          ).annotate({ description: 'A list of group IDs' }),
          users: Schema.Array(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'A user ID',
              jsonSchemaExamples: [5],
            }),
          ).annotate({ description: 'A list of user IDs' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsRolesRoleIdAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectRoleUsageSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdUsersUserIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, userId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdUsersUserIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, userId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdGroupsGroupIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, groupId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdGroupsGroupIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, groupId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          newProjectId: Schema.String.annotate({
            description: 'The project to move the feature flag to.',
            jsonSchemaExamples: ['newProject'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminPermissions: t.procedure
    .output(Schema.toStandardSchemaV1(AdminPermissionsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsRps: t.procedure
    .output(Schema.toStandardSchemaV1(RequestsPerSecondSegmentedSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsTraffic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grouping: Schema.Literals(['daily', 'monthly']).annotate({
            jsonSchemaExamples: ['daily'],
          }),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-31'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrafficUsageDataSegmentedCombinedSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grouping: Schema.Literals(['daily', 'monthly']).annotate({
            jsonSchemaExamples: ['daily'],
          }),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-31'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeteredConnectionsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grouping: Schema.Literals(['daily', 'monthly']).annotate({
            jsonSchemaExamples: ['daily'],
          }),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2024-01-31'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeteredRequestsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminNotifications: t.procedure
    .output(Schema.toStandardSchemaV1(NotificationsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminNotificationsRead: t.procedure
    .input(Schema.toStandardSchemaV1(MarkNotificationsAsReadSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInsightsLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projects: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['project1,project2,project3'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LifecycleTrendsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInsights: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2024-01-01'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2024-01-31'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstanceInsightsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminEmailSubscriptionSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscription: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminEmailSubscriptionSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscription: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminLicensedUsers: t.procedure
    .output(Schema.toStandardSchemaV1(LicensedUsersSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientMetricsEdge: t.procedure
    .input(Schema.toStandardSchemaV1(EdgeInstanceDataSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientEdgeLicensingHeartbeat: t.procedure
    .output(Schema.toStandardSchemaV1(EdgeLicenseStateSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesValidate: t.procedure
    .input(Schema.toStandardSchemaV1(ValidateFeatureSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminFeaturesFeatureNameTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })))
    .output(Schema.toStandardSchemaV1(TagsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminFeaturesFeatureNameTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          featureName: Schema.String,
          addedTags: Schema.Array(TagSchemaSchema).annotate({
            description: 'Tags to add to the feature.',
          }),
          removedTags: Schema.Array(TagSchemaSchema).annotate({
            description: 'Tags to remove from the feature.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesFeatureNameTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          featureName: Schema.String,
          value: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'The value of the tag.', jsonSchemaExamples: ['a-tag-value'] }),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
            jsonSchemaExamples: ['simple'],
          }),
          color: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
              description: 'The hexadecimal color code for the tag type.',
              jsonSchemaExamples: ['#FFFFFF'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminFeaturesFeatureNameTagsTypeValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ featureName: Schema.String, type: Schema.String, value: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminFeatureTypes: t.procedure
    .output(Schema.toStandardSchemaV1(FeatureTypesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminFeatureTypesIdLifetime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          lifetimeDays: Schema.NullOr(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ).annotate({
            description:
              'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
            jsonSchemaExamples: [7],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureTypeSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminArchiveFeatureName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminArchiveReviveFeatureName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminStrategies: t.procedure
    .output(Schema.toStandardSchemaV1(StrategiesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminStrategies: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStrategySchemaSchema))
    .output(Schema.toStandardSchemaV1(StrategySchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminStrategiesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(StrategySchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminStrategiesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the strategy type.',
              jsonSchemaExamples: ['Enable the feature for users who have not logged in before.'],
            }),
          ),
          parameters: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'The name of the parameter',
                jsonSchemaExamples: ['Rollout percentage'],
              }),
              type: Schema.Literals(['string', 'percentage', 'list', 'number', 'boolean']).annotate(
                {
                  description:
                    'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
                  jsonSchemaExamples: ['percentage'],
                },
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
                  jsonSchemaExamples: ['How many percent of users should see this feature?'],
                }),
              ),
              required: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether this parameter must be configured when using the strategy. Defaults to `false`',
                  jsonSchemaExamples: [false],
                }),
              ),
            }),
          ).annotate({
            description:
              'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminStrategiesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminStrategiesStrategyNameDeprecate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ strategyName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminStrategiesStrategyNameReactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ strategyName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(EventsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEventsFeatureName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })))
    .output(Schema.toStandardSchemaV1(FeatureEventsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEventCreators: t.procedure
    .output(Schema.toStandardSchemaV1(EventCreatorsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminPlayground: t.procedure
    .input(Schema.toStandardSchemaV1(PlaygroundRequestSchemaSchema))
    .output(Schema.toStandardSchemaV1(PlaygroundResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminPlaygroundAdvanced: t.procedure
    .input(Schema.toStandardSchemaV1(AdvancedPlaygroundRequestSchemaSchema))
    .output(Schema.toStandardSchemaV1(AdvancedPlaygroundResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminPlaygroundFeaturesFeatureName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          featureName: Schema.String,
          environment: Schema.String.annotate({
            description: 'The environment to evaluate the feature flag in.',
            jsonSchemaExamples: ['development'],
          }),
          context: SdkContextSchemaSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaygroundFeatureResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsUnknownFlags: t.procedure
    .output(Schema.toStandardSchemaV1(UnknownFlagsResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsApplicationsAppName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminMetricsApplicationsAppName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appName: Schema.String,
          strategies: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
              jsonSchemaExamples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
              jsonSchemaExamples: ['https://github.com/Unleash/unleash-proxy-client-js'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Css color to be used to color the application's entry in the application list",
              jsonSchemaExamples: ['red'],
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An URL to an icon file to be used for the applications's entry in the application list",
              jsonSchemaExamples: ['https://github.com/favicon.ico'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminMetricsApplicationsAppName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_app'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['type'] })),
          sortOrder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsApplicationsAppNameOverview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationOverviewSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsInstancesAppNameEnvironmentEnvironment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ appName: Schema.String, environment: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationEnvironmentInstancesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsSdksOutdated: t.procedure
    .output(Schema.toStandardSchemaV1(OutdatedSdksSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminClientMetricsFeaturesNameRaw: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(FeatureMetricsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminClientMetricsFeaturesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(FeatureUsageSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUser: t.procedure.output(Schema.toStandardSchemaV1(MeSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserProfile: t.procedure
    .output(Schema.toStandardSchemaV1(ProfileSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUserChangePassword: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(RolesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserTokens: t.procedure
    .output(Schema.toStandardSchemaV1(PatsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUserTokens: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePatSchemaSchema))
    .output(Schema.toStandardSchemaV1(PatSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUserTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUiConfig: t.procedure
    .output(Schema.toStandardSchemaV1(UiConfigSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUiConfigCors: t.procedure
    .input(Schema.toStandardSchemaV1(SetCorsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['project'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextFieldsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContext: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContextFieldSchemaSchema))
    .output(Schema.toStandardSchemaV1(ContextFieldSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminContextContextField: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContextFieldSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminContextContextField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contextField: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the context field',
              jsonSchemaExamples: ["The user's subscription tier"],
            }),
          ),
          stickiness: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
              jsonSchemaExamples: [false],
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'How this context field should be sorted if no other sort order is selected',
              jsonSchemaExamples: [2],
            }),
          ),
          legalValues: Schema.optionalKey(
            Schema.Array(LegalValueSchemaSchema).annotate({
              description: 'A list of allowed values for this context field',
              jsonSchemaExamples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
            }),
          ),
          project: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project this context field belongs to (if it is project-specific)',
              jsonSchemaExamples: ['my-project'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminContextContextField: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminContextContextFieldStrategies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContextFieldStrategiesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContextContextFieldLegalValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contextField: Schema.String,
          value: Schema.String.annotate({
            description: 'The valid value',
            jsonSchemaExamples: ['#c154c1'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Describes this specific legal value',
              jsonSchemaExamples: ['Deep fuchsia'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminContextContextFieldLegalValuesLegalValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contextField: Schema.String, legalValue: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContextValidate: t.procedure
    .input(Schema.toStandardSchemaV1(NameSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesBatchExport: t.procedure
    .input(Schema.toStandardSchemaV1(ExportQuerySchemaSchema))
    .output(Schema.toStandardSchemaV1(ExportResultSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesBatchValidate: t.procedure
    .input(Schema.toStandardSchemaV1(ImportTogglesSchemaSchema))
    .output(Schema.toStandardSchemaV1(ImportTogglesValidateSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesBatchImport: t.procedure
    .input(Schema.toStandardSchemaV1(ImportTogglesSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTags: t.procedure.output(Schema.toStandardSchemaV1(TagsSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminTags: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTagSchemaSchema))
    .output(Schema.toStandardSchemaV1(TagWithVersionSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagsType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .output(Schema.toStandardSchemaV1(TagsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagsTypeValue: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, value: Schema.String })))
    .output(Schema.toStandardSchemaV1(TagWithVersionSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminTagsTypeValue: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, value: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminTagsTypeValueRename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, value: Schema.String })))
    .output(Schema.toStandardSchemaV1(TagWithVersionSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagTypes: t.procedure
    .output(Schema.toStandardSchemaV1(TagTypesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminTagTypes: t.procedure
    .input(Schema.toStandardSchemaV1(TagTypeSchemaSchema))
    .output(Schema.toStandardSchemaV1(TagTypeSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminTagTypesValidate: t.procedure
    .input(Schema.toStandardSchemaV1(TagTypeSchemaSchema))
    .output(Schema.toStandardSchemaV1(ValidateTagTypeSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagTypesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(TagTypeSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminTagTypesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the tag type.',
              jsonSchemaExamples: ['A tag type for describing the color of a tag.'],
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The icon of the tag type.',
              jsonSchemaExamples: ['not-really-used'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)).annotate({
              description: 'The hexadecimal color code for the tag type.',
              jsonSchemaExamples: ['#FFFFFF'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminTagTypesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagTypesNameValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagValuesUsageSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminAddons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(AddonsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAddons: t.procedure
    .input(Schema.toStandardSchemaV1(AddonCreateUpdateSchemaSchema))
    .output(Schema.toStandardSchemaV1(AddonSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminAddonsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AddonSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminAddonsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          provider: Schema.String.annotate({
            description:
              'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
            jsonSchemaExamples: ['webhook'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the addon.',
              jsonSchemaExamples: [
                'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
              ],
            }),
          ),
          enabled: Schema.Boolean.annotate({
            description: 'Whether the addon should be enabled or not.',
          }),
          parameters: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
            jsonSchemaExamples: [{ url: 'http://localhost:4242/webhook' }],
          }),
          events: Schema.Array(Schema.String).annotate({
            description: 'The event types that will trigger this specific addon.',
            jsonSchemaExamples: [['feature-created', 'feature-updated']],
          }),
          projects: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
              jsonSchemaExamples: [['new-landing-project', 'signups-v2']],
            }),
          ),
          environments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
              jsonSchemaExamples: [['development', 'production']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddonSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminAddonsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminAddonsIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationEventsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminApiTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appName: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^IS:.+$/)).annotate({
              jsonSchemaExamples: ['IS:my-application-name'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiTokensSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminApiTokens: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApiTokenSchemaSchema))
    .output(Schema.toStandardSchemaV1(ApiTokenSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminApiTokensName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiTokensSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminApiTokensToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          expiresAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The new time when this token should expire.',
            jsonSchemaExamples: ['2023-09-04T11:26:24+02:00'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminApiTokensToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdminInactive: t.procedure
    .output(Schema.toStandardSchemaV1(InactiveUsersSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUserAdminInactiveDelete: t.procedure
    .input(Schema.toStandardSchemaV1(IdsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUserAdminInactiveDelete: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserAdminValidatePassword: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUserAdminIdChangePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          password: Schema.String.annotate({
            description: 'The new password to change or validate.',
            jsonSchemaExamples: ['k!5As3HquUrQ'],
          }),
          oldPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The old password the user is changing. This field is for the non-admin users changing their own password.',
              jsonSchemaExamples: ['Oldk!5As3HquUrQ'],
            }),
          ),
          confirmPassword: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The confirmation of the new password. This field is for the non-admin users changing their own password.',
              jsonSchemaExamples: ['k!5As3HquUrQ'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUserAdminResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(IdSchemaSchema))
    .output(Schema.toStandardSchemaV1(ResetPasswordSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdmin: t.procedure
    .output(Schema.toStandardSchemaV1(UsersSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUserAdmin: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserSchemaSchema))
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdminSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(UsersSearchSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdminAccess: t.procedure
    .output(Schema.toStandardSchemaV1(UsersGroupsBaseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdminAdminCount: t.procedure
    .output(Schema.toStandardSchemaV1(AdminCountSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdminId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(UserSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUserAdminId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The user's email address. Must be provided if username is not provided.",
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's name (not the user's username).",
              jsonSchemaExamples: ['Sam Seawright'],
            }),
          ),
          rootRole: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                jsonSchemaExamples: [1],
              }),
              Schema.Literals(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader']).annotate({
                jsonSchemaExamples: ['Admin'],
              }),
            ]).annotate({
              description:
                "The role to assign to the user. Can be either the role's ID or its unique name.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUserAdminId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUserAdminScimUsers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(FeedbackCreateSchemaSchema))
    .output(Schema.toStandardSchemaV1(FeedbackResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminFeedbackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          userId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the user that gave the feedback.',
              jsonSchemaExamples: [2],
            }),
          ),
          neverShow: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '`true` if the user has asked never to see this feedback questionnaire again.',
              jsonSchemaExamples: [false],
            }),
          ),
          given: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'When this feedback was given',
              jsonSchemaExamples: ['2023-07-06T08:29:21.282Z'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedbackResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdOverview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectOverviewSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdDora: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectDoraMetricsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_app'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['type'] })),
          sortOrder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectApplicationsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFlagCreators: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectFlagCreatorsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdSdksOutdated: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OutdatedSdksSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureEnvironmentSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          environment: Schema.String,
          features: Schema.Array(
            Schema.String.annotate({ description: 'The feature name we want to toggle' }),
          ).annotate({
            description: 'The features that we want to bulk toggle',
            jsonSchemaExamples: [['feature-a', 'feature-b']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          environment: Schema.String,
          features: Schema.Array(
            Schema.String.annotate({ description: 'The feature name we want to toggle' }),
          ).annotate({
            description: 'The features that we want to bulk toggle',
            jsonSchemaExamples: [['feature-a', 'feature-b']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureStrategySchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the strategy type',
            jsonSchemaExamples: ['flexibleRollout'],
          }),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A descriptive title for the strategy',
              jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
            }),
          ),
          disabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
              jsonSchemaExamples: [false],
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The order of the strategy in the list',
              jsonSchemaExamples: [9999],
            }),
          ),
          constraints: Schema.optionalKey(
            Schema.Array(ConstraintSchemaSchema).annotate({
              description:
                'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
              jsonSchemaExamples: [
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
          variants: Schema.optionalKey(
            Schema.Array(CreateStrategyVariantSchemaSchema).annotate({
              description: 'Strategy level variants',
            }),
          ),
          parameters: Schema.optionalKey(
            ParametersSchemaSchema.annotate({
              description: 'An object containing the parameters for the strategy',
              jsonSchemaExamples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
            }),
          ),
          segments: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'Ids of segments to use for this strategy',
              jsonSchemaExamples: [[1, 2]],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureStrategySchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectId: Schema.String,
            featureName: Schema.String,
            environment: Schema.String,
            strategyId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FeatureStrategySchemaSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectId: Schema.String,
            featureName: Schema.String,
            environment: Schema.String,
            strategyId: Schema.String,
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
                jsonSchemaDeprecated: true,
              }),
            ),
            sortOrder: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'The order of the strategy in the list in feature environment configuration',
              }),
            ),
            constraints: Schema.optionalKey(
              Schema.Array(ConstraintSchemaSchema).annotate({
                description:
                  'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
              }),
            ),
            title: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A descriptive title for the strategy',
                jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
              }),
            ),
            disabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
                jsonSchemaExamples: [false],
              }),
            ),
            variants: Schema.optionalKey(
              Schema.Array(StrategyVariantSchemaSchema).annotate({
                description: 'Strategy level variants',
              }),
            ),
            segments: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description: 'A list of segment ids attached to the strategy',
                jsonSchemaExamples: [[1, 2]],
              }),
            ),
            parameters: Schema.optionalKey(ParametersSchemaSchema),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FeatureStrategySchemaSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectId: Schema.String,
            featureName: Schema.String,
            environment: Schema.String,
            strategyId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectId: Schema.String,
            featureName: Schema.String,
            environment: Schema.String,
            strategyId: Schema.String,
            body: PatchesSchemaSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FeatureStrategySchemaSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrder:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            projectId: Schema.String,
            featureName: Schema.String,
            environment: Schema.String,
            body: SetStrategySortOrderSchemaSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAdminProjectsProjectIdFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          view: Schema.optionalKey(Schema.Literal('core')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectFeaturesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          name: Schema.String.annotate({
            description: 'Unique feature name',
            jsonSchemaExamples: ['disable-comments'],
          }),
          type: Schema.optionalKey(
            Schema.Literals([
              'experiment',
              'kill-switch',
              'release',
              'operational',
              'permission',
              'sunset',
            ]).annotate({
              description:
                "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
              jsonSchemaExamples: ['release'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Detailed description of the feature',
              jsonSchemaExamples: [
                'Controls disabling of the comments section in case of an incident',
              ],
            }),
          ),
          impressionData: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
              jsonSchemaExamples: [false],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchemaSchema).annotate({ description: 'Tags to add to the feature.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the new feature',
            jsonSchemaExamples: ['new-feature'],
          }),
          replaceGroupId: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Detailed description of the feature',
              jsonSchemaExamples: [
                'Controls disabling of the comments section in case of an incident',
              ],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'experiment',
              'kill-switch',
              'release',
              'operational',
              'permission',
              'sunset',
            ]).annotate({
              description:
                'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
              jsonSchemaExamples: ['kill-switch'],
            }),
          ),
          stale: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the feature is archived',
              jsonSchemaExamples: [true],
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
              jsonSchemaExamples: [true],
            }),
          ),
          impressionData: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the impression data collection is enabled for the feature',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          body: PatchesSchemaSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdStale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          features: Schema.Array(
            Schema.String.annotate({
              description: 'A feature name',
              jsonSchemaExamples: ['my-feature-5'],
            }),
          ).annotate({
            description: 'A list of features to mark as (not) stale',
            jsonSchemaExamples: [['my-feature-1', 'my-feature-2', 'my-feature-3']],
          }),
          stale: Schema.Boolean.annotate({
            description:
              'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          features: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ).annotate({
            description: 'The list of features that will be affected by the tag changes.',
          }),
          tags: UpdateTagsSchemaSchema.annotate({
            description: 'The tag changes to be applied to the features.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesChildDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          child: Schema.String,
          feature: Schema.String.annotate({
            description: 'The name of the feature we depend on.',
            jsonSchemaExamples: ['parent_feature'],
          }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
              jsonSchemaExamples: [false],
            }),
          ),
          variants: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
              jsonSchemaExamples: [['variantA', 'variantB']],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesChildDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, child: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, child: Schema.String, parent: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesChildParents: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, child: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ParentFeatureOptionsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesParentParentVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, parent: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ParentVariantOptionsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdDependencies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DependenciesExistSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          environment: Schema.String.annotate({
            description: 'The environment to add to the project',
            jsonSchemaExamples: ['development'],
          }),
          changeRequestsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether change requests should be enabled or for this environment on the project or not',
              jsonSchemaExamples: [true],
            }),
          ),
          defaultStrategy: Schema.optionalKey(
            CreateFeatureStrategySchemaSchema.annotate({
              description: 'A default strategy to create for this environment on the project.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdEnvironmentsEnvironment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, environment: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          environment: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the strategy type',
            jsonSchemaExamples: ['flexibleRollout'],
          }),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A descriptive title for the strategy',
              jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
            }),
          ),
          disabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
              jsonSchemaExamples: [false],
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The order of the strategy in the list',
              jsonSchemaExamples: [9999],
            }),
          ),
          constraints: Schema.optionalKey(
            Schema.Array(ConstraintSchemaSchema).annotate({
              description:
                'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
              jsonSchemaExamples: [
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
          variants: Schema.optionalKey(
            Schema.Array(CreateStrategyVariantSchemaSchema).annotate({
              description: 'Strategy level variants',
            }),
          ),
          parameters: Schema.optionalKey(
            ParametersSchemaSchema.annotate({
              description: 'An object containing the parameters for the strategy',
              jsonSchemaExamples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
            }),
          ),
          segments: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'Ids of segments to use for this strategy',
              jsonSchemaExamples: [[1, 2]],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFeatureStrategySchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdHealthReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(HealthReportSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureVariantsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
          body: VariantsSchemaSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureVariantsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          environment: Schema.String,
          body: PatchesSchemaSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureVariantsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          variants: Schema.optionalKey(
            Schema.Array(VariantSchemaSchema).annotate({
              description: 'The variants to write to the provided environments',
            }),
          ),
          environments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The enviromnents to write the provided variants to',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureVariantsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdApiTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiTokensSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdApiTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          type: Schema.String.check(
            Schema.isPattern(
              /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
            ),
          ).annotate({
            description:
              'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
            jsonSchemaExamples: ['frontend'],
          }),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default')),
          ).annotate({
            description:
              'The environment that the token should be valid for. Defaults to "default".',
            jsonSchemaExamples: ['development'],
          }),
          expiresAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time when the token should expire. The date should be in ISO 8601 format.',
              jsonSchemaExamples: ['2023-10-01T00:00:00Z'],
            }),
          ),
          tokenName: Schema.String.annotate({
            description: 'A unique name for this particular token',
            jsonSchemaExamples: ['some-user'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiTokenSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdApiTokensToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, token: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          features: Schema.Array(Schema.String).annotate({
            description: 'List of feature flag names',
            jsonSchemaExamples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdRevive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          features: Schema.Array(Schema.String).annotate({
            description: 'List of feature flag names',
            jsonSchemaExamples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdArchiveValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          features: Schema.Array(Schema.String).annotate({
            description: 'List of feature flag names',
            jsonSchemaExamples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ValidateArchiveFeaturesSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          features: Schema.Array(Schema.String).annotate({
            description: 'List of feature flag names',
            jsonSchemaExamples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdInsights: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectInsightsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectStatusSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeatureLifecycleSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          status: Schema.Literals(['kept', 'discarded']).annotate({
            description: 'The status of the feature after it has been marked as completed',
            jsonSchemaExamples: ['kept'],
          }),
          statusValue: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The metadata value passed in together with status',
              jsonSchemaExamples: ['variant1'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          url: Schema.String.annotate({
            description: 'The URL the feature is linked to',
            jsonSchemaExamples: ['https://github.com/search?q=cleanupReminder&type=code'],
          }),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The description of the link',
              jsonSchemaExamples: ['Github cleanup'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          linkId: Schema.String,
          url: Schema.String.annotate({
            description: 'The URL the feature is linked to',
            jsonSchemaExamples: ['https://github.com/search?q=cleanupReminder&type=code'],
          }),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The description of the link',
              jsonSchemaExamples: ['Github cleanup'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          featureName: Schema.String,
          linkId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['project'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextFieldsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the context field',
              jsonSchemaExamples: ["The user's subscription tier"],
            }),
          ),
          stickiness: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
              jsonSchemaExamples: [false],
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'How this context field should be sorted if no other sort order is selected',
              jsonSchemaExamples: [2],
            }),
          ),
          legalValues: Schema.optionalKey(
            Schema.Array(LegalValueSchemaSchema).annotate({
              description: 'A list of allowed values for this context field',
              jsonSchemaExamples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
            }),
          ),
          project: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project this context field belongs to (if it is project-specific)',
              jsonSchemaExamples: ['my-project'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the context field.',
            jsonSchemaExamples: ['subscriptionTier'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextFieldSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextFieldSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          contextField: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the context field',
              jsonSchemaExamples: ["The user's subscription tier"],
            }),
          ),
          stickiness: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
              jsonSchemaExamples: [false],
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'How this context field should be sorted if no other sort order is selected',
              jsonSchemaExamples: [2],
            }),
          ),
          legalValues: Schema.optionalKey(
            Schema.Array(LegalValueSchemaSchema).annotate({
              description: 'A list of allowed values for this context field',
              jsonSchemaExamples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
            }),
          ),
          project: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project this context field belongs to (if it is project-specific)',
              jsonSchemaExamples: ['my-project'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContextContextFieldStrategies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContextFieldStrategiesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContextContextFieldLegalValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          contextField: Schema.String,
          value: Schema.String.annotate({
            description: 'The valid value',
            jsonSchemaExamples: ['#c154c1'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Describes this specific legal value',
              jsonSchemaExamples: ['Deep fuchsia'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          contextField: Schema.String,
          legalValue: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContextValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the represented object.',
            jsonSchemaExamples: ['betaUser'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdAddons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AddonsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdAddons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          provider: Schema.String.annotate({
            description:
              'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
            jsonSchemaExamples: ['webhook'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the addon.',
              jsonSchemaExamples: [
                'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
              ],
            }),
          ),
          enabled: Schema.Boolean.annotate({
            description: 'Whether the addon should be enabled or not.',
          }),
          parameters: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
            jsonSchemaExamples: [{ url: 'http://localhost:4242/webhook' }],
          }),
          events: Schema.Array(Schema.String).annotate({
            description: 'The event types that will trigger this specific addon.',
            jsonSchemaExamples: [['feature-created', 'feature-updated']],
          }),
          projects: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
              jsonSchemaExamples: [['new-landing-project', 'signups-v2']],
            }),
          ),
          environments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
              jsonSchemaExamples: [['development', 'production']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddonSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdAddonsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          id: Schema.String,
          provider: Schema.String.annotate({
            description:
              'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
            jsonSchemaExamples: ['webhook'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the addon.',
              jsonSchemaExamples: [
                'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
              ],
            }),
          ),
          enabled: Schema.Boolean.annotate({
            description: 'Whether the addon should be enabled or not.',
          }),
          parameters: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
            jsonSchemaExamples: [{ url: 'http://localhost:4242/webhook' }],
          }),
          events: Schema.Array(Schema.String).annotate({
            description: 'The event types that will trigger this specific addon.',
            jsonSchemaExamples: [['feature-created', 'feature-updated']],
          }),
          projects: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
              jsonSchemaExamples: [['new-landing-project', 'signups-v2']],
            }),
          ),
          environments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
              jsonSchemaExamples: [['development', 'production']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddonSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminLifecycleCount: t.procedure
    .output(Schema.toStandardSchemaV1(FeatureLifecycleCountSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminPersonalDashboard: t.procedure
    .output(Schema.toStandardSchemaV1(PersonalDashboardSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminPersonalDashboardProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PersonalDashboardProjectDetailsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEnvironments: t.procedure
    .output(Schema.toStandardSchemaV1(EnvironmentsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEnvironmentsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(EnvironmentSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEnvironmentsProjectProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EnvironmentsProjectSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminEnvironmentsSortOrder: t.procedure
    .input(Schema.toStandardSchemaV1(SortOrderSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminEnvironmentsNameOn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminEnvironmentsNameOff: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSplashId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SplashResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConstraintsValidate: t.procedure
    .input(Schema.toStandardSchemaV1(ConstraintSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInviteLinkTokens: t.procedure
    .output(Schema.toStandardSchemaV1(PublicSignupTokensSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminInviteLinkTokens: t.procedure
    .input(Schema.toStandardSchemaV1(PublicSignupTokenCreateSchemaSchema))
    .output(Schema.toStandardSchemaV1(PublicSignupTokenSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInviteLinkTokensToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(Schema.toStandardSchemaV1(PublicSignupTokenSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminInviteLinkTokensToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          expiresAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: "The token's expiration date.",
              jsonSchemaExamples: ['2023-04-11T15:46:56Z'],
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the token is active or not.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicSignupTokenSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInstanceAdminStatisticsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminInstanceAdminStatistics: t.procedure
    .output(Schema.toStandardSchemaV1(InstanceAdminStatsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameFavorites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavorites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFavorites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFavorites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSegmentsValidate: t.procedure
    .input(Schema.toStandardSchemaV1(NameSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSegmentsStrategiesStrategyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ strategyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SegmentsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSegmentsStrategies: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFeatureStrategySegmentsSchemaSchema))
    .output(Schema.toStandardSchemaV1(UpdateFeatureStrategySegmentsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSegmentsIdStrategies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SegmentStrategiesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSegmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(AdminSegmentSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminSegmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.annotate({
            description: 'The name of the segment',
            jsonSchemaExamples: ['beta-users'],
          }),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description of what the segment is for',
              jsonSchemaExamples: ['Users willing to help us test and build new features.'],
            }),
          ),
          project: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The project the segment belongs to if any.',
              jsonSchemaExamples: ['red-vista'],
            }),
          ),
          constraints: Schema.Array(ConstraintSchemaSchema).annotate({
            description: 'The list of constraints that make up this segment',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminSegmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSegments: t.procedure
    .output(Schema.toStandardSchemaV1(SegmentsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSegments: t.procedure
    .input(Schema.toStandardSchemaV1(UpsertSegmentSchemaSchema))
    .output(Schema.toStandardSchemaV1(AdminSegmentSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMaintenance: t.procedure
    .output(Schema.toStandardSchemaV1(MaintenanceSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminMaintenance: t.procedure
    .input(Schema.toStandardSchemaV1(ToggleMaintenanceSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTelemetrySettings: t.procedure
    .output(Schema.toStandardSchemaV1(TelemetrySettingsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSearchFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['feature_a'] })),
          project: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:default'] }),
          ),
          state: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:active'] }),
          ),
          lifecycle: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:initial'] }),
          ),
          type: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:release'] }),
          ),
          createdBy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:1'] }),
          ),
          tag: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
              ),
            ).annotate({ jsonSchemaExamples: ['INCLUDE:simple:my_tag'] }),
          ),
          segment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
              ),
            ).annotate({ jsonSchemaExamples: ['INCLUDE:pro-users'] }),
          ),
          status: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['production:enabled'] })),
          ),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['type'] })),
          sortOrder: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          favoritesFirst: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          archived: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^IS:(true|false)$/)).annotate({
              jsonSchemaExamples: ['IS:true'],
            }),
          ),
          favorite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:true'] }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
            ).annotate({ jsonSchemaExamples: ['IS_ON_OR_AFTER:2023-01-28'] }),
          ),
          lastSeenAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
            ).annotate({ jsonSchemaExamples: ['IS_ON_OR_AFTER:2023-01-28'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchFeaturesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSearchEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['admin@example.com'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)).annotate({
              jsonSchemaExamples: ['IS:123'],
            }),
          ),
          groupId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)).annotate({
              jsonSchemaExamples: ['IS:123'],
            }),
          ),
          feature: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:myfeature'] }),
          ),
          project: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:default'] }),
          ),
          type: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:change-added'] }),
          ),
          createdBy: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:2'] }),
          ),
          from: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(IS):\d{4}-\d{2}-\d{2}$/)).annotate({
              jsonSchemaExamples: ['IS:2024-01-01'],
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(IS):\d{4}-\d{2}-\d{2}$/)).annotate({
              jsonSchemaExamples: ['IS:2024-01-31'],
            }),
          ),
          offset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
            jsonSchemaExamples: ['50'],
          }),
          limit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))).annotate({
            jsonSchemaExamples: ['50'],
          }),
          environment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
            ).annotate({ jsonSchemaExamples: ['IS:production'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSearchResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminFlagCreators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ali'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlagCreatorsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminRecordUiError: t.procedure
    .input(Schema.toStandardSchemaV1(RecordUiErrorSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientFeaturesFeatureName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientFeatureSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientFeatures: t.procedure
    .output(Schema.toStandardSchemaV1(ClientFeaturesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(ClientMetricsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientMetricsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BulkMetricsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClientRegister: t.procedure
    .input(Schema.toStandardSchemaV1(ClientApplicationSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFrontend: t.procedure
    .output(Schema.toStandardSchemaV1(FrontendApiFeaturesSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFrontend: t.procedure
    .input(Schema.toStandardSchemaV1(FrontendApiFeaturesPostSchemaSchema))
    .output(Schema.toStandardSchemaV1(FrontendApiFeaturesSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFrontendClientMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(ClientMetricsSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFrontendClientRegister: t.procedure
    .input(Schema.toStandardSchemaV1(FrontendApiClientSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
