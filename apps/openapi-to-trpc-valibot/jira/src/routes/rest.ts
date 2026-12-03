import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddGroupBeanSchema,
  AnnouncementBannerConfigurationSchema,
  AnnouncementBannerConfigurationUpdateSchema,
  ApplicationPropertySchema,
  ApplicationRoleSchema,
  ApplicationSchema,
  ArchiveIssueAsyncRequestSchema,
  ArchivedIssuesFilterRequestSchema,
  AssociateSecuritySchemeWithProjectDetailsSchema,
  AttachmentArchiveImplSchema,
  AttachmentArchiveMetadataReadableSchema,
  AttachmentMetadataSchema,
  AttachmentSchema,
  AttachmentSettingsSchema,
  AuditPageSchema,
  AuditRecordsSchema,
  AutoCompleteSuggestionsSchema,
  AvailableDashboardGadgetsResponseSchema,
  AvatarSchema,
  AvatarUrlsBeanSchema,
  AvatarsSchema,
  BulkAgentSessionsResponseSchema,
  BulkChangelogRequestBeanSchema,
  BulkChangelogResponseBeanSchema,
  BulkEditGetFieldsSchema,
  BulkEditShareableEntityRequestSchema,
  BulkEditShareableEntityResponseSchema,
  BulkFetchIssueRequestBeanSchema,
  BulkIssueIsWatchingSchema,
  BulkIssueResultsSchema,
  BulkOperationProgressSchema,
  BulkPermissionGrantsSchema,
  BulkPermissionsRequestBeanSchema,
  BulkPolicyOperationResponseSchema,
  BulkRedactionRequestSchema,
  BulkStartAgentSessionsBatchRequestSchema,
  BulkStartUniformAgentSessionsRequestSchema,
  BulkTransitionGetAvailableTransitionsSchema,
  BulkWorklogKeyRequestBeanSchema,
  BulkWorklogKeyResponseBeanSchema,
  ChangedWorklogsSchema,
  ColumnItemSchema,
  CommentSchema,
  ComponentIssuesCountSchema,
  ConfigurationSchema,
  ConnectCustomFieldValuesSchema,
  ConnectModulesSchema,
  ContainerForProjectFeaturesSchema,
  ContainerForRegisteredWebhooksSchema,
  ContainerForWebhookIDsSchema,
  ContainerOfWorkflowSchemeAssociationsSchema,
  ContextDefaultValueUpdateSchema,
  ContextualConfigurationSchema,
  ConvertedJQLQueriesSchema,
  CreateCrossProjectReleaseRequestSchema,
  CreateCustomFieldContextSchema,
  CreateCustomFieldRequestSchema,
  CreateExclusionRulesRequestSchema,
  CreateFieldAssociationSchemeRequestSchema,
  CreateFieldAssociationSchemeResponseSchema,
  CreateIssueSecuritySchemeDetailsSchema,
  CreateIssueSourceRequestSchema,
  CreateNotificationSchemeDetailsSchema,
  CreatePermissionRequestSchema,
  CreatePriorityDetailsSchema,
  CreatePrioritySchemeDetailsSchema,
  CreateProjectDetailsSchema,
  CreateResolutionDetailsSchema,
  CreateSchedulingRequestSchema,
  CreateUiModificationDetailsSchema,
  CreateUpdateRoleRequestBeanSchema,
  CreatedIssueSchema,
  CreatedIssuesSchema,
  CustomFieldContextDefaultValueSchema,
  CustomFieldCreatedContextOptionsListSchema,
  CustomFieldDefinitionJsonBeanSchema,
  CustomFieldOptionCreateSchema,
  CustomFieldOptionSchema,
  CustomFieldOptionUpdateSchema,
  CustomFieldReplacementSchema,
  CustomFieldUpdatedContextOptionsListSchema,
  CustomFieldValueUpdateSchema,
  DashboardGadgetPositionSchema,
  DashboardGadgetResponseSchema,
  DashboardGadgetSchema,
  DashboardSchema,
  DataClassificationLevelsBeanSchema,
  DefaultShareScopeSchema,
  DefaultWorkflowEditorResponseSchema,
  DefaultWorkflowSchema,
  DeleteFieldAssociationSchemeResponseSchema,
  EditTemplateRequestSchema,
  EntityPropertyDetailsSchema,
  EntityPropertySchema,
  ErrorCollectionSchema,
  ExportArchivedIssuesTaskProgressResponseSchema,
  FailedWebhooksSchema,
  FieldAssociationsRequestSchema,
  FieldConfigurationDetailsSchema,
  FieldConfigurationItemSchema,
  FieldConfigurationSchema,
  FieldConfigurationSchemeProjectAssociationSchema,
  FieldConfigurationSchemeSchema,
  FieldConfigurationToIssueTypeMappingSchema,
  FieldDetailsSchema,
  FieldSchemeToFieldsResponseSchema,
  FieldSchemeToProjectsRequestSchema,
  FieldSchemeToProjectsResponseSchema,
  FieldUpdateOperationSchema,
  FilterSchema,
  FilterSubscriptionsListSchema,
  ForgePanelProjectPinAsyncResponseSchema,
  ForgePanelProjectPinRequestSchema,
  ForgePanelProjectPinStatusRequestSchema,
  ForgePanelProjectPinStatusResponseSchema,
  FoundGroupsSchema,
  FoundUsersAndGroupsSchema,
  FoundUsersSchema,
  GetAtlassianTeamResponseSchema,
  GetFieldAssociationParametersResponseSchema,
  GetFieldAssociationSchemeByIdResponseSchema,
  GetPlanOnlyTeamResponseSchema,
  GetPlanResponseSchema,
  GroupNameSchema,
  GroupSchema,
  HistoryMetadataSchema,
  IssueArchivalSyncRequestSchema,
  IssueArchivalSyncResponseSchema,
  IssueBeanSchema,
  IssueBulkDeletePayloadSchema,
  IssueBulkEditPayloadSchema,
  IssueBulkMovePayloadSchema,
  IssueBulkTransitionPayloadSchema,
  IssueBulkWatchOrUnwatchPayloadSchema,
  IssueCreateMetadataSchema,
  IssueEntityPropertiesSchema,
  IssueEventSchema,
  IssueFieldOptionConfigurationSchema,
  IssueFieldOptionSchema,
  IssueFilterForBulkPropertySetSchema,
  IssueLimitReportResponseBeanSchema,
  IssueLinkSchema,
  IssueLinkTypeSchema,
  IssueLinkTypesSchema,
  IssueListSchema,
  IssueMatchesSchema,
  IssuePickerSuggestionsSchema,
  IssueTransitionSchema,
  IssueTypeCreateBeanSchema,
  IssueTypeDetailsSchema,
  IssueTypeSchemeDetailsSchema,
  IssueTypeSchemeIDSchema,
  IssueTypeSchemeProjectAssociationSchema,
  IssueTypeScreenSchemeDetailsSchema,
  IssueTypeScreenSchemeIdSchema,
  IssueTypeScreenSchemeMappingSchema,
  IssueTypeScreenSchemeProjectAssociationSchema,
  IssueTypeWithStatusSchema,
  IssueTypeWorkflowMappingSchema,
  IssueTypesWorkflowMappingSchema,
  IssueUpdateMetadataSchema,
  IssuesAndJQLQueriesSchema,
  IssuesUpdateBeanSchema,
  JExpEvaluateJiraExpressionResultBeanSchema,
  JQLCountRequestBeanSchema,
  JQLCountResultsBeanSchema,
  JQLPersonalDataMigrationRequestSchema,
  JQLReferenceDataSchema,
  JiraExpressionEvalContextBeanSchema,
  JiraExpressionEvaluateContextBeanSchema,
  JiraExpressionResultSchema,
  JiraExpressionsAnalysisSchema,
  JiraStatusSchema,
  JqlFunctionPrecomputationGetByIdResponseSchema,
  JqlFunctionPrecomputationUpdateBeanSchema,
  JqlFunctionPrecomputationUpdateResponseSchema,
  JqlQueriesToSanitizeSchema,
  LicenseMetricSchema,
  LicenseSchema,
  LinkIssueRequestJsonBeanSchema,
  LocaleSchema,
  MinimalFieldSchemeToFieldsResponseSchema,
  MultiIssueEntityPropertiesSchema,
  MultipleCustomFieldValuesUpdateSchema,
  NewUserDetailsSchema,
  NotificationRecipientsRestrictionsSchema,
  NotificationRecipientsSchema,
  NotificationSchemeEventDetailsSchema,
  NotificationSchemeIdSchema,
  NotificationSchemeSchema,
  OperationMessageSchema,
  PageBean2ComponentJsonBeanSchema,
  PageBean2FieldAssociationSchemeFieldSearchResultSchema,
  PageBean2FieldAssociationSchemeProjectSearchResultSchema,
  PageBean2GetFieldAssociationSchemeResponseSchema,
  PageBean2GetProjectsWithFieldSchemesResponseSchema,
  PageBean2JqlFunctionPrecomputationBeanSchema,
  PageBean2ProjectFieldBeanSchema,
  PageBeanBulkContextualConfigurationSchema,
  PageBeanChangelogSchema,
  PageBeanCommentSchema,
  PageBeanComponentWithIssueCountSchema,
  PageBeanContextDefaultValuesSchema,
  PageBeanContextForProjectAndIssueTypeSchema,
  PageBeanContextSchema,
  PageBeanContextualConfigurationSchema,
  PageBeanCustomFieldContextDefaultValueSchema,
  PageBeanCustomFieldContextOptionSchema,
  PageBeanCustomFieldContextProjectMappingSchema,
  PageBeanCustomFieldContextSchema,
  PageBeanDashboardSchema,
  PageBeanFieldConfigurationDetailsSchema,
  PageBeanFieldConfigurationIssueTypeItemSchema,
  PageBeanFieldConfigurationItemSchema,
  PageBeanFieldConfigurationSchemeProjectsSchema,
  PageBeanFieldConfigurationSchemeSchema,
  PageBeanFieldProjectAssociationSchema,
  PageBeanFieldSchema,
  PageBeanFilterDetailsSchema,
  PageBeanGroupDetailsSchema,
  PageBeanIssueFieldOptionSchema,
  PageBeanIssueSecurityLevelMemberSchema,
  PageBeanIssueSecuritySchemeToProjectMappingSchema,
  PageBeanIssueTypeSchemeMappingSchema,
  PageBeanIssueTypeSchemeProjectsSchema,
  PageBeanIssueTypeSchemeSchema,
  PageBeanIssueTypeScreenSchemeItemSchema,
  PageBeanIssueTypeScreenSchemeSchema,
  PageBeanIssueTypeScreenSchemesProjectsSchema,
  PageBeanIssueTypeToContextMappingSchema,
  PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema,
  PageBeanNotificationSchemeSchema,
  PageBeanPrioritySchema,
  PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema,
  PageBeanPriorityWithSequenceSchema,
  PageBeanProjectDetailsSchema,
  PageBeanProjectSchema,
  PageBeanResolutionJsonBeanSchema,
  PageBeanScreenSchema,
  PageBeanScreenSchemeSchema,
  PageBeanScreenWithTabSchema,
  PageBeanSecurityLevelMemberSchema,
  PageBeanSecurityLevelSchema,
  PageBeanSecuritySchemeWithProjectsSchema,
  PageBeanStringSchema,
  PageBeanUiModificationDetailsSchema,
  PageBeanUserDetailsSchema,
  PageBeanUserKeySchema,
  PageBeanUserSchema,
  PageBeanVersionSchema,
  PageBeanWebhookSchema,
  PageBeanWorkflowSchema,
  PageBeanWorkflowSchemeSchema,
  PageBeanWorkflowTransitionRulesSchema,
  PageOfChangelogsSchema,
  PageOfCommentsSchema,
  PageOfCreateMetaIssueTypeWithFieldSchema,
  PageOfCreateMetaIssueTypesSchema,
  PageOfDashboardsSchema,
  PageOfStatusesSchema,
  PageOfWorklogsSchema,
  PageWithCursorGetPlanResponseForPageSchema,
  PageWithCursorGetTeamResponseForPageSchema,
  ParameterRemovalDetailsSchema,
  ParsedJqlQueriesSchema,
  PermissionGrantSchema,
  PermissionGrantsSchema,
  PermissionHolderSchema,
  PermissionSchemeSchema,
  PermissionSchemesSchema,
  PermissionsKeysBeanSchema,
  PermissionsSchema,
  PermittedProjectsSchema,
  PolicySummaryResponseSchema,
  PriorityIdSchema,
  PriorityMappingSchema,
  PrioritySchema,
  PrioritySchemeIdSchema,
  ProjectAvatarsSchema,
  ProjectCategorySchema,
  ProjectComponentSchema,
  ProjectCustomTemplateCreateRequestDTOSchema,
  ProjectDataPoliciesSchema,
  ProjectEmailAddressSchema,
  ProjectIdentifiersSchema,
  ProjectIssueSecurityLevelsSchema,
  ProjectIssueTypeHierarchySchema,
  ProjectIssueTypeMappingSchema,
  ProjectRoleDetailsSchema,
  ProjectRoleSchema,
  ProjectSchema,
  ProjectTemplateModelSchema,
  ProjectTypeSchema,
  PropertyKeysSchema,
  RedactionJobStatusResponseSchema,
  RemoteIssueLinkIdentifiesSchema,
  RemoteIssueLinkSchema,
  RemoteObjectSchema,
  RemoveFieldAssociationsRequestItemSchema,
  ReorderIssuePrioritiesSchema,
  ReorderIssueResolutionsRequestSchema,
  ResolutionIdSchema,
  ResolutionSchema,
  SanitizedJqlQueriesSchema,
  SaveTemplateRequestSchema,
  SaveTemplateResponseSchema,
  ScopeSchema,
  ScreenDetailsSchema,
  ScreenSchema,
  ScreenSchemeDetailsSchema,
  ScreenSchemeIdSchema,
  ScreenableFieldSchema,
  ScreenableTabSchema,
  SearchAndReconcileRequestBeanSchema,
  SearchAndReconcileResultsSchema,
  SearchAutoCompleteFilterSchema,
  SearchRequestBeanSchema,
  SearchResultsSchema,
  SecurityLevelSchema,
  SecuritySchemeIdSchema,
  SecuritySchemeLevelBeanSchema,
  SecuritySchemeLevelMemberBeanSchema,
  SecuritySchemeSchema,
  SecuritySchemesSchema,
  ServerInformationSchema,
  ServiceRegistrySchema,
  SetDefaultLevelsRequestSchema,
  SetDefaultPriorityRequestSchema,
  SetDefaultResolutionRequestSchema,
  SharePermissionSchema,
  SimpleLinkSchema,
  SimpleListWrapperApplicationRoleSchema,
  SimpleListWrapperGroupNameSchema,
  StatePolicyDocumentSchema,
  StatePolicyRuleSchema,
  StatusCategorySchema,
  StatusCreateRequestSchema,
  StatusDetailsSchema,
  StatusMappingSchema,
  StatusProjectIssueTypeUsageDTOSchema,
  StatusProjectUsageDTOSchema,
  StatusUpdateRequestSchema,
  StatusWorkflowUsageDTOSchema,
  StreamingResponseBodySchema,
  StringListSchema,
  SubmittedBulkOperationSchema,
  SuggestedMappingsRequestBeanSchema,
  SystemAvatarsSchema,
  TaskProgressBeanObjectSchema,
  TaskProgressSchema,
  TimeTrackingConfigurationSchema,
  TimeTrackingProviderSchema,
  TransitionsSchema,
  UiModificationContextDetailsSchema,
  UiModificationIdentifiersSchema,
  UnrestrictedUserEmailSchema,
  UpdateFieldAssociationSchemeResponseSchema,
  UpdateFieldAssociationsRequestItemSchema,
  UpdateFieldConfigurationSchemeDetailsSchema,
  UpdateFieldSchemeParametersRequestSchema,
  UpdateFieldSchemeParametersResponseSchema,
  UpdatePrioritiesInSchemeRequestBeanSchema,
  UpdatePrioritySchemeResponseBeanSchema,
  UpdateProjectsInSchemeRequestBeanSchema,
  UpdateScreenTypesSchema,
  UpdatedProjectCategorySchema,
  UserDetailsSchema,
  UserListSchema,
  UserMigrationBeanSchema,
  UserSchema,
  VersionApproverSchema,
  VersionIssueCountsSchema,
  VersionIssuesStatusSchema,
  VersionRelatedWorkSchema,
  VersionSchema,
  VersionUnresolvedIssuesCountSchema,
  VisibilitySchema,
  VotesSchema,
  WatchersSchema,
  WebhookRegistrationDetailsSchema,
  WebhooksExpirationDateSchema,
  WorkflowCapabilitiesSchema,
  WorkflowCopyRequestSchema,
  WorkflowCreateRequestSchema,
  WorkflowCreateResponseSchema,
  WorkflowCreateValidateRequestSchema,
  WorkflowHistoryListResponseDTOSchema,
  WorkflowHistoryReadRequestSchema,
  WorkflowHistoryReadResponseDTOSchema,
  WorkflowPreviewRequestSchema,
  WorkflowPreviewResponseSchema,
  WorkflowProjectIssueTypeUsageDTOSchema,
  WorkflowProjectUsageDTOSchema,
  WorkflowReadRequestSchema,
  WorkflowReadResponseSchema,
  WorkflowRulesSearchDetailsSchema,
  WorkflowRulesSearchSchema,
  WorkflowSchemeProjectAssociationSchema,
  WorkflowSchemeProjectSwitchBeanSchema,
  WorkflowSchemeProjectUsageDTOSchema,
  WorkflowSchemeReadRequestSchema,
  WorkflowSchemeReadResponseSchema,
  WorkflowSchemeSchema,
  WorkflowSchemeUpdateRequestSchema,
  WorkflowSchemeUpdateRequiredMappingsRequestSchema,
  WorkflowSchemeUpdateRequiredMappingsResponseSchema,
  WorkflowSchemeUsageDTOSchema,
  WorkflowSearchResponseSchema,
  WorkflowTransitionRulesUpdateErrorsSchema,
  WorkflowTransitionRulesUpdateSchema,
  WorkflowUpdateRequestSchema,
  WorkflowUpdateResponseSchema,
  WorkflowUpdateValidateRequestBeanSchema,
  WorkflowValidationErrorListSchema,
  WorkflowsWithTransitionRulesDetailsSchema,
  WorklogSchema,
  WorkspaceDataPolicySchema,
} from '../components'

const t = initTRPC.create()

export const restRouter = t.router({
  postRestApi3AgentsBulkInvokeBatch: t.procedure
    .input(BulkStartAgentSessionsBatchRequestSchema)
    .output(BulkAgentSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AgentsBulkInvokeUniform: t.procedure
    .input(BulkStartUniformAgentSessionsRequestSchema)
    .output(BulkAgentSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AnnouncementBanner: t.procedure
    .output(AnnouncementBannerConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AnnouncementBanner: t.procedure
    .input(AnnouncementBannerConfigurationUpdateSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AppFieldContextConfigurationList: t.procedure
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        fieldContextId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        issueId: v.optional(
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
        ),
        projectKeyOrId: v.optional(v.string()),
        issueTypeId: v.optional(v.string()),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        fieldIdsOrKeys: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description(
            'List of IDs or keys of the custom fields. It can be a mix of IDs and keys in the same query.',
          ),
        ),
      }),
    )
    .output(PageBeanBulkContextualConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AppFieldValue: t.procedure
    .input(
      v.object({
        generateChangelog: v.optional(v.boolean(), true),
        generateAppEvents: v.optional(v.boolean(), true),
        updates: v.optional(v.array(MultipleCustomFieldValuesUpdateSchema)),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AppFieldFieldIdOrKeyContextConfiguration: t.procedure
    .input(
      v.object({
        fieldIdOrKey: v.string(),
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        fieldContextId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        issueId: v.optional(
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
        ),
        projectKeyOrId: v.optional(v.string()),
        issueTypeId: v.optional(v.string()),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(PageBeanContextualConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AppFieldFieldIdOrKeyContextConfiguration: t.procedure
    .input(
      v.object({
        fieldIdOrKey: v.string(),
        configurations: v.pipe(
          v.pipe(
            v.array(ContextualConfigurationSchema),
            v.minLength(1),
            v.maxLength(1000),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The list of custom field configuration details.'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AppFieldFieldIdOrKeyValue: t.procedure
    .input(
      v.object({
        fieldIdOrKey: v.string(),
        generateChangelog: v.optional(v.boolean(), true),
        generateAppEvents: v.optional(v.boolean(), true),
        updates: v.optional(
          v.pipe(
            v.array(CustomFieldValueUpdateSchema),
            v.description('The list of custom field update details.'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ApplicationProperties: t.procedure
    .input(
      v.partial(v.object({ key: v.string(), permissionLevel: v.string(), keyFilter: v.string() })),
    )
    .output(v.array(ApplicationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ApplicationPropertiesAdvancedSettings: t.procedure
    .output(v.array(ApplicationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ApplicationPropertiesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('The new value.'))),
      }),
    )
    .output(ApplicationPropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Applicationrole: t.procedure.output(v.array(ApplicationRoleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ApplicationroleKey: t.procedure
    .input(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['jira-software'] })) }))
    .output(ApplicationRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentContentId: t.procedure
    .input(v.object({ id: v.string(), redirect: v.optional(v.boolean(), true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentMeta: t.procedure.output(AttachmentSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3AttachmentThumbnailId: t.procedure
    .input(
      v.object({
        id: v.string(),
        redirect: v.optional(v.boolean(), true),
        fallbackToDefault: v.optional(v.boolean(), true),
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AttachmentMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3AttachmentId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3AttachmentIdExpandHuman: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AttachmentArchiveMetadataReadableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentIdExpandRaw: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AttachmentArchiveImplSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AuditingRecord: t.procedure
    .input(
      v.object({
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1000,
        ),
        filter: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(AuditRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AvatarTypeSystem: t.procedure
    .input(
      v.object({
        type: v.pipe(
          v.picklist(['issuetype', 'project', 'user', 'priority']),
          v.metadata({ examples: ['project'] }),
        ),
      }),
    )
    .output(SystemAvatarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesDelete: t.procedure
    .input(IssueBulkDeletePayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3BulkIssuesFields: t.procedure
    .input(
      v.object({
        issueIdsOrKeys: v.string(),
        searchText: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        startingAfter: v.optional(v.string()),
      }),
    )
    .output(BulkEditGetFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesFields: t.procedure
    .input(IssueBulkEditPayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesMove: t.procedure
    .input(IssueBulkMovePayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3BulkIssuesTransition: t.procedure
    .input(
      v.object({
        issueIdsOrKeys: v.string(),
        endingBefore: v.optional(v.string()),
        startingAfter: v.optional(v.string()),
      }),
    )
    .output(BulkTransitionGetAvailableTransitionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesTransition: t.procedure
    .input(IssueBulkTransitionPayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesUnwatch: t.procedure
    .input(IssueBulkWatchOrUnwatchPayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesWatch: t.procedure
    .input(IssueBulkWatchOrUnwatchPayloadSchema)
    .output(SubmittedBulkOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3BulkQueueTaskId: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(BulkOperationProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ChangelogBulkfetch: t.procedure
    .input(BulkChangelogRequestBeanSchema)
    .output(BulkChangelogResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ClassificationLevels: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.pipe(
            v.array(
              v.pipe(
                v.picklist(['PUBLISHED', 'ARCHIVED', 'DRAFT']),
                v.description('The status of the project classification.'),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          orderBy: v.picklist(['rank', '-rank', '+rank']),
        }),
      ),
    )
    .output(DataClassificationLevelsBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3CommentList: t.procedure
    .input(
      v.object({
        expand: v.optional(v.string()),
        ids: v.pipe(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The list of comment IDs. A maximum of 1000 IDs can be specified.'),
        ),
      }),
    )
    .output(PageBeanCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CommentCommentIdProperties: t.procedure
    .input(v.object({ commentId: v.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(v.object({ commentId: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(v.object({ commentId: v.string(), propertyKey: v.string(), body: v.any() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(v.object({ commentId: v.string(), propertyKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Component: t.procedure
    .input(
      v.object({
        projectIdsOrKeys: v.optional(v.array(v.string())),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        orderBy: v.optional(
          v.picklist(['description', '-description', '+description', 'name', '-name', '+name']),
        ),
        query: v.optional(v.string()),
      }),
    )
    .output(PageBean2ComponentJsonBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Component: t.procedure
    .input(ProjectComponentSchema)
    .output(ProjectComponentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ComponentId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ProjectComponentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ComponentId: t.procedure
    .input(
      v.object({
        id: v.string(),
        ari: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Compass component's ID. Can't be updated. Not required for creating a Project Component.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        assignee: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        assigneeType: v.optional(
          v.pipe(
            v.picklist(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']),
            v.description(
              'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description for the component. Optional when creating or updating a component.',
            ),
          ),
        ),
        isAssigneeTypeValid: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lead: v.optional(
          v.pipe(
            UserSchema,
            v.description("The user details for the component's lead user."),
            v.metadata({ readOnly: true }),
          ),
        ),
        leadAccountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        leadUserName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.metadata({ readOnly: true }))),
            v.description(
              "Compass component's metadata. Can't be updated. Not required for creating a Project Component.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
            ),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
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
            v.description('The ID of the project the component is assigned to.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        realAssignee: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        realAssigneeType: v.optional(
          v.pipe(
            v.picklist(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED']),
            v.description(
              'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the component.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ProjectComponentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ComponentId: t.procedure
    .input(v.object({ id: v.string(), moveIssuesTo: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ComponentIdRelatedIssueCounts: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ComponentIssuesCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemes: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.array(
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
          ),
        ),
        query: v.optional(v.string()),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(100),
          ),
          50,
        ),
      }),
    )
    .output(PageBean2GetFieldAssociationSchemeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ConfigFieldschemes: t.procedure
    .input(CreateFieldAssociationSchemeRequestSchema)
    .output(CreateFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesFields: t.procedure
    .input(v.record(v.string(), v.array(UpdateFieldAssociationsRequestItemSchema)))
    .output(FieldSchemeToFieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesFields: t.procedure
    .input(v.record(v.string(), RemoveFieldAssociationsRequestItemSchema))
    .output(MinimalFieldSchemeToFieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesFieldsParameters: t.procedure
    .input(v.record(v.string(), v.array(UpdateFieldSchemeParametersRequestSchema)))
    .output(UpdateFieldSchemeParametersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesFieldsParameters: t.procedure
    .input(v.record(v.string(), v.array(ParameterRemovalDetailsSchema)))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesProjects: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(100),
          ),
          50,
        ),
        projectId: v.array(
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
        ),
      }),
    )
    .output(PageBean2GetProjectsWithFieldSchemesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesProjects: t.procedure
    .input(v.record(v.string(), FieldSchemeToProjectsRequestSchema))
    .output(FieldSchemeToProjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(GetFieldAssociationSchemeByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description value to update')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name value to update'))),
      }),
    )
    .output(UpdateFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(DeleteFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ConfigFieldschemesIdClone: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the scheme to be created')),
        ),
        name: v.pipe(v.string(), v.description('The name of the scheme to be created')),
      }),
    )
    .output(CreateFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdFields: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(100),
          ),
          50,
        ),
        fieldId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(PageBean2FieldAssociationSchemeFieldSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdFieldsFieldIdParameters: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fieldId: v.string(),
      }),
    )
    .output(GetFieldAssociationParametersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdProjects: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(100),
          ),
          50,
        ),
        projectId: v.optional(
          v.array(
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
          ),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filters results to projects whose name, key or id contains the query, ignoring case.',
            ),
          ),
        ),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(PageBean2FieldAssociationSchemeProjectSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Configuration: t.procedure.output(ConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ConfigurationTimetracking: t.procedure.output(TimeTrackingProviderSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3ConfigurationTimetracking: t.procedure
    .input(TimeTrackingProviderSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigurationTimetrackingList: t.procedure
    .output(v.array(TimeTrackingProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigurationTimetrackingOptions: t.procedure
    .output(TimeTrackingConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigurationTimetrackingOptions: t.procedure
    .input(TimeTrackingConfigurationSchema)
    .output(TimeTrackingConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CustomFieldOptionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(CustomFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Dashboard: t.procedure
    .input(
      v.object({
        filter: v.optional(v.picklist(['my', 'favourite'])),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
      }),
    )
    .output(PageOfDashboardsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Dashboard: t.procedure
    .input(
      v.object({
        extendAdminPermissions: v.optional(v.boolean(), false),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the dashboard.')),
        ),
        editPermissions: v.pipe(
          v.array(SharePermissionSchema),
          v.description('The edit permissions for the dashboard.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the dashboard.')),
        sharePermissions: v.pipe(
          v.array(SharePermissionSchema),
          v.description('The share permissions for the dashboard.'),
        ),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardBulkEdit: t.procedure
    .input(BulkEditShareableEntityRequestSchema)
    .output(BulkEditShareableEntityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardGadgets: t.procedure
    .output(AvailableDashboardGadgetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardSearch: t.procedure
    .input(
      v.object({
        dashboardName: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        owner: v.optional(v.string()),
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        projectId: v.optional(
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
        ),
        orderBy: v.optional(
          v.picklist([
            'description',
            '-description',
            '+description',
            'favorite_count',
            '-favorite_count',
            '+favorite_count',
            'id',
            '-id',
            '+id',
            'is_favorite',
            '-is_favorite',
            '+is_favorite',
            'name',
            '-name',
            '+name',
            'owner',
            '-owner',
            '+owner',
          ]),
          'name',
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        status: v.optional(v.picklist(['active', 'archived', 'deleted']), 'active'),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdGadget: t.procedure
    .input(
      v.object({
        dashboardId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        moduleKey: v.optional(v.array(v.optional(v.string(), ''))),
        uri: v.optional(v.array(v.optional(v.string(), ''))),
        gadgetId: v.optional(
          v.array(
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
          ),
        ),
      }),
    )
    .output(DashboardGadgetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3DashboardDashboardIdGadget: t.procedure
    .input(
      v.object({
        dashboardId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        ignoreUriAndModuleKeyValidation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        moduleKey: v.optional(
          v.pipe(
            v.string(),
            v.description("The module key of the gadget type. Can't be provided with `uri`."),
            v.metadata({ writeOnly: true }),
          ),
        ),
        position: v.optional(
          v.pipe(
            DashboardGadgetPositionSchema,
            v.description(
              'The position of the gadget. When the gadget is placed into the position, other gadgets in the same column are moved down to accommodate it.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title of the gadget.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.string(),
            v.description("The URI of the gadget type. Can't be provided with `moduleKey`."),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(DashboardGadgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardDashboardIdGadgetGadgetId: t.procedure
    .input(
      v.object({
        dashboardId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        gadgetId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        position: v.optional(
          v.pipe(DashboardGadgetPositionSchema, v.description('The position of the gadget.')),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title of the gadget.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardDashboardIdGadgetGadgetId: t.procedure
    .input(
      v.object({
        dashboardId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        gadgetId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdItemsItemIdProperties: t.procedure
    .input(v.object({ dashboardId: v.string(), itemId: v.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(
      v.object({
        dashboardId: v.string(),
        itemId: v.string(),
        propertyKey: v.string(),
        body: v.any(),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardId: t.procedure
    .input(
      v.object({
        id: v.string(),
        extendAdminPermissions: v.optional(v.boolean(), false),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the dashboard.')),
        ),
        editPermissions: v.pipe(
          v.array(SharePermissionSchema),
          v.description('The edit permissions for the dashboard.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the dashboard.')),
        sharePermissions: v.pipe(
          v.array(SharePermissionSchema),
          v.description('The share permissions for the dashboard.'),
        ),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3DashboardIdCopy: t.procedure
    .input(
      v.object({
        id: v.string(),
        extendAdminPermissions: v.optional(v.boolean(), false),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the dashboard.')),
        ),
        editPermissions: v.pipe(
          v.array(SharePermissionSchema),
          v.description('The edit permissions for the dashboard.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the dashboard.')),
        sharePermissions: v.pipe(
          v.array(SharePermissionSchema),
          v.description('The share permissions for the dashboard.'),
        ),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DataPolicy: t.procedure.output(WorkspaceDataPolicySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3DataPolicyProject: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.pipe(
            v.string(),
            v.description(
              'A list of up to 50 project identifiers. This parameter accepts a comma-separated list.',
            ),
          ),
        }),
      ),
    )
    .output(ProjectDataPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Events: t.procedure.output(v.array(IssueEventSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3ExpressionAnalyse: t.procedure
    .input(
      v.object({
        check: v.optional(v.picklist(['syntax', 'type', 'complexity']), 'syntax'),
        contextVariables: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description(
                  'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
                ),
              ),
            ),
            v.description(
              'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
            ),
          ),
        ),
        expressions: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('The list of Jira expressions to analyse.'),
              v.metadata({ examples: ["issues.map(issue => issue.properties['property_key'])"] }),
            ),
          ),
          v.description('The list of Jira expressions to analyse.'),
          v.metadata({ examples: ["issues.map(issue => issue.properties['property_key'])"] }),
        ),
      }),
    )
    .output(JiraExpressionsAnalysisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ExpressionEval: t.procedure
    .input(
      v.object({
        expand: v.optional(v.string()),
        context: v.optional(
          v.pipe(
            JiraExpressionEvalContextBeanSchema,
            v.description('The context in which the Jira expression is evaluated.'),
          ),
        ),
        expression: v.pipe(
          v.string(),
          v.description('The Jira expression to evaluate.'),
          v.metadata({
            examples: [
              '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
            ],
          }),
        ),
      }),
    )
    .output(JiraExpressionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ExpressionEvaluate: t.procedure
    .input(
      v.object({
        expand: v.optional(v.string()),
        context: v.optional(
          v.pipe(
            JiraExpressionEvaluateContextBeanSchema,
            v.description('The context in which the Jira expression is evaluated.'),
          ),
        ),
        expression: v.pipe(
          v.string(),
          v.description('The Jira expression to evaluate.'),
          v.metadata({
            examples: [
              '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
            ],
          }),
        ),
      }),
    )
    .output(JExpEvaluateJiraExpressionResultBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Field: t.procedure.output(v.array(FieldDetailsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Field: t.procedure
    .input(CustomFieldDefinitionJsonBeanSchema)
    .output(FieldDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldAssociation: t.procedure
    .input(FieldAssociationsRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldAssociation: t.procedure
    .input(FieldAssociationsRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldSearch: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        type: v.optional(v.array(v.picklist(['custom', 'system']))),
        id: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        query: v.optional(v.string()),
        orderBy: v.optional(
          v.picklist([
            'contextsCount',
            '-contextsCount',
            '+contextsCount',
            'lastUsed',
            '-lastUsed',
            '+lastUsed',
            'name',
            '-name',
            '+name',
            'screensCount',
            '-screensCount',
            '+screensCount',
            'projectsCount',
            '-projectsCount',
            '+projectsCount',
          ]),
        ),
        expand: v.optional(v.string()),
        projectIds: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldSearchTrashed: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        id: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        query: v.optional(v.string()),
        expand: v.optional(
          v.picklist([
            'name',
            '-name',
            '+name',
            'trashDate',
            '-trashDate',
            '+trashDate',
            'plannedDeletionDate',
            '-plannedDeletionDate',
            '+plannedDeletionDate',
            'projectsCount',
            '-projectsCount',
            '+projectsCount',
          ]),
        ),
        orderBy: v.optional(v.string()),
      }),
    )
    .output(PageBeanFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldId: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the custom field. The maximum length is 40000 characters.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
            ),
          ),
        ),
        searcherKey: v.optional(
          v.pipe(
            v.picklist([
              'com.atlassian.jira.plugin.system.customfieldtypes:cascadingselectsearcher',
              'com.atlassian.jira.plugin.system.customfieldtypes:daterange',
              'com.atlassian.jira.plugin.system.customfieldtypes:datetimerange',
              'com.atlassian.jira.plugin.system.customfieldtypes:exactnumber',
              'com.atlassian.jira.plugin.system.customfieldtypes:exacttextsearcher',
              'com.atlassian.jira.plugin.system.customfieldtypes:grouppickersearcher',
              'com.atlassian.jira.plugin.system.customfieldtypes:labelsearcher',
              'com.atlassian.jira.plugin.system.customfieldtypes:multiselectsearcher',
              'com.atlassian.jira.plugin.system.customfieldtypes:numberrange',
              'com.atlassian.jira.plugin.system.customfieldtypes:projectsearcher',
              'com.atlassian.jira.plugin.system.customfieldtypes:textsearcher',
              'com.atlassian.jira.plugin.system.customfieldtypes:userpickergroupsearcher',
              'com.atlassian.jira.plugin.system.customfieldtypes:versionsearcher',
            ]),
            v.description(
              'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdAssociationProject: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageBeanFieldProjectAssociationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContext: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        isAnyIssueType: v.optional(v.boolean()),
        isGlobalContext: v.optional(v.boolean()),
        contextId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageBeanCustomFieldContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContext: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the context.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the context.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        issueTypeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the context.')),
        projectIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of project IDs associated with the context. If the list is empty, the context is global.',
            ),
          ),
        ),
      }),
    )
    .output(CreateCustomFieldContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextDefaultValue: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageBeanCustomFieldContextDefaultValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextDefaultValue: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        defaultValues: v.optional(v.array(CustomFieldContextDefaultValueSchema)),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextDefaultValues: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        issueTypeId: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageBeanContextDefaultValuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextDefaultValues: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contexts: v.pipe(
          v.array(ContextDefaultValueUpdateSchema),
          v.description('The contexts to update.'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextIssuetypemapping: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.optional(
          v.array(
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
          ),
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageBeanIssueTypeToContextMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextMapping: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        mappings: v.pipe(
          v.array(ProjectIssueTypeMappingSchema),
          v.description('The project and issue type mappings.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(PageBeanContextForProjectAndIssueTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextProjectmapping: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageBeanCustomFieldContextProjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextId: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the custom field context. The maximum length is 255 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextId: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdIssuetype: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        isAnyIssueType: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to replace applicability with all issue types. Mutually exclusive with specific issueTypeIds. Defaults to false.',
            ),
          ),
        ),
        issueTypeIds: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The issue type IDs to add. Optional when isAnyIssueType is true.'),
                ),
              ),
            ),
            v.description('The issue type IDs to add. Optional when isAnyIssueType is true.'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdIssuetypeRemove: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueTypeIds: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
          v.description('The list of issue type IDs.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        optionId: v.optional(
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
        ),
        query: v.optional(v.string()),
        onlyOptions: v.optional(v.boolean(), false),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(PageBeanCustomFieldContextOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        options: v.optional(
          v.pipe(
            v.array(CustomFieldOptionUpdateSchema),
            v.description('Details of the options to update.'),
          ),
        ),
      }),
    )
    .output(CustomFieldUpdatedContextOptionsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        options: v.optional(
          v.pipe(
            v.array(CustomFieldOptionCreateSchema),
            v.description('Details of options to create.'),
          ),
        ),
      }),
    )
    .output(CustomFieldCreatedContextOptionsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdOptionMove: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        customFieldOptionIds: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
          v.description(
            'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        position: v.optional(
          v.pipe(
            v.picklist(['First', 'Last']),
            v.description(
              "The position the custom field options should be moved to. Required if `after` isn't provided.",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionId: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        optionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdIssue: t.procedure
    .input(
      v.object({
        replaceWith: v.optional(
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
        ),
        jql: v.optional(v.string()),
        fieldId: v.string(),
        optionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdProject: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        projectIds: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
          v.description('The IDs of projects.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdProjectRemove: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        projectIds: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
          v.description('The IDs of projects.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContexts: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
      }),
    )
    .output(PageBeanContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdScreens: t.procedure
    .input(
      v.object({
        fieldId: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanScreenWithTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOption: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        fieldKey: v.string(),
      }),
    )
    .output(PageBeanIssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldKeyOption: t.procedure
    .input(
      v.object({
        fieldKey: v.string(),
        config: v.optional(IssueFieldOptionConfigurationSchema),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
            ),
          ),
        ),
        value: v.pipe(v.string(), v.description("The option's name, which is displayed in Jira.")),
      }),
    )
    .output(IssueFieldOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionSuggestionsEdit: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        projectId: v.optional(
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
        ),
        fieldKey: v.string(),
      }),
    )
    .output(PageBeanIssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionSuggestionsSearch: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        projectId: v.optional(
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
        ),
        fieldKey: v.string(),
      }),
    )
    .output(PageBeanIssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(IssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        config: v.optional(IssueFieldOptionConfigurationSchema),
        id: v.pipe(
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
          v.description(
            "The unique identifier for the option. This is only unique within the select field's set of options.",
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
            ),
          ),
        ),
        value: v.pipe(v.string(), v.description("The option's name, which is displayed in Jira.")),
      }),
    )
    .output(IssueFieldOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldKeyOptionOptionIdIssue: t.procedure
    .input(
      v.object({
        replaceWith: v.optional(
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
        ),
        jql: v.optional(v.string()),
        overrideScreenSecurity: v.optional(v.boolean(), false),
        overrideEditableFlag: v.optional(v.boolean(), false),
        fieldKey: v.string(),
        optionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3FieldIdRestore: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldIdTrash: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Fieldconfiguration: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        isDefault: v.optional(v.boolean(), false),
        query: v.optional(v.string(), ''),
      }),
    )
    .output(PageBeanFieldConfigurationDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Fieldconfiguration: t.procedure
    .input(FieldConfigurationDetailsSchema)
    .output(FieldConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The description of the field configuration.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The name of the field configuration. Must be unique.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldconfigurationId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationIdFields: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageBeanFieldConfigurationItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationIdFields: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fieldConfigurationItems: v.pipe(
          v.array(FieldConfigurationItemSchema),
          v.description('Details of fields in a field configuration.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Fieldconfigurationscheme: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanFieldConfigurationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Fieldconfigurationscheme: t.procedure
    .input(UpdateFieldConfigurationSchemeDetailsSchema)
    .output(FieldConfigurationSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationschemeMapping: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        fieldConfigurationSchemeId: v.optional(
          v.pipe(
            v.array(
              v.pipe(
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
                v.metadata({ examples: [10020] }),
              ),
            ),
            v.minLength(1),
            v.maxLength(50),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanFieldConfigurationIssueTypeItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationschemeProject: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        projectId: v.pipe(
          v.array(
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
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(PageBeanFieldConfigurationSchemeProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeProject: t.procedure
    .input(FieldConfigurationSchemeProjectAssociationSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The description of the field configuration scheme.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The name of the field configuration scheme. The name must be unique.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldconfigurationschemeId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeIdMapping: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        mappings: v.pipe(
          v.pipe(
            v.array(FieldConfigurationToIssueTypeMappingSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Field configuration to issue type mappings.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldconfigurationschemeIdMappingDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueTypeIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Filter: t.procedure
    .input(
      v.object({
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(v.boolean(), false),
        approximateLastUsed: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the filter.'))),
        editPermissions: v.optional(
          v.pipe(
            v.array(SharePermissionSchema),
            v.description('The groups and projects that can edit the filter.'),
          ),
        ),
        favourite: v.optional(
          v.pipe(v.boolean(), v.description('Whether the filter is selected as a favorite.')),
        ),
        favouritedCount: v.optional(
          v.pipe(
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
            v.description(
              'The count of how many users have selected this filter as a favorite, including the filter owner.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier for the filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        jql: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the filter. Must be unique.')),
        owner: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        searchUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        sharePermissions: v.optional(
          v.pipe(
            v.array(SharePermissionSchema),
            v.description('The groups and projects that the filter is shared with.'),
          ),
        ),
        sharedUsers: v.optional(
          v.pipe(
            UserListSchema,
            v.description(
              'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        subscriptions: v.optional(
          v.pipe(
            FilterSubscriptionsListSchema,
            v.description('A paginated list of the users that are subscribed to the filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        viewUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterDefaultShareScope: t.procedure.output(DefaultShareScopeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3FilterDefaultShareScope: t.procedure
    .input(DefaultShareScopeSchema)
    .output(DefaultShareScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterFavourite: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(v.array(FilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterMy: t.procedure
    .input(
      v.object({
        expand: v.optional(v.string()),
        includeFavourites: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(FilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterSearch: t.procedure
    .input(
      v.object({
        filterName: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
        owner: v.optional(v.string()),
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        projectId: v.optional(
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
        ),
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(
          v.picklist([
            'description',
            '-description',
            '+description',
            'favourite_count',
            '-favourite_count',
            '+favourite_count',
            'id',
            '-id',
            '+id',
            'is_favourite',
            '-is_favourite',
            '+is_favourite',
            'name',
            '-name',
            '+name',
            'owner',
            '-owner',
            '+owner',
            'is_shared',
            '-is_shared',
            '+is_shared',
          ]),
          'name',
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(v.boolean(), false),
        isSubstringMatch: v.optional(v.boolean(), false),
      }),
    )
    .output(PageBeanFilterDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(v.boolean(), false),
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(v.boolean(), false),
        approximateLastUsed: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the filter.'))),
        editPermissions: v.optional(
          v.pipe(
            v.array(SharePermissionSchema),
            v.description('The groups and projects that can edit the filter.'),
          ),
        ),
        favourite: v.optional(
          v.pipe(v.boolean(), v.description('Whether the filter is selected as a favorite.')),
        ),
        favouritedCount: v.optional(
          v.pipe(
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
            v.description(
              'The count of how many users have selected this filter as a favorite, including the filter owner.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        jql: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the filter. Must be unique.')),
        owner: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        searchUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        sharePermissions: v.optional(
          v.pipe(
            v.array(SharePermissionSchema),
            v.description('The groups and projects that the filter is shared with.'),
          ),
        ),
        sharedUsers: v.optional(
          v.pipe(
            UserListSchema,
            v.description(
              'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        subscriptions: v.optional(
          v.pipe(
            FilterSubscriptionsListSchema,
            v.description('A paginated list of the users that are subscribed to the filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        viewUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdColumns: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(ColumnItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdColumns: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columns: v.optional(v.array(v.string())),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdColumns: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdFavourite: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdFavourite: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdOwner: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        accountId: v.pipe(v.string(), v.description('The account ID of the new owner.')),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdPermission: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(SharePermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FilterIdPermission: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        accountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
            ),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
            ),
          ),
        ),
        groupname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the project to share the filter with. Set `type` to `project`.',
            ),
          ),
        ),
        projectRoleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
            ),
          ),
        ),
        rights: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The rights for the share permission.'),
          ),
        ),
        type: v.pipe(
          v.picklist(['user', 'project', 'group', 'projectRole', 'global', 'authenticated']),
          v.description(
            'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
          ),
        ),
      }),
    )
    .output(v.array(SharePermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdPermissionPermissionId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SharePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdPermissionPermissionId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ForgePanelActionBulkAsync: t.procedure
    .input(ForgePanelProjectPinRequestSchema)
    .output(ForgePanelProjectPinAsyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ForgePanelActionBulkStatus: t.procedure
    .input(ForgePanelProjectPinStatusRequestSchema)
    .output(ForgePanelProjectPinStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Group: t.procedure
    .input(v.partial(v.object({ groupname: v.string(), groupId: v.string(), expand: v.string() })))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Group: t.procedure
    .input(AddGroupBeanSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Group: t.procedure
    .input(
      v.partial(
        v.object({
          groupname: v.string(),
          groupId: v.string(),
          swapGroup: v.string(),
          swapGroupId: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupBulk: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        groupId: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.optional(v.string(), ''),
                  v.metadata({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.metadata({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }),
          ),
        ),
        groupName: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        accessType: v.optional(v.string()),
        applicationKey: v.optional(v.string()),
      }),
    )
    .output(PageBeanGroupDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupMember: t.procedure
    .input(
      v.object({
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        includeInactiveUsers: v.optional(v.boolean(), false),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageBeanUserDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3GroupUser: t.procedure
    .input(
      v.partial(
        v.object({
          groupname: v.string(),
          groupId: v.string(),
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
            ),
          ),
        }),
      ),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3GroupUser: t.procedure
    .input(
      v.object({
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupsPicker: t.procedure
    .input(
      v.object({
        accountId: v.optional(v.string()),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        exclude: v.optional(v.array(v.string())),
        excludeId: v.optional(v.array(v.string())),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        caseInsensitive: v.optional(v.boolean(), false),
        userName: v.optional(v.string()),
      }),
    )
    .output(FoundGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Groupuserpicker: t.procedure
    .input(
      v.object({
        query: v.string(),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        showAvatar: v.optional(v.boolean(), false),
        fieldId: v.optional(v.string()),
        projectId: v.optional(v.array(v.string())),
        issueTypeId: v.optional(v.array(v.string())),
        avatarSize: v.optional(
          v.picklist([
            'xsmall',
            'xsmall@2x',
            'xsmall@3x',
            'small',
            'small@2x',
            'small@3x',
            'medium',
            'medium@2x',
            'medium@3x',
            'large',
            'large@2x',
            'large@3x',
            'xlarge',
            'xlarge@2x',
            'xlarge@3x',
            'xxlarge',
            'xxlarge@2x',
            'xxlarge@3x',
            'xxxlarge',
            'xxxlarge@2x',
            'xxxlarge@3x',
          ]),
          'xsmall',
        ),
        caseInsensitive: v.optional(v.boolean(), false),
        excludeConnectAddons: v.optional(v.boolean(), false),
        includeAiAgents: v.optional(v.boolean(), false),
      }),
    )
    .output(FoundUsersAndGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3InstanceLicense: t.procedure.output(LicenseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3InvalidJqlsAccessLog: t.procedure
    .input(
      v.partial(
        v.object({
          userAccountId: v.string(),
          nextPageToken: v.string(),
          maxResults: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(AuditPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issue: t.procedure
    .input(
      v.object({
        updateHistory: v.optional(v.boolean(), false),
        preferFieldAssociatedErrors: v.optional(v.boolean(), false),
        fields: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
            ),
          ),
        ),
        historyMetadata: v.optional(
          v.pipe(HistoryMetadataSchema, v.description('Additional issue history details.')),
        ),
        properties: v.optional(
          v.pipe(
            v.array(EntityPropertySchema),
            v.description('Details of issue properties to be add or update.'),
          ),
        ),
        transition: v.optional(
          v.pipe(
            IssueTransitionSchema,
            v.description(
              'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(
            v.record(v.string(), v.array(FieldUpdateOperationSchema)),
            v.description(
              'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
            ),
          ),
        ),
      }),
    )
    .output(CreatedIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueArchive: t.procedure
    .input(IssueArchivalSyncRequestSchema)
    .output(IssueArchivalSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueArchive: t.procedure
    .input(ArchiveIssueAsyncRequestSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueBulk: t.procedure
    .input(IssuesUpdateBeanSchema)
    .output(CreatedIssuesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueBulkfetch: t.procedure
    .input(BulkFetchIssueRequestBeanSchema)
    .output(BulkIssueResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemeta: t.procedure
    .input(
      v.partial(
        v.object({
          projectIds: v.array(v.string()),
          projectKeys: v.array(v.string()),
          issuetypeIds: v.array(v.string()),
          issuetypeNames: v.array(v.string()),
          expand: v.string(),
        }),
      ),
    )
    .output(IssueCreateMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypes: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(200),
          ),
          50,
        ),
      }),
    )
    .output(PageOfCreateMetaIssueTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypesIssueTypeId: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        issueTypeId: v.string(),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(200),
          ),
          50,
        ),
      }),
    )
    .output(PageOfCreateMetaIssueTypeWithFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLimitAdfReport: t.procedure
    .input(
      v.object({
        isReturningKeys: v.optional(v.boolean(), false),
        fieldType: v.optional(v.array(v.string())),
      }),
    )
    .output(IssueLimitReportResponseBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLimitReport: t.procedure
    .input(v.object({ isReturningKeys: v.optional(v.boolean(), false) }))
    .output(IssueLimitReportResponseBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuePicker: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['query'] })),
          currentJQL: v.string(),
          currentIssueKey: v.string(),
          currentProjectId: v.string(),
          showSubTasks: v.boolean(),
          showSubTaskParent: v.boolean(),
        }),
      ),
    )
    .output(IssuePickerSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueProperties: t.procedure.input(IssueEntityPropertiesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3IssuePropertiesMulti: t.procedure
    .input(MultiIssueEntityPropertiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuePropertiesPropertyKey: t.procedure
    .input(
      v.object({
        propertyKey: v.string(),
        expression: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(IssueFilterForBulkPropertySetSchema, v.description('The bulk operation filter.')),
        ),
        value: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuePropertiesPropertyKey: t.procedure
    .input(
      v.object({
        propertyKey: v.string(),
        currentValue: v.optional(
          v.pipe(
            v.any(),
            v.description('The value of properties to perform the bulk operation on.'),
          ),
        ),
        entityIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('List of issues to perform the bulk delete operation on.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueUnarchive: t.procedure
    .input(IssueArchivalSyncRequestSchema)
    .output(IssueArchivalSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueWatching: t.procedure
    .input(IssueListSchema)
    .output(BulkIssueIsWatchingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        fields: v.optional(v.array(v.optional(v.string(), '*all'))),
        fieldsByKeys: v.optional(v.boolean(), false),
        expand: v.optional(v.string()),
        properties: v.optional(v.array(v.optional(v.string(), 'null'))),
        updateHistory: v.optional(v.boolean(), false),
        failFast: v.optional(v.boolean(), false),
      }),
    )
    .output(IssueBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        notifyUsers: v.optional(v.boolean(), true),
        overrideScreenSecurity: v.optional(v.boolean(), false),
        overrideEditableFlag: v.optional(v.boolean(), false),
        returnIssue: v.optional(v.boolean(), false),
        expand: v.optional(v.string(), ''),
        fields: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
            ),
          ),
        ),
        historyMetadata: v.optional(
          v.pipe(HistoryMetadataSchema, v.description('Additional issue history details.')),
        ),
        properties: v.optional(
          v.pipe(
            v.array(EntityPropertySchema),
            v.description('Details of issue properties to be add or update.'),
          ),
        ),
        transition: v.optional(
          v.pipe(
            IssueTransitionSchema,
            v.description(
              'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(
            v.record(v.string(), v.array(FieldUpdateOperationSchema)),
            v.description(
              'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        deleteSubtasks: v.optional(v.picklist(['true', 'false']), 'false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyAssignee: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
            ),
          ),
        ),
        accountType: v.optional(
          v.pipe(
            v.picklist(['atlassian', 'app', 'customer', 'unknown']),
            v.description(
              'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user is active.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        appType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The app type of the user account when accountType is 'app'. Can take the following values:\n\n *  `service` Service Account\n *  `agent` Rovo Agent Account\n *  `unknown` Unknown app type",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        applicationRoles: v.optional(
          v.pipe(
            SimpleListWrapperApplicationRoleSchema,
            v.description('The application roles the user is assigned to.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        avatarUrls: v.optional(
          v.pipe(
            AvatarUrlsBeanSchema,
            v.description('The avatars of the user.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        emailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description('Expand options that include additional user details in the response.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        groups: v.optional(
          v.pipe(
            SimpleListWrapperGroupNameSchema,
            v.description('The groups that the user belongs to.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        guest: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user is a guest.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
            ),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the user.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The time zone specified in the user's profile. If the user's time zone is not visible to the current user (due to user's profile setting), or if a time zone has not been set, the instance's default time zone will be returned.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyAttachments: t.procedure
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(v.array(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyChangelog: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(PageBeanChangelogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyChangelogList: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        changelogIds: v.pipe(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The list of changelog IDs.'),
        ),
      }),
    )
    .output(PageOfChangelogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyComment: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        orderBy: v.optional(v.picklist(['created', '-created', '+created'])),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageOfCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyComment: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        expand: v.optional(v.string()),
        author: v.optional(
          v.pipe(
            UserDetailsSchema,
            v.description('The ID of the user who created the comment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time at which the comment was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the comment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        jsdAuthorCanSeeRequest: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        jsdPublic: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(EntityPropertySchema),
            v.description('A list of comment properties. Optional on create and update.'),
          ),
        ),
        renderedBody: v.optional(
          v.pipe(
            v.string(),
            v.description('The rendered version of the comment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL of the comment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateAuthor: v.optional(
          v.pipe(
            UserDetailsSchema,
            v.description('The ID of the user who updated the comment last.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time at which the comment was updated last.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            VisibilitySchema,
            v.description(
              'The group or role to which this comment is visible. Optional on create and update.',
            ),
          ),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), id: v.string(), expand: v.optional(v.string()) }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        id: v.string(),
        notifyUsers: v.optional(v.boolean(), true),
        overrideEditableFlag: v.optional(v.boolean(), false),
        expand: v.optional(v.string()),
        author: v.optional(
          v.pipe(
            UserDetailsSchema,
            v.description('The ID of the user who created the comment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time at which the comment was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        jsdAuthorCanSeeRequest: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        jsdPublic: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(EntityPropertySchema),
            v.description('A list of comment properties. Optional on create and update.'),
          ),
        ),
        renderedBody: v.optional(
          v.pipe(
            v.string(),
            v.description('The rendered version of the comment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL of the comment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateAuthor: v.optional(
          v.pipe(
            UserDetailsSchema,
            v.description('The ID of the user who updated the comment last.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time at which the comment was updated last.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            VisibilitySchema,
            v.description(
              'The group or role to which this comment is visible. Optional on create and update.',
            ),
          ),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyEditmeta: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        overrideScreenSecurity: v.optional(v.boolean(), false),
        overrideEditableFlag: v.optional(v.boolean(), false),
      }),
    )
    .output(IssueUpdateMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyNotify: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        htmlBody: v.optional(
          v.pipe(
            v.string(),
            v.description('The HTML body of the email notification for the issue.'),
          ),
        ),
        restrict: v.optional(
          v.pipe(
            NotificationRecipientsRestrictionsSchema,
            v.description('Restricts the notifications to users with the specified permissions.'),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
            ),
          ),
        ),
        textBody: v.optional(
          v.pipe(
            v.string(),
            v.description('The plain text body of the email notification for the issue.'),
          ),
        ),
        to: v.optional(
          v.pipe(
            NotificationRecipientsSchema,
            v.description('The recipients of the email notification for the issue.'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyProperties: t.procedure
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), propertyKey: v.string(), body: v.any() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), propertyKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        globalId: v.optional(v.string()),
      }),
    )
    .output(v.union([v.array(RemoteIssueLinkSchema), RemoteIssueLinkSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        application: v.optional(
          v.pipe(
            ApplicationSchema,
            v.description(
              'Details of the remote application the linked item is in. For example, trello.',
            ),
          ),
        ),
        globalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
            ),
          ),
        ),
        object: v.pipe(RemoteObjectSchema, v.description('Details of the item linked to.')),
        relationship: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
            ),
          ),
        ),
      }),
    )
    .output(RemoteIssueLinkIdentifiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        globalId: v.pipe(
          v.string(),
          v.metadata({ examples: ['system=http://www.mycompany.com/support&id=1'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), linkId: v.string() }))
    .output(RemoteIssueLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        linkId: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        application: v.optional(
          v.pipe(
            ApplicationSchema,
            v.description(
              'Details of the remote application the linked item is in. For example, trello.',
            ),
          ),
        ),
        globalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
            ),
          ),
        ),
        object: v.pipe(RemoteObjectSchema, v.description('Details of the item linked to.')),
        relationship: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        linkId: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyTransitions: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        expand: v.optional(v.string()),
        transitionId: v.optional(v.string()),
        skipRemoteOnlyCondition: v.optional(v.boolean(), false),
        includeUnavailableTransitions: v.optional(v.boolean(), false),
        sortByOpsBarAndStatus: v.optional(v.boolean(), false),
      }),
    )
    .output(TransitionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyTransitions: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        preferFieldAssociatedErrors: v.optional(v.boolean(), false),
        fields: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
            ),
          ),
        ),
        historyMetadata: v.optional(
          v.pipe(HistoryMetadataSchema, v.description('Additional issue history details.')),
        ),
        properties: v.optional(
          v.pipe(
            v.array(EntityPropertySchema),
            v.description('Details of issue properties to be add or update.'),
          ),
        ),
        transition: v.optional(
          v.pipe(
            IssueTransitionSchema,
            v.description(
              'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(
            v.record(v.string(), v.array(FieldUpdateOperationSchema)),
            v.description(
              'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(VotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(v.object({ issueIdOrKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(WatchersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), body: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        username: v.optional(v.string()),
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5000,
        ),
        startedAfter: v.optional(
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
        ),
        startedBefore: v.optional(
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
        ),
        expand: v.optional(v.string(), ''),
      }),
    )
    .output(PageOfWorklogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        notifyUsers: v.optional(v.boolean(), true),
        adjustEstimate: v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
        newEstimate: v.optional(v.string()),
        reduceBy: v.optional(v.string()),
        expand: v.optional(v.string(), ''),
        overrideEditableFlag: v.optional(v.boolean(), false),
        author: v.optional(
          v.pipe(
            UserDetailsSchema,
            v.description('Details of the user who created the worklog.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The datetime on which the worklog was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the worklog record.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        issueId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the issue this worklog is for.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(EntityPropertySchema),
            v.description(
              'Details of properties for the worklog. Optional when creating or updating a worklog.',
            ),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the worklog item.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        started: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
            ),
          ),
        ),
        timeSpent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
            ),
          ),
        ),
        timeSpentSeconds: v.optional(
          v.pipe(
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
            v.description(
              "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
            ),
          ),
        ),
        updateAuthor: v.optional(
          v.pipe(
            UserDetailsSchema,
            v.description('Details of the user who last updated the worklog.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The datetime on which the worklog was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            VisibilitySchema,
            v.description(
              'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
            ),
          ),
        ),
      }),
    )
    .output(WorklogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        adjustEstimate: v.optional(v.picklist(['leave', 'auto']), 'auto'),
        overrideEditableFlag: v.optional(v.boolean(), false),
        ids: v.pipe(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('A list of worklog IDs.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWorklogMove: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        adjustEstimate: v.optional(v.picklist(['leave', 'auto']), 'auto'),
        overrideEditableFlag: v.optional(v.boolean(), false),
        ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('A list of worklog IDs.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      v.object({ issueIdOrKey: v.string(), id: v.string(), expand: v.optional(v.string(), '') }),
    )
    .output(WorklogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        id: v.string(),
        notifyUsers: v.optional(v.boolean(), true),
        adjustEstimate: v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
        newEstimate: v.optional(v.string()),
        expand: v.optional(v.string(), ''),
        overrideEditableFlag: v.optional(v.boolean(), false),
        author: v.optional(
          v.pipe(
            UserDetailsSchema,
            v.description('Details of the user who created the worklog.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The datetime on which the worklog was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        issueId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the issue this worklog is for.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(EntityPropertySchema),
            v.description(
              'Details of properties for the worklog. Optional when creating or updating a worklog.',
            ),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the worklog item.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        started: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
            ),
          ),
        ),
        timeSpent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
            ),
          ),
        ),
        timeSpentSeconds: v.optional(
          v.pipe(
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
            v.description(
              "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
            ),
          ),
        ),
        updateAuthor: v.optional(
          v.pipe(
            UserDetailsSchema,
            v.description('Details of the user who last updated the worklog.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The datetime on which the worklog was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            VisibilitySchema,
            v.description(
              'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
            ),
          ),
        ),
      }),
    )
    .output(WorklogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        id: v.string(),
        notifyUsers: v.optional(v.boolean(), true),
        adjustEstimate: v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
        newEstimate: v.optional(v.string()),
        increaseBy: v.optional(v.string()),
        overrideEditableFlag: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdProperties: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), worklogId: v.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(
      v.object({
        issueIdOrKey: v.string(),
        worklogId: v.string(),
        propertyKey: v.string(),
        body: v.any(),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueLink: t.procedure
    .input(LinkIssueRequestJsonBeanSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLinkLinkId: t.procedure
    .input(v.object({ linkId: v.string() }))
    .output(IssueLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueLinkLinkId: t.procedure
    .input(v.object({ linkId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLinkType: t.procedure.output(IssueLinkTypesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3IssueLinkType: t.procedure
    .input(IssueLinkTypeSchema)
    .output(IssueLinkTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(v.object({ issueLinkTypeId: v.string() }))
    .output(IssueLinkTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(
      v.object({
        issueLinkTypeId: v.string(),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
            ),
          ),
        ),
        inward: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
            ),
          ),
        ),
        outward: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
            ),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the issue link type. Read only.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(IssueLinkTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(v.object({ issueLinkTypeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesArchiveExport: t.procedure
    .input(ArchivedIssuesFilterRequestSchema)
    .output(ExportArchivedIssuesTaskProgressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuesecurityschemes: t.procedure.output(SecuritySchemesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Issuesecurityschemes: t.procedure
    .input(CreateIssueSecuritySchemeDetailsSchema)
    .output(SecuritySchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesLevel: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        onlyDefault: v.optional(v.boolean(), false),
      }),
    )
    .output(PageBeanSecurityLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesLevelDefault: t.procedure
    .input(SetDefaultLevelsRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesLevelMember: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        levelId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanSecurityLevelMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesProject: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        issueSecuritySchemeId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanIssueSecuritySchemeToProjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesProject: t.procedure
    .input(AssociateSecuritySchemeWithProjectDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesSearch: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanSecuritySchemeWithProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SecuritySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The description of the security scheme scheme.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(60)),
            v.description('The name of the security scheme scheme. Must be unique.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembers: t.procedure
    .input(
      v.object({
        issueSecuritySchemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        issueSecurityLevelId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanIssueSecurityLevelMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeId: t.procedure
    .input(v.object({ schemeId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevel: t.procedure
    .input(
      v.object({
        schemeId: v.string(),
        levels: v.optional(
          v.pipe(
            v.array(SecuritySchemeLevelBeanSchema),
            v.description(
              'The list of scheme levels which should be added to the security scheme.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelId: t.procedure
    .input(
      v.object({
        schemeId: v.string(),
        levelId: v.string(),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The description of the issue security scheme level.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(60)),
            v.description('The name of the issue security scheme level. Must be unique.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelId: t.procedure
    .input(
      v.object({ schemeId: v.string(), levelId: v.string(), replaceWith: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMember: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          schemeId: v.string(),
          levelId: v.string(),
          members: v.optional(
            v.pipe(
              v.array(SecuritySchemeLevelMemberBeanSchema),
              v.description(
                'The list of level members which should be added to the issue security scheme level.',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
        }),
        v.check((input) => ['securitySchemeLevelMembers'].every((key) => key in input)),
      ),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMemberMemberId: t.procedure
    .input(v.object({ schemeId: v.string(), levelId: v.string(), memberId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetype: t.procedure.output(v.array(IssueTypeDetailsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Issuetype: t.procedure
    .input(IssueTypeCreateBeanSchema)
    .output(IssueTypeDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeProject: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        level: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(IssueTypeDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(IssueTypeDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeId: t.procedure
    .input(
      v.object({
        id: v.string(),
        avatarId: v.optional(
          v.pipe(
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
            v.description(
              'The ID of an issue type avatar. This can be obtained be obtained from the following endpoints:\n\n *  [System issue type avatar IDs only](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-avatar-type-system-get)\n *  [System and custom issue type avatar IDs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-universal-avatar-type-type-owner-entityid-get)',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the issue type.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique name for the issue type. The maximum length is 60 characters.',
            ),
          ),
        ),
      }),
    )
    .output(IssueTypeDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeId: t.procedure
    .input(v.object({ id: v.string(), alternativeIssueTypeId: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIdAlternatives: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(IssueTypeDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssuetypeIdAvatar2: t.procedure
    .input(
      v.object({
        id: v.string(),
        x: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        y: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIssueTypeIdProperties: t.procedure
    .input(v.object({ issueTypeId: v.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(v.object({ issueTypeId: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(v.object({ issueTypeId: v.string(), propertyKey: v.string(), body: v.any() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(v.object({ issueTypeId: v.string(), propertyKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetypescheme: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id']), 'id'),
        expand: v.optional(v.string(), ''),
        queryString: v.optional(v.string(), ''),
      }),
    )
    .output(PageBeanIssueTypeSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issuetypescheme: t.procedure
    .input(IssueTypeSchemeDetailsSchema)
    .output(IssueTypeSchemeIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeschemeMapping: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        issueTypeSchemeId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanIssueTypeSchemeMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeschemeProject: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        projectId: v.pipe(
          v.array(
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
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(PageBeanIssueTypeSchemeProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeProject: t.procedure
    .input(IssueTypeSchemeProjectAssociationSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeId: t.procedure
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        defaultIssueTypeId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the default issue type of the issue type scheme.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the issue type scheme. The maximum length is 4000 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeId: t.procedure
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetype: t.procedure
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueTypeIds: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
          v.description('The list of issue type IDs.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMove: t.procedure
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        issueTypeIds: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
          v.description(
            'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        position: v.optional(
          v.pipe(
            v.picklist(['First', 'Last']),
            v.description(
              "The position the issue types should be moved to. Required if `after` isn't provided.",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeId: t.procedure
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueTypeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetypescreenscheme: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        queryString: v.optional(v.string(), ''),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id']), 'id'),
        expand: v.optional(v.string(), ''),
      }),
    )
    .output(PageBeanIssueTypeScreenSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issuetypescreenscheme: t.procedure
    .input(IssueTypeScreenSchemeDetailsSchema)
    .output(IssueTypeScreenSchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeMapping: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        issueTypeScreenSchemeId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanIssueTypeScreenSchemeItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeProject: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        projectId: v.pipe(
          v.array(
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
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(PageBeanIssueTypeScreenSchemesProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeProject: t.procedure
    .input(IssueTypeScreenSchemeProjectAssociationSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: t.procedure
    .input(
      v.object({
        issueTypeScreenSchemeId: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the issue type screen scheme. The maximum length is 255 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: t.procedure
    .input(v.object({ issueTypeScreenSchemeId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMapping: t.procedure
    .input(
      v.object({
        issueTypeScreenSchemeId: v.string(),
        issueTypeMappings: v.pipe(
          v.array(IssueTypeScreenSchemeMappingSchema),
          v.description(
            'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
          ),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefault: t.procedure
    .input(
      v.object({
        issueTypeScreenSchemeId: v.string(),
        screenSchemeId: v.pipe(
          v.string(),
          v.description('The ID of the screen scheme.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemove: t.procedure
    .input(
      v.object({
        issueTypeScreenSchemeId: v.string(),
        issueTypeIds: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
          v.description('The list of issue type IDs.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProject: t.procedure
    .input(
      v.object({
        issueTypeScreenSchemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        query: v.optional(v.string(), ''),
      }),
    )
    .output(PageBeanProjectDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlAutocompletedata: t.procedure.output(JQLReferenceDataSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3JqlAutocompletedata: t.procedure
    .input(SearchAutoCompleteFilterSchema)
    .output(JQLReferenceDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlAutocompletedataSuggestions: t.procedure
    .input(
      v.partial(
        v.object({
          fieldName: v.pipe(v.string(), v.metadata({ examples: ['reporter'] })),
          fieldValue: v.string(),
          predicateName: v.string(),
          predicateValue: v.string(),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'EXPERIMENTAL. A hint for the maximum number of suggestions to return. Capped at 50 and may be ignored, in which case the default of 15 is used.',
            ),
          ),
        }),
      ),
    )
    .output(AutoCompleteSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlFunctionComputation: t.procedure
    .input(
      v.object({
        functionKey: v.optional(v.array(v.optional(v.string(), ''))),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        orderBy: v.optional(v.string()),
      }),
    )
    .output(PageBean2JqlFunctionPrecomputationBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlFunctionComputation: t.procedure
    .input(
      v.object({
        skipNotFoundPrecomputations: v.optional(v.boolean(), false),
        values: v.optional(v.array(JqlFunctionPrecomputationUpdateBeanSchema)),
      }),
    )
    .output(JqlFunctionPrecomputationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlFunctionComputationSearch: t.procedure
    .input(
      v.partial(
        v.object({
          orderBy: v.string(),
          precomputationIDs: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            v.metadata({ writeOnly: true }),
          ),
        }),
      ),
    )
    .output(JqlFunctionPrecomputationGetByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlMatch: t.procedure
    .input(IssuesAndJQLQueriesSchema)
    .output(IssueMatchesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlParse: t.procedure
    .input(
      v.object({
        validation: v.optional(v.picklist(['strict', 'warn', 'none']), 'strict'),
        queries: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('A list of queries to parse.'),
        ),
      }),
    )
    .output(ParsedJqlQueriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlPdcleaner: t.procedure
    .input(JQLPersonalDataMigrationRequestSchema)
    .output(ConvertedJQLQueriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlSanitize: t.procedure
    .input(JqlQueriesToSanitizeSchema)
    .output(SanitizedJqlQueriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Label: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1000,
        ),
        query: v.optional(v.string()),
        scope: v.optional(v.string()),
      }),
    )
    .output(PageBeanStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3LicenseApproximateLicenseCount: t.procedure.output(LicenseMetricSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3LicenseApproximateLicenseCountProductApplicationKey: t.procedure
    .input(
      v.object({
        applicationKey: v.picklist([
          'jira-core',
          'jira-product-discovery',
          'jira-software',
          'jira-servicedesk',
        ]),
      }),
    )
    .output(LicenseMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Mypermissions: t.procedure
    .input(
      v.partial(
        v.object({
          projectKey: v.string(),
          projectId: v.string(),
          issueKey: v.string(),
          issueId: v.string(),
          permissions: v.pipe(
            v.string(),
            v.metadata({ examples: ['BROWSE_PROJECTS,EDIT_ISSUES'] }),
          ),
          projectUuid: v.string(),
          projectConfigurationUuid: v.string(),
          commentId: v.string(),
        }),
      ),
    )
    .output(PermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Mypreferences: t.procedure
    .input(v.object({ key: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3Mypreferences: t.procedure
    .input(v.object({ key: v.string(), body: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Mypreferences: t.procedure.input(v.object({ key: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3MypreferencesLocale: t.procedure.output(LocaleSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3MypreferencesLocale: t.procedure
    .input(LocaleSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Myself: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Notificationscheme: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        onlyDefault: v.optional(v.boolean(), false),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanNotificationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Notificationscheme: t.procedure
    .input(CreateNotificationSchemeDetailsSchema)
    .output(NotificationSchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3NotificationschemeProject: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        notificationSchemeId: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3NotificationschemeId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(NotificationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3NotificationschemeId: t.procedure
    .input(
      v.object({
        id: v.string(),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4000)),
            v.description('The description of the notification scheme.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The name of the notification scheme. Must be unique.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3NotificationschemeIdNotification: t.procedure
    .input(
      v.object({
        id: v.string(),
        notificationSchemeEvents: v.pipe(
          v.array(NotificationSchemeEventDetailsSchema),
          v.description(
            'The list of notifications which should be added to the notification scheme.',
          ),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3NotificationschemeNotificationSchemeId: t.procedure
    .input(v.object({ notificationSchemeId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationId: t.procedure
    .input(v.object({ notificationSchemeId: v.string(), notificationId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Permissions: t.procedure.output(PermissionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3PermissionsCheck: t.procedure
    .input(BulkPermissionsRequestBeanSchema)
    .output(BulkPermissionGrantsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PermissionsProject: t.procedure
    .input(PermissionsKeysBeanSchema)
    .output(PermittedProjectsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Permissionscheme: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(PermissionSchemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Permissionscheme: t.procedure
    .input(
      v.object({
        expand: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('A description for the permission scheme.')),
        ),
        id: v.optional(
          v.pipe(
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
            v.description('The ID of the permission scheme.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the permission scheme. Must be unique.'),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(PermissionGrantSchema),
            v.description(
              'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(ScopeSchema, v.description('The scope of the permission scheme.')),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the permission scheme.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PermissionSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      v.object({
        schemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PermissionSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      v.object({
        schemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('A description for the permission scheme.')),
        ),
        id: v.optional(
          v.pipe(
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
            v.description('The ID of the permission scheme.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the permission scheme. Must be unique.'),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(PermissionGrantSchema),
            v.description(
              'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(ScopeSchema, v.description('The scope of the permission scheme.')),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the permission scheme.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PermissionSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      v.object({
        schemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeIdPermission: t.procedure
    .input(
      v.object({
        schemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PermissionGrantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PermissionschemeSchemeIdPermission: t.procedure
    .input(
      v.object({
        schemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
        holder: v.optional(
          v.pipe(
            PermissionHolderSchema,
            v.description(
              'The user or group being granted the permission. It consists of a `type`, a type-dependent `parameter` and a type-dependent `value`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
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
            v.description('The ID of the permission granted details.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        permission: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
            ),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the permission granted details.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeIdPermissionPermissionId: t.procedure
    .input(
      v.object({
        schemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PermissionschemeSchemeIdPermissionPermissionId: t.procedure
    .input(
      v.object({
        schemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlan: t.procedure
    .input(
      v.object({
        includeTrashed: v.optional(v.boolean(), false),
        includeArchived: v.optional(v.boolean(), false),
        cursor: v.optional(v.string(), ''),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageWithCursorGetPlanResponseForPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlan: t.procedure
    .input(
      v.object({
        useGroupId: v.optional(v.boolean(), false),
        crossProjectReleases: v.optional(
          v.pipe(
            v.pipe(
              v.array(CreateCrossProjectReleaseRequestSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The cross-project releases to include in the plan.'),
          ),
        ),
        customFields: v.optional(
          v.pipe(
            v.pipe(
              v.array(CreateCustomFieldRequestSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The custom fields for the plan.'),
          ),
        ),
        exclusionRules: v.optional(
          v.pipe(
            CreateExclusionRulesRequestSchema,
            v.description('The exclusion rules for the plan.'),
          ),
        ),
        issueSources: v.pipe(
          v.pipe(
            v.array(CreateIssueSourceRequestSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The issue sources to include in the plan.'),
        ),
        leadAccountId: v.optional(
          v.pipe(v.string(), v.description('The account ID of the plan lead.')),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The plan name.'),
        ),
        permissions: v.optional(
          v.pipe(
            v.pipe(
              v.array(CreatePermissionRequestSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The permissions for the plan.'),
          ),
        ),
        scheduling: v.pipe(
          CreateSchedulingRequestSchema,
          v.description('The scheduling settings for the plan.'),
        ),
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        useGroupId: v.optional(v.boolean(), false),
      }),
    )
    .output(GetPlanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        useGroupId: v.optional(v.boolean(), false),
        body: v.object({}),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdArchive: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdDuplicate: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.pipe(v.string(), v.description('The plan name.')),
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeam: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        cursor: v.optional(v.string(), ''),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageWithCursorGetTeamResponseForPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdTeamAtlassian: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        capacity: v.optional(
          v.pipe(v.number(), v.description('The capacity for the Atlassian team.')),
        ),
        id: v.pipe(v.string(), v.description('The Atlassian team ID.')),
        issueSourceId: v.optional(
          v.pipe(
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
            v.description('The ID of the issue source for the Atlassian team.'),
          ),
        ),
        planningStyle: v.pipe(
          v.picklist(['Scrum', 'Kanban']),
          v.description(
            'The planning style for the Atlassian team. This must be "Scrum" or "Kanban".',
          ),
        ),
        sprintLength: v.optional(
          v.pipe(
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
            v.description('The sprint length for the Atlassian team.'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        atlassianTeamId: v.string(),
      }),
    )
    .output(GetAtlassianTeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        atlassianTeamId: v.string(),
        body: v.object({}),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        atlassianTeamId: v.string(),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdTeamPlanonly: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        capacity: v.optional(
          v.pipe(v.number(), v.description('The capacity for the plan-only team.')),
        ),
        issueSourceId: v.optional(
          v.pipe(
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
            v.description('The ID of the issue source for the plan-only team.'),
          ),
        ),
        memberAccountIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The account IDs of the plan-only team members.'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The plan-only team name.'),
        ),
        planningStyle: v.pipe(
          v.picklist(['Scrum', 'Kanban']),
          v.description(
            'The planning style for the plan-only team. This must be "Scrum" or "Kanban".',
          ),
        ),
        sprintLength: v.optional(
          v.pipe(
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
            v.description('The sprint length for the plan-only team.'),
          ),
        ),
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        planOnlyTeamId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(GetPlanOnlyTeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        planOnlyTeamId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.object({}),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        planOnlyTeamId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTrash: t.procedure
    .input(
      v.object({
        planId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Policies: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(PolicySummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PoliciesProjectProjectIdOrKey: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.array(StatePolicyDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PoliciesProjectProjectIdOrKeyPolicies: t.procedure
    .input(v.object({ projectIdOrKey: v.string(), policyIds: v.optional(v.array(v.string())) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PoliciesProjectProjectIdOrKeyRules: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        ruleTypeIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(v.array(StatePolicyRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesProjectProjectIdOrKeyValidate: t.procedure
    .input(v.object({ projectIdOrKey: v.string(), policyIds: v.optional(v.array(v.string())) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesPolicyIdApply: t.procedure
    .input(
      v.object({
        policyId: v.string(),
        projectIds: v.optional(
          v.array(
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
          ),
        ),
      }),
    )
    .output(BulkPolicyOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesPolicyIdRemove: t.procedure
    .input(
      v.object({
        policyId: v.string(),
        projectIds: v.optional(
          v.array(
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
          ),
        ),
      }),
    )
    .output(BulkPolicyOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Priority: t.procedure.output(v.array(PrioritySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Priority: t.procedure
    .input(CreatePriorityDetailsSchema)
    .output(PriorityIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityDefault: t.procedure
    .input(SetDefaultPriorityRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityMove: t.procedure
    .input(ReorderIssuePrioritiesSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PrioritySearch: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(v.array(v.optional(v.string(), ''))),
        projectId: v.optional(v.array(v.optional(v.string(), ''))),
        priorityName: v.optional(v.string(), ''),
        onlyDefault: v.optional(v.boolean(), false),
        expand: v.optional(v.string(), ''),
      }),
    )
    .output(PageBeanPrioritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PrioritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityId: t.procedure
    .input(
      v.object({
        id: v.string(),
        avatarId: v.optional(
          v.pipe(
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
            v.description(
              'The ID for the avatar for the priority. This parameter is nullable and both iconUrl and avatarId cannot be defined.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The description of the priority.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        iconUrl: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                '/images/icons/priorities/blocker.png',
                '/images/icons/priorities/critical.png',
                '/images/icons/priorities/high.png',
                '/images/icons/priorities/highest.png',
                '/images/icons/priorities/low.png',
                '/images/icons/priorities/lowest.png',
                '/images/icons/priorities/major.png',
                '/images/icons/priorities/medium.png',
                '/images/icons/priorities/minor.png',
                '/images/icons/priorities/trivial.png',
                '/images/icons/priorities/blocker_new.png',
                '/images/icons/priorities/critical_new.png',
                '/images/icons/priorities/high_new.png',
                '/images/icons/priorities/highest_new.png',
                '/images/icons/priorities/low_new.png',
                '/images/icons/priorities/lowest_new.png',
                '/images/icons/priorities/major_new.png',
                '/images/icons/priorities/medium_new.png',
                '/images/icons/priorities/minor_new.png',
                '/images/icons/priorities/trivial_new.png',
              ]),
            ),
            v.description(
              'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Both iconUrl and avatarId cannot be defined.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(60))),
            v.description('The name of the priority. Must be unique.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        statusColor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PriorityId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3Priorityscheme: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        priorityId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeName: v.optional(v.string(), ''),
        onlyDefault: v.optional(v.boolean(), false),
        orderBy: v.optional(v.picklist(['name', '+name', '-name']), '+name'),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Priorityscheme: t.procedure
    .input(CreatePrioritySchemeDetailsSchema)
    .output(PrioritySchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PriorityschemeMappings: t.procedure
    .input(SuggestedMappingsRequestBeanSchema)
    .output(PageBeanPriorityWithSequenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemePrioritiesAvailable: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        query: v.optional(v.string(), ''),
        schemeId: v.string(),
        exclude: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanPriorityWithSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityschemeSchemeId: t.procedure
    .input(
      v.object({
        schemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        defaultPriorityId: v.optional(
          v.pipe(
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
            v.description('The default priority of the scheme.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4000)),
            v.description('The description of the priority scheme.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        mappings: v.optional(
          v.pipe(
            PriorityMappingSchema,
            v.description(
              "Instructions to migrate the priorities of issues.\n\n`in` mappings are used to migrate the priorities of issues to priorities used within the priority scheme.\n\n`out` mappings are used to migrate the priorities of issues to priorities not used within the priority scheme.\n\n *  When **priorities** are **added** to the priority scheme, no mapping needs to be provided as the new priorities are not used by any issues.\n *  When **priorities** are **removed** from the priority scheme, issues that are using those priorities must be migrated to new priorities used by the priority scheme.\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **added** to the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities used by the priority scheme. This can occur when the current scheme does not use all the priorities in the project(s)' priority scheme(s).\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **removed** from the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities within the **Default Priority Scheme** that are not used by the priority scheme. This can occur when the **Default Priority Scheme** does not use all the priorities within the current scheme.\n    \n     *  An `out` mapping must be provided for each of these priorities.\n\nFor more information on `in` and `out` mappings, see the child properties documentation for the `PriorityMapping` object below.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The name of the priority scheme. Must be unique.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        priorities: v.optional(
          v.pipe(
            UpdatePrioritiesInSchemeRequestBeanSchema,
            v.description('The priorities in the scheme.'),
          ),
        ),
        projects: v.optional(
          v.pipe(
            UpdateProjectsInSchemeRequestBeanSchema,
            v.description('The projects in the scheme.'),
          ),
        ),
      }),
    )
    .output(UpdatePrioritySchemeResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PriorityschemeSchemeId: t.procedure
    .input(
      v.object({
        schemeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemeSchemeIdPriorities: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        schemeId: v.string(),
      }),
    )
    .output(PageBeanPriorityWithSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemeSchemeIdProjects: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        projectId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeId: v.string(),
        query: v.optional(v.string(), ''),
      }),
    )
    .output(PageBeanProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Project: t.procedure
    .input(
      v.partial(
        v.object({
          expand: v.string(),
          recent: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          properties: v.array(v.optional(v.string(), '')),
        }),
      ),
    )
    .output(v.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Project: t.procedure
    .input(CreateProjectDetailsSchema)
    .output(ProjectIdentifiersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectTemplate: t.procedure
    .input(ProjectCustomTemplateCreateRequestDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectTemplateEditTemplate: t.procedure
    .input(EditTemplateRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTemplateLiveTemplate: t.procedure
    .input(v.partial(v.object({ projectId: v.string(), templateKey: v.string() })))
    .output(ProjectTemplateModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectTemplateRemoveTemplate: t.procedure
    .input(v.object({ templateKey: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectTemplateSaveTemplate: t.procedure
    .input(SaveTemplateRequestSchema)
    .output(SaveTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectRecent: t.procedure
    .input(v.partial(v.object({ expand: v.string(), properties: v.array(StringListSchema) })))
    .output(v.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectSearch: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(100),
          ),
          50,
        ),
        orderBy: v.optional(
          v.picklist([
            'category',
            '-category',
            '+category',
            'key',
            '-key',
            '+key',
            'name',
            '-name',
            '+name',
            'owner',
            '-owner',
            '+owner',
            'issueCount',
            '-issueCount',
            '+issueCount',
            'lastIssueUpdatedDate',
            '-lastIssueUpdatedDate',
            '+lastIssueUpdatedDate',
            'archivedDate',
            '+archivedDate',
            '-archivedDate',
            'deletedDate',
            '+deletedDate',
            '-deletedDate',
          ]),
          'key',
        ),
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        keys: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        query: v.optional(v.string()),
        typeKey: v.optional(v.string()),
        categoryId: v.optional(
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
        ),
        action: v.optional(v.picklist(['view', 'browse', 'edit', 'create']), 'view'),
        expand: v.optional(v.string()),
        status: v.optional(
          v.array(v.optional(v.picklist(['live', 'archived', 'deleted']), 'live')),
        ),
        properties: v.optional(v.array(StringListSchema)),
        propertyQuery: v.optional(v.string()),
        nullsLast: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'EXPERIMENTAL. Sort projects without a last issue update last when ordering by lastIssueUpdatedTime. Ignored for other orderBy fields. Requires expand=insight.',
          ),
        ),
      }),
    )
    .output(PageBeanProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectType: t.procedure.output(v.array(ProjectTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ProjectTypeAccessible: t.procedure.output(v.array(ProjectTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ProjectTypeProjectTypeKey: t.procedure
    .input(
      v.object({
        projectTypeKey: v.picklist(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    )
    .output(ProjectTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTypeProjectTypeKeyAccessible: t.procedure
    .input(
      v.object({
        projectTypeKey: v.picklist(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    )
    .output(ProjectTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        expand: v.optional(v.string()),
        properties: v.optional(v.array(v.optional(v.string(), ''))),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10001'] })),
        expand: v.optional(v.string()),
        assigneeType: v.optional(
          v.pipe(
            v.picklist(['PROJECT_LEAD', 'UNASSIGNED']),
            v.description('The default assignee when creating issues for this project.'),
          ),
        ),
        avatarId: v.optional(
          v.pipe(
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
            v.description("An integer value for the project's avatar."),
          ),
        ),
        categoryId: v.optional(
          v.pipe(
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
            v.description(
              "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A brief description of the project.')),
        ),
        issueSecurityScheme: v.optional(
          v.pipe(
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
            v.description(
              'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
            ),
          ),
        ),
        lead: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
            ),
          ),
        ),
        leadAccountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('The account ID of the project lead. Cannot be provided with `lead`.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the project.'))),
        notificationScheme: v.optional(
          v.pipe(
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
            v.description(
              'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
            ),
          ),
        ),
        permissionScheme: v.optional(
          v.pipe(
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
            v.description(
              'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
            ),
          ),
        ),
        releasedProjectKeys: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Previous project keys to be released from the current project. Released keys must belong to the current project and not contain the current project key',
            ),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A link to information about this project, such as project documentation',
            ),
          ),
        ),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10001'] })),
        enableUndo: v.optional(v.boolean(), true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyArchive: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyAvatar: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        fileName: v.optional(
          v.pipe(
            v.string(),
            v.description('The file name of the avatar icon. Returned for system avatars.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.pipe(v.string(), v.description('The ID of the avatar.')),
        isDeletable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the avatar can be deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isSelected: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        isSystemAvatar: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the avatar is a system avatar.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        urls: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
            ),
            v.description('The list of avatar icon URLs.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyAvatarId: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyAvatar2: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        x: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        y: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .output(AvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyAvatars: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(ProjectAvatarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyClassificationConfig: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the project classification.')),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyComponent: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        orderBy: v.optional(
          v.picklist([
            'description',
            '-description',
            '+description',
            'issueCount',
            '-issueCount',
            '+issueCount',
            'lead',
            '-lead',
            '+lead',
            'name',
            '-name',
            '+name',
          ]),
        ),
        componentSource: v.optional(v.picklist(['jira', 'compass', 'auto']), 'jira'),
        query: v.optional(v.string()),
      }),
    )
    .output(PageBeanComponentWithIssueCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyComponents: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        componentSource: v.optional(v.picklist(['jira', 'compass', 'auto']), 'jira'),
      }),
    )
    .output(v.array(ProjectComponentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyDelete: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyFeatures: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(ContainerForProjectFeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKey: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        featureKey: v.string(),
        state: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED', 'COMING_SOON']),
            v.description('The feature state.'),
          ),
        ),
      }),
    )
    .output(ContainerForProjectFeaturesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyProperties: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(v.object({ projectIdOrKey: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(v.object({ projectIdOrKey: v.string(), propertyKey: v.string(), body: v.any() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(v.object({ projectIdOrKey: v.string(), propertyKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyRestore: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRole: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.record(v.string(), v.pipe(v.string(), v.url())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        excludeInactiveUsers: v.optional(v.boolean(), false),
      }),
    )
    .output(ProjectRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        categorisedActors: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
            ),
          ),
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
            ),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
            ),
          ),
        ),
        user: v.optional(
          v.pipe(v.array(v.string()), v.description('The user account ID of the user to add.')),
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })),
        ),
        group: v.optional(v.string()),
        groupId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRoledetails: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        currentMember: v.optional(v.boolean(), false),
        excludeConnectAddons: v.optional(v.boolean(), false),
        excludeOtherServiceRoles: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(ProjectRoleDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyStatuses: t.procedure
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.array(IssueTypeWithStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyVersion: t.procedure
    .input(
      v.object({
        projectIdOrKey: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        orderBy: v.optional(
          v.picklist([
            'description',
            '-description',
            '+description',
            'name',
            '-name',
            '+name',
            'releaseDate',
            '-releaseDate',
            '+releaseDate',
            'sequence',
            '-sequence',
            '+sequence',
            'startDate',
            '-startDate',
            '+startDate',
          ]),
        ),
        query: v.optional(v.string()),
        status: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyVersions: t.procedure
    .input(v.object({ projectIdOrKey: v.string(), expand: v.optional(v.string()) }))
    .output(v.array(VersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdEmail: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectEmailAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdEmail: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        emailAddress: v.optional(v.pipe(v.string(), v.description('The email address.'))),
        emailAddressStatus: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('When using a custom domain, the status of the email address.'),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdHierarchy: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectIssueTypeHierarchySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelscheme: t.procedure
    .input(v.object({ projectKeyOrId: v.string() }))
    .output(SecuritySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdNotificationscheme: t.procedure
    .input(v.object({ projectKeyOrId: v.string(), expand: v.optional(v.string()) }))
    .output(NotificationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdPermissionscheme: t.procedure
    .input(v.object({ projectKeyOrId: v.string(), expand: v.optional(v.string()) }))
    .output(PermissionSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectKeyOrIdPermissionscheme: t.procedure
    .input(
      v.object({
        projectKeyOrId: v.string(),
        expand: v.optional(v.string()),
        id: v.pipe(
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
          v.description(
            'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
          ),
        ),
      }),
    )
    .output(PermissionSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdSecuritylevel: t.procedure
    .input(v.object({ projectKeyOrId: v.string() }))
    .output(ProjectIssueSecurityLevelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectCategory: t.procedure.output(v.array(ProjectCategorySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3ProjectCategory: t.procedure
    .input(ProjectCategorySchema)
    .output(ProjectCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectCategoryId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectCategoryId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the project category.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the project category. Required on create, optional on update.',
            ),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the project category.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UpdatedProjectCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectCategoryId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectsFields: t.procedure
    .input(
      v.object({
        startAt: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            0n,
          ),
          v.description(
            'The index of the first item to return in a page of results (page offset).',
          ),
        ),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            50,
          ),
          v.description('The maximum number of items to return per page.'),
        ),
        projectId: v.pipe(
          v.array(
            v.pipe(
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
              v.description('The IDs of projects to return fields for.'),
            ),
          ),
          v.description('The IDs of projects to return fields for.'),
          v.metadata({ examples: [[10000, 10001]] }),
        ),
        workTypeId: v.pipe(
          v.array(
            v.pipe(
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
              v.description('The IDs of work types (issue types) to return fields for.'),
            ),
          ),
          v.description('The IDs of work types (issue types) to return fields for.'),
          v.metadata({ examples: [[10000, 10001]] }),
        ),
        fieldId: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description(
                  'The IDs of fields to return. If not provided, all fields are returned.',
                ),
                v.metadata({ examples: ['["summary","description"]'] }),
              ),
            ),
            v.description('The IDs of fields to return. If not provided, all fields are returned.'),
            v.metadata({ examples: [['summary', 'description']] }),
          ),
        ),
      }),
    )
    .output(PageBean2ProjectFieldBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateKey: t.procedure
    .input(v.partial(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['HSP'] })) })))
    .output(ErrorCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateValidProjectKey: t.procedure
    .input(v.partial(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['HSP'] })) })))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateValidProjectName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Redact: t.procedure
    .input(BulkRedactionRequestSchema)
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RedactStatusJobId: t.procedure
    .input(v.object({ jobId: v.string() }))
    .output(RedactionJobStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Resolution: t.procedure.output(v.array(ResolutionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Resolution: t.procedure
    .input(CreateResolutionDetailsSchema)
    .output(ResolutionIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionDefault: t.procedure
    .input(SetDefaultResolutionRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionMove: t.procedure
    .input(ReorderIssueResolutionsRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ResolutionSearch: t.procedure
    .input(
      v.object({
        startAt: v.optional(v.string(), '0'),
        maxResults: v.optional(v.string(), '50'),
        id: v.optional(v.array(v.optional(v.string(), ''))),
        onlyDefault: v.optional(v.boolean(), false),
      }),
    )
    .output(PageBeanResolutionJsonBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ResolutionId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResolutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionId: t.procedure
    .input(
      v.object({
        id: v.string(),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The description of the resolution.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(60)),
          v.description('The name of the resolution. Must be unique.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ResolutionId: t.procedure
    .input(v.object({ id: v.string(), replaceWith: v.optional(v.string(), '') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Role: t.procedure.output(v.array(ProjectRoleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3Role: t.procedure
    .input(CreateUpdateRoleRequestBeanSchema)
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RoleId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3RoleId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
            ),
          ),
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3RoleId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
            ),
          ),
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3RoleId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        swap: v.optional(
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
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RoleIdActors: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3RoleIdActors: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
            ),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
            ),
          ),
        ),
        user: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
            ),
          ),
        ),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3RoleIdActors: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })),
        ),
        groupId: v.optional(v.string()),
        group: v.optional(v.string()),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Screens: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        queryString: v.optional(v.string(), ''),
        scope: v.optional(
          v.pipe(
            v.array(v.picklist(['GLOBAL', 'TEMPLATE', 'PROJECT'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id'])),
      }),
    )
    .output(PageBeanScreenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Screens: t.procedure
    .input(ScreenDetailsSchema)
    .output(ScreenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensAddToDefaultFieldId: t.procedure
    .input(v.object({ fieldId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensTabs: t.procedure
    .input(
      v.object({
        screenId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tabId: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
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
          0n,
        ),
        maxResult: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreensScreenId: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the screen. The maximum length is 255 characters.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the screen. The name must be unique. The maximum length is 255 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(ScreenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenId: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdAvailableFields: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(ScreenableFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdTabs: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        projectKey: v.optional(v.string()),
      }),
    )
    .output(v.array(ScreenableTabSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabs: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.optional(
          v.pipe(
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
            v.description('The ID of the screen tab.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the screen tab. The maximum length is 255 characters.'),
        ),
      }),
    )
    .output(ScreenableTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreensScreenIdTabsTabId: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.optional(
          v.pipe(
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
            v.description('The ID of the screen tab.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the screen tab. The maximum length is 255 characters.'),
        ),
      }),
    )
    .output(ScreenableTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenIdTabsTabId: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdTabsTabIdFields: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        projectKey: v.optional(v.string()),
      }),
    )
    .output(v.array(ScreenableFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdFields: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        skipFieldAssociation: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to skip associating the added field with projects linked to this screen. By default, adding a field to a screen tab also updates the field configuration of associated projects, making the field visible in issue experiences. When set to true, the field is added to the screen tab only and will not be visible in experiences such as issue view for associated projects unless the field association is updated separately.',
          ),
        ),
        fieldId: v.pipe(v.string(), v.description('The ID of the field to add.')),
      }),
    )
    .output(ScreenableFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenIdTabsTabIdFieldsId: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdFieldsIdMove: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.string(),
        after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
            ),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.picklist(['Earlier', 'Later', 'First', 'Last']),
            v.description(
              "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdMovePos: t.procedure
    .input(
      v.object({
        screenId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pos: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Screenscheme: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          25,
        ),
        id: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string(), ''),
        queryString: v.optional(v.string(), ''),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id'])),
      }),
    )
    .output(PageBeanScreenSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Screenscheme: t.procedure
    .input(ScreenSchemeDetailsSchema)
    .output(ScreenSchemeIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreenschemeScreenSchemeId: t.procedure
    .input(
      v.object({
        screenSchemeId: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the screen scheme. The maximum length is 255 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        screens: v.optional(
          v.pipe(
            UpdateScreenTypesSchema,
            v.description(
              'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreenschemeScreenSchemeId: t.procedure
    .input(v.object({ screenSchemeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Search: t.procedure
    .input(
      v.object({
        jql: v.optional(v.pipe(v.string(), v.metadata({ examples: ['project = HSP'] }))),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        validateQuery: v.optional(
          v.picklist(['strict', 'warn', 'none', 'true', 'false']),
          'strict',
        ),
        fields: v.optional(v.array(v.optional(v.string(), '*navigable'))),
        expand: v.optional(v.string()),
        properties: v.optional(v.array(v.string())),
        fieldsByKeys: v.optional(v.boolean(), false),
        failFast: v.optional(v.boolean(), false),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Search: t.procedure
    .input(SearchRequestBeanSchema)
    .output(SearchResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3SearchApproximateCount: t.procedure
    .input(JQLCountRequestBeanSchema)
    .output(JQLCountResultsBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3SearchJql: t.procedure
    .input(
      v.object({
        jql: v.optional(v.pipe(v.string(), v.metadata({ examples: ['project = HSP'] }))),
        nextPageToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<string>'] }))),
        maxResults: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            50,
          ),
          v.metadata({ examples: [114] }),
        ),
        fields: v.optional(v.array(v.optional(v.string(), 'id'))),
        expand: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<string>'] }))),
        properties: v.optional(v.array(v.string())),
        fieldsByKeys: v.optional(v.boolean(), false),
        failFast: v.optional(v.boolean(), false),
        reconcileIssues: v.optional(
          v.array(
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
          ),
        ),
        includeArchivedProjects: v.optional(v.boolean(), false),
      }),
    )
    .output(SearchAndReconcileResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3SearchJql: t.procedure
    .input(SearchAndReconcileRequestBeanSchema)
    .output(SearchAndReconcileResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3SecuritylevelId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SecurityLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ServerInfo: t.procedure.output(ServerInformationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3SettingsColumns: t.procedure.output(v.array(ColumnItemSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3SettingsColumns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3Status: t.procedure.output(v.array(StatusDetailsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3StatusIdOrName: t.procedure
    .input(v.object({ idOrName: v.string() }))
    .output(StatusDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Statuscategory: t.procedure.output(v.array(StatusCategorySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3StatuscategoryIdOrKey: t.procedure
    .input(v.object({ idOrKey: v.string() }))
    .output(StatusCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Statuses: t.procedure
    .input(v.object({ id: v.array(v.string()) }))
    .output(v.array(JiraStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3Statuses: t.procedure
    .input(StatusUpdateRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Statuses: t.procedure
    .input(StatusCreateRequestSchema)
    .output(v.array(JiraStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Statuses: t.procedure
    .input(v.object({ id: v.array(v.string()) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesByNames: t.procedure
    .input(v.object({ name: v.array(v.string()), projectId: v.optional(v.string()) }))
    .output(v.array(JiraStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesSearch: t.procedure
    .input(
      v.object({
        projectId: v.optional(v.string()),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          200,
        ),
        searchString: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        statusCategory: v.optional(v.string()),
        includeGlobalStatuses: v.optional(v.boolean()),
      }),
    )
    .output(PageOfStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdProjectProjectIdIssueTypeUsages: t.procedure
    .input(
      v.object({
        statusId: v.string(),
        projectId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(StatusProjectIssueTypeUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdProjectUsages: t.procedure
    .input(
      v.object({
        statusId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(StatusProjectUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdWorkflowUsages: t.procedure
    .input(
      v.object({
        statusId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(StatusWorkflowUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3TaskTaskId: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(TaskProgressBeanObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3TaskTaskIdCancel: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UiModifications: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanUiModificationDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3UiModifications: t.procedure
    .input(CreateUiModificationDetailsSchema)
    .output(UiModificationIdentifiersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UiModificationsUiModificationId: t.procedure
    .input(
      v.object({
        uiModificationId: v.string(),
        contexts: v.optional(
          v.pipe(
            v.array(UiModificationContextDetailsSchema),
            v.description(
              'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The data of the UI modification. The maximum size of the data is 50000 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the UI modification. The maximum length is 255 characters.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the UI modification. The maximum length is 255 characters.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UiModificationsUiModificationId: t.procedure
    .input(v.object({ uiModificationId: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarTypeTypeOwnerEntityId: t.procedure
    .input(
      v.object({ type: v.picklist(['project', 'issuetype', 'priority']), entityId: v.string() }),
    )
    .output(AvatarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3UniversalAvatarTypeTypeOwnerEntityId: t.procedure
    .input(
      v.object({
        type: v.picklist(['project', 'issuetype', 'priority']),
        entityId: v.string(),
        x: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        y: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .output(AvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarId: t.procedure
    .input(
      v.object({
        type: v.picklist(['project', 'issuetype', 'priority']),
        owningObjectId: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeType: t.procedure
    .input(
      v.object({
        type: v.picklist(['issuetype', 'project', 'priority']),
        size: v.optional(v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge'])),
        format: v.optional(v.picklist(['png', 'svg'])),
      }),
    )
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeTypeAvatarId: t.procedure
    .input(
      v.object({
        type: v.picklist(['issuetype', 'project', 'priority']),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        size: v.optional(v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge'])),
        format: v.optional(v.picklist(['png', 'svg'])),
      }),
    )
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeTypeOwnerEntityId: t.procedure
    .input(
      v.object({
        type: v.picklist(['issuetype', 'project', 'priority']),
        entityId: v.string(),
        size: v.optional(v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge'])),
        format: v.optional(v.picklist(['png', 'svg'])),
      }),
    )
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3User: t.procedure
    .input(
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: v.string(),
          key: v.string(),
          expand: v.string(),
        }),
      ),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3User: t.procedure
    .input(NewUserDetailsSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3User: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        username: v.optional(v.string()),
        key: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserAssignableMultiProjectSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        projectKeys: v.string(),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserAssignableSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        sessionId: v.optional(v.string()),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        project: v.optional(v.string()),
        issueKey: v.optional(v.string()),
        issueId: v.optional(v.string()),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        actionDescriptorId: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        recommend: v.optional(v.boolean(), false),
        accountType: v.optional(v.array(v.string())),
        appType: v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserBulk: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        username: v.optional(v.array(v.string())),
        key: v.optional(v.array(v.string())),
        accountId: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(128)),
              v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
            ),
          ),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
      }),
    )
    .output(PageBeanUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserBulkMigration: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        username: v.optional(v.array(v.string())),
        key: v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(UserMigrationBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserColumns: t.procedure
    .input(
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: v.string(),
        }),
      ),
    )
    .output(v.array(ColumnItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UserColumns: t.procedure
    .input(
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        }),
      ),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UserColumns: t.procedure
    .input(
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserEmail: t.procedure
    .input(v.object({ accountId: v.pipe(v.string(), v.maxCodePoints(128)) }))
    .output(UnrestrictedUserEmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserEmailBulk: t.procedure
    .input(v.object({ accountId: v.array(v.pipe(v.string(), v.maxCodePoints(128))) }))
    .output(UnrestrictedUserEmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserGroups: t.procedure
    .input(
      v.object({
        accountId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        username: v.optional(v.string()),
        key: v.optional(v.string()),
      }),
    )
    .output(v.array(GroupNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPermissionSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        permissions: v.string(),
        issueKey: v.optional(v.string()),
        projectKey: v.optional(v.string()),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPicker: t.procedure
    .input(
      v.object({
        query: v.string(),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        showAvatar: v.optional(v.boolean(), false),
        exclude: v.optional(v.array(v.string())),
        excludeAccountIds: v.optional(v.array(v.string())),
        avatarSize: v.optional(v.string()),
        excludeConnectUsers: v.optional(v.boolean(), false),
      }),
    )
    .output(FoundUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserProperties: t.procedure
    .input(
      v.partial(
        v.object({
          accountId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: v.string(),
          username: v.string(),
        }),
      ),
    )
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      v.object({
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
        userKey: v.optional(v.string()),
        username: v.optional(v.string()),
        propertyKey: v.string(),
      }),
    )
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      v.object({
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
        userKey: v.optional(v.string()),
        username: v.optional(v.string()),
        propertyKey: v.string(),
        body: v.any(),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      v.object({
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
        userKey: v.optional(v.string()),
        username: v.optional(v.string()),
        propertyKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        property: v.optional(v.string()),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearchQuery: t.procedure
    .input(
      v.object({
        query: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(PageBeanUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearchQueryKey: t.procedure
    .input(
      v.object({
        query: v.string(),
        startAt: v.optional(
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
          0n,
        ),
        maxResult: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(PageBeanUserKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserViewissueSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        issueKey: v.optional(v.string()),
        projectKey: v.optional(v.string()),
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Users: t.procedure
    .input(
      v.object({
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UsersSearch: t.procedure
    .input(
      v.object({
        startAt: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Version: t.procedure
    .input(VersionSchema)
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionId: t.procedure
    .input(v.object({ id: v.string(), expand: v.optional(v.string()) }))
    .output(VersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionId: t.procedure
    .input(
      v.object({
        id: v.string(),
        approvers: v.optional(
          v.pipe(
            v.array(VersionApproverSchema),
            v.description(
              'If the expand option `approvers` is used, returns a list containing the approvers for this version.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that the version is archived. Optional when creating or updating a version.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the version. Optional when creating or updating a version. The maximum size is 16,384 bytes.',
            ),
          ),
        ),
        driver: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Atlassian account ID of the version driver. Optional when creating or updating a version. If the expand option `driver` is used, returns the Atlassian account ID of the driver.',
            ),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n *  `driver` Returns the Atlassian account ID of the version driver.\n *  `approvers` Returns a list containing approvers for this version.\n\nOptional for create and update.',
            ),
          ),
        ),
        issuesStatusForFixVersion: v.optional(
          v.pipe(
            VersionIssuesStatusSchema,
            v.description(
              'If the expand option `issuesstatus` is used, returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        moveUnfixedIssuesTo: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
            ),
          ),
        ),
        operations: v.optional(
          v.pipe(
            v.array(SimpleLinkSchema),
            v.description(
              'If the expand option `operations` is used, returns the list of operations available for this version.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        overdue: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates that the version is overdue.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        project: v.optional(v.pipe(v.string(), v.description('Deprecated. Use `projectId`.'))),
        projectId: v.optional(
          v.pipe(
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
            v.description(
              'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
            ),
          ),
        ),
        releaseDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
            ),
          ),
        ),
        released: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
            ),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL of the version.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
            ),
          ),
        ),
        userReleaseDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        userStartDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3VersionId: t.procedure
    .input(
      v.object({
        id: v.string(),
        moveFixIssuesTo: v.optional(v.string()),
        moveAffectedIssuesTo: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionIdMergetoMoveIssuesTo: t.procedure
    .input(v.object({ id: v.string(), moveIssuesTo: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdMove: t.procedure
    .input(
      v.object({
        id: v.string(),
        after: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
            ),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.picklist(['Earlier', 'Later', 'First', 'Last']),
            v.description(
              'An absolute position in which to place the moved version. Cannot be used with `after`.',
            ),
          ),
        ),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdRelatedIssueCounts: t.procedure
    .input(v.object({ id: v.string() }))
    .output(VersionIssueCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdRelatedwork: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(VersionRelatedWorkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionIdRelatedwork: t.procedure
    .input(
      v.object({
        id: v.string(),
        category: v.pipe(v.string(), v.description('The category of the related work')),
        issueId: v.optional(
          v.pipe(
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
            v.description(
              'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        relatedWorkId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the related work'))),
        url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
            ),
          ),
        ),
      }),
    )
    .output(VersionRelatedWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdRelatedwork: t.procedure
    .input(
      v.object({
        id: v.string(),
        category: v.pipe(v.string(), v.description('The category of the related work')),
        issueId: v.optional(
          v.pipe(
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
            v.description(
              'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        relatedWorkId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the related work'))),
        url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
            ),
          ),
        ),
      }),
    )
    .output(VersionRelatedWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdRemoveAndSwap: t.procedure
    .input(
      v.object({
        id: v.string(),
        customFieldReplacementList: v.optional(
          v.pipe(
            v.array(CustomFieldReplacementSchema),
            v.description(
              'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
            ),
          ),
        ),
        moveAffectedIssuesTo: v.optional(
          v.pipe(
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
            v.description(
              'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
            ),
          ),
        ),
        moveFixIssuesTo: v.optional(
          v.pipe(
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
            v.description(
              'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdUnresolvedIssueCount: t.procedure
    .input(v.object({ id: v.string() }))
    .output(VersionUnresolvedIssuesCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3VersionVersionIdRelatedworkRelatedWorkId: t.procedure
    .input(v.object({ versionId: v.string(), relatedWorkId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Webhook: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .output(PageBeanWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Webhook: t.procedure
    .input(WebhookRegistrationDetailsSchema)
    .output(ContainerForRegisteredWebhooksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Webhook: t.procedure.input(ContainerForWebhookIDsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3WebhookFailed: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          after: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    )
    .output(FailedWebhooksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WebhookRefresh: t.procedure
    .input(ContainerForWebhookIDsSchema)
    .output(WebhooksExpirationDateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowHistory: t.procedure
    .input(WorkflowHistoryReadRequestSchema)
    .output(WorkflowHistoryReadResponseDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowHistoryList: t.procedure
    .input(
      v.partial(
        v.object({
          expand: v.string(),
          workflowId: v.pipe(
            v.string(),
            v.description('The id of the workflow to read the history for.'),
          ),
        }),
      ),
    )
    .output(WorkflowHistoryListResponseDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowRuleConfig: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(50),
          ),
          10,
        ),
        types: v.pipe(
          v.array(v.picklist(['postfunction', 'condition', 'validator'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        keys: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        workflowNames: v.optional(
          v.pipe(
            v.array(v.optional(v.pipe(v.string(), v.maxCodePoints(50)), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        withTags: v.optional(
          v.pipe(
            v.array(v.optional(v.pipe(v.string(), v.maxCodePoints(20)), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        draft: v.optional(v.boolean()),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanWorkflowTransitionRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowRuleConfig: t.procedure
    .input(WorkflowTransitionRulesUpdateSchema)
    .output(WorkflowTransitionRulesUpdateErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowRuleConfigDelete: t.procedure
    .input(WorkflowsWithTransitionRulesDetailsSchema)
    .output(WorkflowTransitionRulesUpdateErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowSearch: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
        workflowName: v.optional(
          v.pipe(
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string()),
        queryString: v.optional(v.string()),
        orderBy: v.optional(
          v.picklist([
            'name',
            '-name',
            '+name',
            'created',
            '-created',
            '+created',
            'updated',
            '+updated',
            '-updated',
          ]),
        ),
        isActive: v.optional(v.boolean()),
      }),
    )
    .output(PageBeanWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowEntityId: t.procedure
    .input(v.object({ entityId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdProjectProjectIdIssueTypeUsages: t.procedure
    .input(
      v.object({
        workflowId: v.string(),
        projectId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(WorkflowProjectIssueTypeUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdProjectUsages: t.procedure
    .input(
      v.object({
        workflowId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(WorkflowProjectUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdWorkflowSchemes: t.procedure
    .input(
      v.object({
        workflowId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(WorkflowSchemeUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Workflows: t.procedure
    .input(WorkflowReadRequestSchema)
    .output(WorkflowReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowsCapabilities: t.procedure
    .input(
      v.partial(
        v.object({ workflowId: v.string(), projectId: v.string(), issueTypeId: v.string() }),
      ),
    )
    .output(WorkflowCapabilitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsCopy: t.procedure
    .input(WorkflowCopyRequestSchema)
    .output(WorkflowCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsCreate: t.procedure
    .input(WorkflowCreateRequestSchema)
    .output(WorkflowCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsCreateValidation: t.procedure
    .input(WorkflowCreateValidateRequestSchema)
    .output(WorkflowValidationErrorListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowsDefaultEditor: t.procedure
    .output(DefaultWorkflowEditorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsPreview: t.procedure
    .input(WorkflowPreviewRequestSchema)
    .output(WorkflowPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          startAt: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          maxResults: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          expand: v.string(),
          queryString: v.string(),
          orderBy: v.string(),
          scope: v.string(),
          isActive: v.boolean(),
          projectId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    )
    .output(WorkflowSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsUpdate: t.procedure
    .input(WorkflowUpdateRequestSchema)
    .output(WorkflowUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsUpdateValidation: t.procedure
    .input(WorkflowUpdateValidateRequestBeanSchema)
    .output(WorkflowValidationErrorListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Workflowscheme: t.procedure
    .input(
      v.object({
        startAt: v.optional(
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
          0n,
        ),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(PageBeanWorkflowSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Workflowscheme: t.procedure
    .input(WorkflowSchemeSchema)
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeProject: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.array(
            v.pipe(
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
              v.metadata({ examples: [10010] }),
            ),
          ),
          v.minLength(1),
          v.maxLength(100),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(ContainerOfWorkflowSchemeAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeProject: t.procedure
    .input(WorkflowSchemeProjectAssociationSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeProjectSwitch: t.procedure
    .input(WorkflowSchemeProjectSwitchBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeRead: t.procedure
    .input(WorkflowSchemeReadRequestSchema)
    .output(v.array(WorkflowSchemeReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeUpdate: t.procedure
    .input(WorkflowSchemeUpdateRequestSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeUpdateMappings: t.procedure
    .input(WorkflowSchemeUpdateRequiredMappingsRequestSchema)
    .output(WorkflowSchemeUpdateRequiredMappingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        returnDraftIfExists: v.optional(v.boolean(), false),
      }),
    )
    .output(WorkflowSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        defaultWorkflow: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the workflow scheme.')),
        ),
        draft: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the workflow scheme is a draft or not.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        issueTypeMappings: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
            ),
          ),
        ),
        issueTypes: v.optional(
          v.pipe(
            v.record(v.string(), IssueTypeDetailsSchema),
            v.description('The issue types available in Jira.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastModified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastModifiedUser: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
            ),
          ),
        ),
        originalDefaultWorkflow: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        originalIssueTypeMappings: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.metadata({ readOnly: true }))),
            v.description(
              'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        self: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
            ),
          ),
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeIdCreatedraft: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDefault: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        returnDraftIfExists: v.optional(v.boolean(), false),
      }),
    )
    .output(DefaultWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDefault: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
            ),
          ),
        ),
        workflow: v.pipe(
          v.string(),
          v.description('The name of the workflow to set as the default workflow.'),
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDefault: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        updateDraftIfNeeded: v.optional(v.boolean()),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraft: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraft: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        defaultWorkflow: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the workflow scheme.')),
        ),
        draft: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the workflow scheme is a draft or not.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        issueTypeMappings: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
            ),
          ),
        ),
        issueTypes: v.optional(
          v.pipe(
            v.record(v.string(), IssueTypeDetailsSchema),
            v.description('The issue types available in Jira.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastModified: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastModifiedUser: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
            ),
          ),
        ),
        originalDefaultWorkflow: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        originalIssueTypeMappings: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.metadata({ readOnly: true }))),
            v.description(
              'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        self: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
            ),
          ),
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraft: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftDefault: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(DefaultWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftDefault: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
            ),
          ),
        ),
        workflow: v.pipe(
          v.string(),
          v.description('The name of the workflow to set as the default workflow.'),
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftDefault: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    )
    .output(IssueTypeWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
            ),
          ),
        ),
        workflow: v.optional(v.pipe(v.string(), v.description('The name of the workflow.'))),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeIdDraftPublish: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        validateOnly: v.optional(v.boolean(), false),
        statusMappings: v.optional(
          v.pipe(
            v.pipe(
              v.array(StatusMappingSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Mappings of statuses to new statuses for issue types.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.optional(v.string()),
      }),
    )
    .output(IssueTypesWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.string(),
        defaultMapping: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the workflow is the default workflow for the workflow scheme.'),
          ),
        ),
        issueTypes: v.optional(
          v.pipe(v.array(v.string()), v.description('The list of issue type IDs.')),
        ),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
            ),
          ),
        ),
        workflow: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the workflow. Optional if updating the workflow-issue types mapping.',
            ),
          ),
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
        returnDraftIfExists: v.optional(v.boolean(), false),
      }),
    )
    .output(IssueTypeWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
            ),
          ),
        ),
        workflow: v.optional(v.pipe(v.string(), v.description('The name of the workflow.'))),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
        updateDraftIfNeeded: v.optional(v.boolean(), false),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdWorkflow: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.optional(v.string()),
        returnDraftIfExists: v.optional(v.boolean(), false),
      }),
    )
    .output(IssueTypesWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdWorkflow: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.string(),
        defaultMapping: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the workflow is the default workflow for the workflow scheme.'),
          ),
        ),
        issueTypes: v.optional(
          v.pipe(v.array(v.string()), v.description('The list of issue type IDs.')),
        ),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
            ),
          ),
        ),
        workflow: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the workflow. Optional if updating the workflow-issue types mapping.',
            ),
          ),
        ),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdWorkflow: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.string(),
        updateDraftIfNeeded: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeWorkflowSchemeIdProjectUsages: t.procedure
    .input(
      v.object({
        workflowSchemeId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(WorkflowSchemeProjectUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorklogDeleted: t.procedure
    .input(
      v.object({
        since: v.optional(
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
          0n,
        ),
      }),
    )
    .output(ChangedWorklogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorklogList: t.procedure
    .input(
      v.object({
        expand: v.optional(v.string(), ''),
        ids: v.pipe(
          v.pipe(
            v.array(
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('A list of worklog IDs.'),
        ),
      }),
    )
    .output(v.array(WorklogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorklogUpdated: t.procedure
    .input(
      v.object({
        since: v.optional(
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
          0n,
        ),
        expand: v.optional(v.string(), ''),
      }),
    )
    .output(ChangedWorklogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AddonsAddonKeyProperties: t.procedure
    .input(v.object({ addonKey: v.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(v.object({ addonKey: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(v.object({ addonKey: v.string(), propertyKey: v.string(), body: v.any() }))
    .output(OperationMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(v.object({ addonKey: v.string(), propertyKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AppModuleDynamic: t.procedure.output(ConnectModulesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestAtlassianConnect1AppModuleDynamic: t.procedure
    .input(ConnectModulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestAtlassianConnect1AppModuleDynamic: t.procedure
    .input(v.partial(v.object({ moduleKey: v.array(v.string()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1MigrationField: t.procedure
    .input(ConnectCustomFieldValuesSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1MigrationPropertiesEntityType: t.procedure
    .input(
      v.object({
        entityType: v.picklist([
          'IssueProperty',
          'CommentProperty',
          'DashboardItemProperty',
          'IssueTypeProperty',
          'ProjectProperty',
          'UserProperty',
          'WorklogProperty',
          'BoardProperty',
          'SprintProperty',
        ]),
        body: v.pipe(v.array(EntityPropertyDetailsSchema), v.minLength(1), v.maxLength(50)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestAtlassianConnect1MigrationWorkflowRuleSearch: t.procedure
    .input(WorkflowRulesSearchSchema)
    .output(WorkflowRulesSearchDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTask: t.procedure
    .input(v.object({ connectKey: v.string(), jiraIssueFieldsKey: v.string() }))
    .output(TaskProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTask: t.procedure
    .input(
      v.object({
        connectKey: v.string(),
        jiraIssueFieldsKey: v.string(),
        retriggerCompletedMigration: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1ServiceRegistry: t.procedure
    .input(v.object({ serviceIds: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(20)) }))
    .output(v.array(ServiceRegistrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestForge1AppProperties: t.procedure
    .output(
      v.partial(
        v.object({ keys: v.array(v.partial(v.object({ key: v.string(), self: v.string() }))) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestForge1AppPropertiesPropertyKey: t.procedure
    .input(v.object({ propertyKey: v.string() }))
    .output(v.partial(v.object({ key: v.string(), value: v.any() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestForge1AppPropertiesPropertyKey: t.procedure
    .input(v.object({ propertyKey: v.string(), body: v.any() }))
    .output(OperationMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestForge1AppPropertiesPropertyKey: t.procedure
    .input(v.object({ propertyKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestInternalApiLatestWorklogBulk: t.procedure
    .input(BulkWorklogKeyRequestBeanSchema)
    .output(BulkWorklogKeyResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
