import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AppFieldContextConfigurationList: t.procedure
    .input(
      z.object({
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        fieldContextId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        issueId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        projectKeyOrId: z.string().exactOptional(),
        issueTypeId: z.string().exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
        fieldIdsOrKeys: z
          .array(z.string())
          .min(1)
          .meta({
            description:
              'List of IDs or keys of the custom fields. It can be a mix of IDs and keys in the same query.',
          }),
      }),
    )
    .output(PageBeanBulkContextualConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AppFieldValue: t.procedure
    .input(
      z.object({
        generateChangelog: z.boolean().default(true).exactOptional(),
        generateAppEvents: z.boolean().default(true).exactOptional(),
        updates: z.array(MultipleCustomFieldValuesUpdateSchema).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AppFieldFieldIdOrKeyContextConfiguration: t.procedure
    .input(
      z.object({
        fieldIdOrKey: z.string(),
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        fieldContextId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        issueId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        projectKeyOrId: z.string().exactOptional(),
        issueTypeId: z.string().exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
      }),
    )
    .output(PageBeanContextualConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AppFieldFieldIdOrKeyContextConfiguration: t.procedure
    .input(
      z.object({
        fieldIdOrKey: z.string(),
        configurations: z
          .array(ContextualConfigurationSchema)
          .min(1)
          .max(1000)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The list of custom field configuration details.' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AppFieldFieldIdOrKeyValue: t.procedure
    .input(
      z.object({
        fieldIdOrKey: z.string(),
        generateChangelog: z.boolean().default(true).exactOptional(),
        generateAppEvents: z.boolean().default(true).exactOptional(),
        updates: z
          .array(CustomFieldValueUpdateSchema)
          .meta({ description: 'The list of custom field update details.' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ApplicationProperties: t.procedure
    .input(
      z.object({
        key: z.string().exactOptional(),
        permissionLevel: z.string().exactOptional(),
        keyFilter: z.string().exactOptional(),
      }),
    )
    .output(z.array(ApplicationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ApplicationPropertiesAdvancedSettings: t.procedure
    .output(z.array(ApplicationPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ApplicationPropertiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        value: z.string().meta({ description: 'The new value.' }).exactOptional(),
      }),
    )
    .output(ApplicationPropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Applicationrole: t.procedure.output(z.array(ApplicationRoleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ApplicationroleKey: t.procedure
    .input(z.object({ key: z.string().meta({ examples: ['jira-software'] }) }))
    .output(ApplicationRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentContentId: t.procedure
    .input(z.object({ id: z.string(), redirect: z.boolean().default(true).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentMeta: t.procedure.output(AttachmentSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3AttachmentThumbnailId: t.procedure
    .input(
      z.object({
        id: z.string(),
        redirect: z.boolean().default(true).exactOptional(),
        fallbackToDefault: z.boolean().default(true).exactOptional(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AttachmentMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3AttachmentId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3AttachmentIdExpandHuman: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AttachmentArchiveMetadataReadableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentIdExpandRaw: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AttachmentArchiveImplSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AuditingRecord: t.procedure
    .input(
      z.object({
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(1000).exactOptional(),
        filter: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(AuditRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AvatarTypeSystem: t.procedure
    .input(
      z.object({
        type: z.enum(['issuetype', 'project', 'user', 'priority']).meta({ examples: ['project'] }),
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
      z.object({
        issueIdsOrKeys: z.string(),
        searchText: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        startingAfter: z.string().exactOptional(),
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
      z.object({
        issueIdsOrKeys: z.string(),
        endingBefore: z.string().exactOptional(),
        startingAfter: z.string().exactOptional(),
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
    .input(z.object({ taskId: z.string() }))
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
      z.object({
        status: z
          .array(
            z
              .enum(['PUBLISHED', 'ARCHIVED', 'DRAFT'])
              .meta({ description: 'The status of the project classification.' }),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        orderBy: z.enum(['rank', '-rank', '+rank']).exactOptional(),
      }),
    )
    .output(DataClassificationLevelsBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3CommentList: t.procedure
    .input(
      z.object({
        expand: z.string().exactOptional(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The list of comment IDs. A maximum of 1000 IDs can be specified.',
          }),
      }),
    )
    .output(PageBeanCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CommentCommentIdProperties: t.procedure
    .input(z.object({ commentId: z.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(z.object({ commentId: z.string(), propertyKey: z.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(z.object({ commentId: z.string(), propertyKey: z.string(), body: z.any() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(z.object({ commentId: z.string(), propertyKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Component: t.procedure
    .input(
      z.object({
        projectIdsOrKeys: z.array(z.string()).exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        orderBy: z
          .enum(['description', '-description', '+description', 'name', '-name', '+name'])
          .exactOptional(),
        query: z.string().exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(ProjectComponentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ComponentId: t.procedure
    .input(
      z.object({
        id: z.string(),
        ari: z
          .string()
          .meta({
            description:
              "Compass component's ID. Can't be updated. Not required for creating a Project Component.",
            readOnly: true,
          })
          .exactOptional(),
        assignee: UserSchema.meta({
          description:
            'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
          readOnly: true,
        }).exactOptional(),
        assigneeType: z
          .enum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'])
          .meta({
            description:
              'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The description for the component. Optional when creating or updating a component.',
          })
          .exactOptional(),
        isAssigneeTypeValid: z
          .boolean()
          .meta({
            description:
              'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
            readOnly: true,
          })
          .exactOptional(),
        lead: UserSchema.meta({
          description: "The user details for the component's lead user.",
          readOnly: true,
        }).exactOptional(),
        leadAccountId: z
          .string()
          .max(128)
          .meta({
            description:
              "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
            writeOnly: true,
          })
          .exactOptional(),
        leadUserName: z
          .string()
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string().meta({ readOnly: true }))
          .meta({
            description:
              "Compass component's metadata. Can't be updated. Not required for creating a Project Component.",
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
          })
          .exactOptional(),
        project: z
          .string()
          .meta({
            description:
              "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
          })
          .exactOptional(),
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The ID of the project the component is assigned to.',
            readOnly: true,
          })
          .exactOptional(),
        realAssignee: UserSchema.meta({
          description:
            'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
          readOnly: true,
        }).exactOptional(),
        realAssigneeType: z
          .enum(['PROJECT_DEFAULT', 'COMPONENT_LEAD', 'PROJECT_LEAD', 'UNASSIGNED'])
          .meta({
            description:
              'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the component.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(ProjectComponentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ComponentId: t.procedure
    .input(z.object({ id: z.string(), moveIssuesTo: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ComponentIdRelatedIssueCounts: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ComponentIssuesCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemes: t.procedure
    .input(
      z.object({
        projectId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().max(100).default(50).exactOptional(),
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
    .input(z.record(z.string(), z.array(UpdateFieldAssociationsRequestItemSchema)))
    .output(FieldSchemeToFieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesFields: t.procedure
    .input(z.record(z.string(), RemoveFieldAssociationsRequestItemSchema))
    .output(MinimalFieldSchemeToFieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesFieldsParameters: t.procedure
    .input(z.record(z.string(), z.array(UpdateFieldSchemeParametersRequestSchema)))
    .output(UpdateFieldSchemeParametersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesFieldsParameters: t.procedure
    .input(z.record(z.string(), z.array(ParameterRemovalDetailsSchema)))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesProjects: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().max(100).default(50).exactOptional(),
        projectId: z.array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        ),
      }),
    )
    .output(PageBean2GetProjectsWithFieldSchemesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesProjects: t.procedure
    .input(z.record(z.string(), FieldSchemeToProjectsRequestSchema))
    .output(FieldSchemeToProjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GetFieldAssociationSchemeByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        description: z
          .string()
          .meta({ description: 'The description value to update' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name value to update' }).exactOptional(),
      }),
    )
    .output(UpdateFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DeleteFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ConfigFieldschemesIdClone: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        description: z
          .string()
          .meta({ description: 'Description of the scheme to be created' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the scheme to be created' }),
      }),
    )
    .output(CreateFieldAssociationSchemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdFields: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().max(100).default(50).exactOptional(),
        fieldId: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PageBean2FieldAssociationSchemeFieldSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdFieldsFieldIdParameters: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fieldId: z.string(),
      }),
    )
    .output(GetFieldAssociationParametersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdProjects: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().max(100).default(50).exactOptional(),
        projectId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'Filters results to projects whose name, key or id contains the query, ignoring case.',
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigurationTimetrackingList: t.procedure
    .output(z.array(TimeTrackingProviderSchema))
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
    .input(z.object({ id: z.string() }))
    .output(CustomFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Dashboard: t.procedure
    .input(
      z.object({
        filter: z.enum(['my', 'favourite']).exactOptional(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(20).exactOptional(),
      }),
    )
    .output(PageOfDashboardsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Dashboard: t.procedure
    .input(
      z.object({
        extendAdminPermissions: z.boolean().default(false).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the dashboard.' })
          .exactOptional(),
        editPermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The edit permissions for the dashboard.' }),
        name: z.string().meta({ description: 'The name of the dashboard.' }),
        sharePermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The share permissions for the dashboard.' }),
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
      z.object({
        dashboardName: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        owner: z.string().exactOptional(),
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .default('name')
          .exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        status: z.enum(['active', 'archived', 'deleted']).default('active').exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(PageBeanDashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdGadget: t.procedure
    .input(
      z.object({
        dashboardId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        moduleKey: z.array(z.string().default('')).exactOptional(),
        uri: z.array(z.string().default('')).exactOptional(),
        gadgetId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .output(DashboardGadgetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3DashboardDashboardIdGadget: t.procedure
    .input(
      z.object({
        dashboardId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        color: z
          .string()
          .meta({
            description:
              'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
            writeOnly: true,
          })
          .exactOptional(),
        ignoreUriAndModuleKeyValidation: z
          .boolean()
          .meta({
            description:
              "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
            writeOnly: true,
          })
          .exactOptional(),
        moduleKey: z
          .string()
          .meta({
            description: "The module key of the gadget type. Can't be provided with `uri`.",
            writeOnly: true,
          })
          .exactOptional(),
        position: DashboardGadgetPositionSchema.meta({
          description:
            'The position of the gadget. When the gadget is placed into the position, other gadgets in the same column are moved down to accommodate it.',
        }).exactOptional(),
        title: z
          .string()
          .meta({ description: 'The title of the gadget.', writeOnly: true })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description: "The URI of the gadget type. Can't be provided with `moduleKey`.",
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(DashboardGadgetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardDashboardIdGadgetGadgetId: t.procedure
    .input(
      z.object({
        dashboardId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        gadgetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        color: z
          .string()
          .meta({
            description:
              'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
            writeOnly: true,
          })
          .exactOptional(),
        position: DashboardGadgetPositionSchema.meta({
          description: 'The position of the gadget.',
        }).exactOptional(),
        title: z
          .string()
          .meta({ description: 'The title of the gadget.', writeOnly: true })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardDashboardIdGadgetGadgetId: t.procedure
    .input(
      z.object({
        dashboardId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        gadgetId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdItemsItemIdProperties: t.procedure
    .input(z.object({ dashboardId: z.string(), itemId: z.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(z.object({ dashboardId: z.string(), itemId: z.string(), propertyKey: z.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(
      z.object({
        dashboardId: z.string(),
        itemId: z.string(),
        propertyKey: z.string(),
        body: z.any(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(z.object({ dashboardId: z.string(), itemId: z.string(), propertyKey: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DashboardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardId: t.procedure
    .input(
      z.object({
        id: z.string(),
        extendAdminPermissions: z.boolean().default(false).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the dashboard.' })
          .exactOptional(),
        editPermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The edit permissions for the dashboard.' }),
        name: z.string().meta({ description: 'The name of the dashboard.' }),
        sharePermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The share permissions for the dashboard.' }),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3DashboardIdCopy: t.procedure
    .input(
      z.object({
        id: z.string(),
        extendAdminPermissions: z.boolean().default(false).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the dashboard.' })
          .exactOptional(),
        editPermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The edit permissions for the dashboard.' }),
        name: z.string().meta({ description: 'The name of the dashboard.' }),
        sharePermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The share permissions for the dashboard.' }),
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
      z.object({
        ids: z
          .string()
          .meta({
            description:
              'A list of up to 50 project identifiers. This parameter accepts a comma-separated list.',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectDataPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Events: t.procedure.output(z.array(IssueEventSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3ExpressionAnalyse: t.procedure
    .input(
      z.object({
        check: z.enum(['syntax', 'type', 'complexity']).default('syntax').exactOptional(),
        contextVariables: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description:
                  'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
              }),
          )
          .meta({
            description:
              'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
          })
          .exactOptional(),
        expressions: z
          .array(
            z
              .string()
              .meta({
                description: 'The list of Jira expressions to analyse.',
                examples: ["issues.map(issue => issue.properties['property_key'])"],
              }),
          )
          .meta({
            description: 'The list of Jira expressions to analyse.',
            examples: ["issues.map(issue => issue.properties['property_key'])"],
          }),
      }),
    )
    .output(JiraExpressionsAnalysisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ExpressionEval: t.procedure
    .input(
      z.object({
        expand: z.string().exactOptional(),
        context: JiraExpressionEvalContextBeanSchema.meta({
          description: 'The context in which the Jira expression is evaluated.',
        }).exactOptional(),
        expression: z
          .string()
          .meta({
            description: 'The Jira expression to evaluate.',
            examples: [
              '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
            ],
          }),
      }),
    )
    .output(JiraExpressionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ExpressionEvaluate: t.procedure
    .input(
      z.object({
        expand: z.string().exactOptional(),
        context: JiraExpressionEvaluateContextBeanSchema.meta({
          description: 'The context in which the Jira expression is evaluated.',
        }).exactOptional(),
        expression: z
          .string()
          .meta({
            description: 'The Jira expression to evaluate.',
            examples: [
              '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
            ],
          }),
      }),
    )
    .output(JExpEvaluateJiraExpressionResultBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Field: t.procedure.output(z.array(FieldDetailsSchema)).query(() => {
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
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldAssociation: t.procedure
    .input(FieldAssociationsRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldSearch: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        type: z.array(z.enum(['custom', 'system'])).exactOptional(),
        id: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        query: z.string().exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .exactOptional(),
        expand: z.string().exactOptional(),
        projectIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(PageBeanFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldSearchTrashed: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        id: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        query: z.string().exactOptional(),
        expand: z
          .enum([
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
          ])
          .exactOptional(),
        orderBy: z.string().exactOptional(),
      }),
    )
    .output(PageBeanFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldId: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        description: z
          .string()
          .meta({
            description:
              'The description of the custom field. The maximum length is 40000 characters.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
          })
          .exactOptional(),
        searcherKey: z
          .enum([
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
          ])
          .meta({
            description:
              'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdAssociationProject: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageBeanFieldProjectAssociationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContext: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        isAnyIssueType: z.boolean().exactOptional(),
        isGlobalContext: z.boolean().exactOptional(),
        contextId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageBeanCustomFieldContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContext: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        description: z
          .string()
          .meta({ description: 'The description of the context.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID of the context.', readOnly: true })
          .exactOptional(),
        issueTypeIds: z
          .array(z.string())
          .meta({
            description:
              'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the context.' }),
        projectIds: z
          .array(z.string())
          .meta({
            description:
              'The list of project IDs associated with the context. If the list is empty, the context is global.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateCustomFieldContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextDefaultValue: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageBeanCustomFieldContextDefaultValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextDefaultValue: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        defaultValues: z.array(CustomFieldContextDefaultValueSchema).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextDefaultValues: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        issueTypeId: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageBeanContextDefaultValuesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextDefaultValues: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contexts: z
          .array(ContextDefaultValueUpdateSchema)
          .meta({ description: 'The contexts to update.' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextIssuetypemapping: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageBeanIssueTypeToContextMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextMapping: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        mappings: z
          .array(ProjectIssueTypeMappingSchema)
          .meta({ description: 'The project and issue type mappings.', writeOnly: true }),
      }),
    )
    .output(PageBeanContextForProjectAndIssueTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextProjectmapping: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageBeanCustomFieldContextProjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextId: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        description: z
          .string()
          .meta({
            description:
              'The description of the custom field context. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextId: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdIssuetype: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        isAnyIssueType: z
          .boolean()
          .meta({
            description:
              'Whether to replace applicability with all issue types. Mutually exclusive with specific issueTypeIds. Defaults to false.',
          })
          .exactOptional(),
        issueTypeIds: z
          .array(
            z
              .string()
              .nullable()
              .meta({
                description: 'The issue type IDs to add. Optional when isAnyIssueType is true.',
              }),
          )
          .nullable()
          .meta({ description: 'The issue type IDs to add. Optional when isAnyIssueType is true.' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdIssuetypeRemove: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueTypeIds: z
          .array(z.string().meta({ writeOnly: true }))
          .meta({ description: 'The list of issue type IDs.', writeOnly: true }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        optionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        query: z.string().exactOptional(),
        onlyOptions: z.boolean().default(false).exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
      }),
    )
    .output(PageBeanCustomFieldContextOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        options: z
          .array(CustomFieldOptionUpdateSchema)
          .meta({ description: 'Details of the options to update.' })
          .exactOptional(),
      }),
    )
    .output(CustomFieldUpdatedContextOptionsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        options: z
          .array(CustomFieldOptionCreateSchema)
          .meta({ description: 'Details of options to create.' })
          .exactOptional(),
      }),
    )
    .output(CustomFieldCreatedContextOptionsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdOptionMove: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        after: z
          .string()
          .meta({
            description:
              "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
            writeOnly: true,
          })
          .exactOptional(),
        customFieldOptionIds: z
          .array(z.string().meta({ writeOnly: true }))
          .meta({
            description:
              'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
            writeOnly: true,
          }),
        position: z
          .enum(['First', 'Last'])
          .meta({
            description:
              "The position the custom field options should be moved to. Required if `after` isn't provided.",
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionId: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        optionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdIssue: t.procedure
    .input(
      z.object({
        replaceWith: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        jql: z.string().exactOptional(),
        fieldId: z.string(),
        optionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdProject: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        projectIds: z
          .array(z.string().meta({ writeOnly: true }))
          .meta({ description: 'The IDs of projects.', writeOnly: true }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdProjectRemove: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        contextId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        projectIds: z
          .array(z.string().meta({ writeOnly: true }))
          .meta({ description: 'The IDs of projects.', writeOnly: true }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContexts: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(20).exactOptional(),
      }),
    )
    .output(PageBeanContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdScreens: t.procedure
    .input(
      z.object({
        fieldId: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(PageBeanScreenWithTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOption: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        fieldKey: z.string(),
      }),
    )
    .output(PageBeanIssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldKeyOption: t.procedure
    .input(
      z.object({
        fieldKey: z.string(),
        config: IssueFieldOptionConfigurationSchema.exactOptional(),
        properties: z
          .record(z.string(), z.any())
          .meta({
            description:
              'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
          })
          .exactOptional(),
        value: z.string().meta({ description: "The option's name, which is displayed in Jira." }),
      }),
    )
    .output(IssueFieldOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionSuggestionsEdit: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fieldKey: z.string(),
      }),
    )
    .output(PageBeanIssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionSuggestionsSearch: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fieldKey: z.string(),
      }),
    )
    .output(PageBeanIssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      z.object({
        fieldKey: z.string(),
        optionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(IssueFieldOptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      z.object({
        fieldKey: z.string(),
        optionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        config: IssueFieldOptionConfigurationSchema.exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The unique identifier for the option. This is only unique within the select field's set of options.",
          }),
        properties: z
          .record(z.string(), z.any())
          .meta({
            description:
              'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
          })
          .exactOptional(),
        value: z.string().meta({ description: "The option's name, which is displayed in Jira." }),
      }),
    )
    .output(IssueFieldOptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      z.object({
        fieldKey: z.string(),
        optionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldKeyOptionOptionIdIssue: t.procedure
    .input(
      z.object({
        replaceWith: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        jql: z.string().exactOptional(),
        overrideScreenSecurity: z.boolean().default(false).exactOptional(),
        overrideEditableFlag: z.boolean().default(false).exactOptional(),
        fieldKey: z.string(),
        optionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestApi3FieldIdRestore: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldIdTrash: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Fieldconfiguration: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        isDefault: z.boolean().default(false).exactOptional(),
        query: z.string().default('').exactOptional(),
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
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        description: z
          .string()
          .max(255)
          .meta({ description: 'The description of the field configuration.', writeOnly: true })
          .exactOptional(),
        name: z
          .string()
          .max(255)
          .meta({
            description: 'The name of the field configuration. Must be unique.',
            writeOnly: true,
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldconfigurationId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationIdFields: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageBeanFieldConfigurationItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationIdFields: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        fieldConfigurationItems: z
          .array(FieldConfigurationItemSchema)
          .meta({ description: 'Details of fields in a field configuration.', writeOnly: true }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Fieldconfigurationscheme: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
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
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        fieldConfigurationSchemeId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [10020] }),
          )
          .min(1)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(PageBeanFieldConfigurationIssueTypeItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationschemeProject: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        projectId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(PageBeanFieldConfigurationSchemeProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeProject: t.procedure
    .input(FieldConfigurationSchemeProjectAssociationSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        description: z
          .string()
          .max(1024)
          .meta({
            description: 'The description of the field configuration scheme.',
            writeOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .max(255)
          .meta({
            description: 'The name of the field configuration scheme. The name must be unique.',
            writeOnly: true,
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldconfigurationschemeId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeIdMapping: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        mappings: z
          .array(FieldConfigurationToIssueTypeMappingSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Field configuration to issue type mappings.', writeOnly: true }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldconfigurationschemeIdMappingDelete: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueTypeIds: z
          .array(z.string())
          .meta({
            description:
              'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Filter: t.procedure
    .input(
      z.object({
        expand: z.string().exactOptional(),
        overrideSharePermissions: z.boolean().default(false).exactOptional(),
        approximateLastUsed: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the filter.' })
          .exactOptional(),
        editPermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The groups and projects that can edit the filter.' })
          .exactOptional(),
        favourite: z
          .boolean()
          .meta({ description: 'Whether the filter is selected as a favorite.' })
          .exactOptional(),
        favouritedCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The count of how many users have selected this filter as a favorite, including the filter owner.',
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The unique identifier for the filter.', readOnly: true })
          .exactOptional(),
        jql: z
          .string()
          .meta({
            description:
              'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the filter. Must be unique.' }),
        owner: UserSchema.meta({
          description:
            'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
          readOnly: true,
        }).exactOptional(),
        searchUrl: z
          .url()
          .meta({
            description:
              "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the filter.', readOnly: true })
          .exactOptional(),
        sharePermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The groups and projects that the filter is shared with.' })
          .exactOptional(),
        sharedUsers: UserListSchema.meta({
          description:
            'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
          readOnly: true,
        }).exactOptional(),
        subscriptions: FilterSubscriptionsListSchema.meta({
          description: 'A paginated list of the users that are subscribed to the filter.',
          readOnly: true,
        }).exactOptional(),
        viewUrl: z
          .url()
          .meta({
            description:
              'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
            readOnly: true,
          })
          .exactOptional(),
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(z.array(FilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterMy: t.procedure
    .input(
      z.object({
        expand: z.string().exactOptional(),
        includeFavourites: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(FilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterSearch: t.procedure
    .input(
      z.object({
        filterName: z.string().exactOptional(),
        accountId: z.string().min(0).max(128).exactOptional(),
        owner: z.string().exactOptional(),
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .default('name')
          .exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        expand: z.string().exactOptional(),
        overrideSharePermissions: z.boolean().default(false).exactOptional(),
        isSubstringMatch: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PageBeanFilterDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
        overrideSharePermissions: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
        overrideSharePermissions: z.boolean().default(false).exactOptional(),
        approximateLastUsed: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the filter.' })
          .exactOptional(),
        editPermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The groups and projects that can edit the filter.' })
          .exactOptional(),
        favourite: z
          .boolean()
          .meta({ description: 'Whether the filter is selected as a favorite.' })
          .exactOptional(),
        favouritedCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The count of how many users have selected this filter as a favorite, including the filter owner.',
            readOnly: true,
          })
          .exactOptional(),
        jql: z
          .string()
          .meta({
            description:
              'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the filter. Must be unique.' }),
        owner: UserSchema.meta({
          description:
            'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
          readOnly: true,
        }).exactOptional(),
        searchUrl: z
          .url()
          .meta({
            description:
              "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
            readOnly: true,
          })
          .exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the filter.', readOnly: true })
          .exactOptional(),
        sharePermissions: z
          .array(SharePermissionSchema)
          .meta({ description: 'The groups and projects that the filter is shared with.' })
          .exactOptional(),
        sharedUsers: UserListSchema.meta({
          description:
            'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
          readOnly: true,
        }).exactOptional(),
        subscriptions: FilterSubscriptionsListSchema.meta({
          description: 'A paginated list of the users that are subscribed to the filter.',
          readOnly: true,
        }).exactOptional(),
        viewUrl: z
          .url()
          .meta({
            description:
              'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdColumns: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(ColumnItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdColumns: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        columns: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdColumns: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdFavourite: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdFavourite: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdOwner: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        accountId: z.string().meta({ description: 'The account ID of the new owner.' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdPermission: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(SharePermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FilterIdPermission: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        accountId: z
          .string()
          .meta({
            description:
              'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
          })
          .exactOptional(),
        groupId: z
          .string()
          .meta({
            description:
              'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
          })
          .exactOptional(),
        groupname: z
          .string()
          .meta({
            description:
              'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'The ID of the project to share the filter with. Set `type` to `project`.',
          })
          .exactOptional(),
        projectRoleId: z
          .string()
          .meta({
            description:
              'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
          })
          .exactOptional(),
        rights: z
          .int32()
          .meta({ description: 'The rights for the share permission.' })
          .exactOptional(),
        type: z
          .enum(['user', 'project', 'group', 'projectRole', 'global', 'authenticated'])
          .meta({
            description:
              'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
          }),
      }),
    )
    .output(z.array(SharePermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdPermissionPermissionId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        permissionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SharePermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdPermissionPermissionId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        permissionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .input(
      z.object({
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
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
      z.object({
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        swapGroup: z.string().exactOptional(),
        swapGroupId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupBulk: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        groupId: z
          .array(
            z
              .string()
              .default('')
              .meta({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ examples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] })
          .exactOptional(),
        groupName: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        accessType: z.string().exactOptional(),
        applicationKey: z.string().exactOptional(),
      }),
    )
    .output(PageBeanGroupDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupMember: t.procedure
    .input(
      z.object({
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        includeInactiveUsers: z.boolean().default(false).exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageBeanUserDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3GroupUser: t.procedure
    .input(
      z.object({
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        accountId: z
          .string()
          .max(128)
          .meta({
            description:
              'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
          })
          .exactOptional(),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3GroupUser: t.procedure
    .input(
      z.object({
        groupname: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupsPicker: t.procedure
    .input(
      z.object({
        accountId: z.string().exactOptional(),
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        excludeId: z.array(z.string()).exactOptional(),
        maxResults: z.int32().exactOptional(),
        caseInsensitive: z.boolean().default(false).exactOptional(),
        userName: z.string().exactOptional(),
      }),
    )
    .output(FoundGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Groupuserpicker: t.procedure
    .input(
      z.object({
        query: z.string(),
        maxResults: z.int32().default(50).exactOptional(),
        showAvatar: z.boolean().default(false).exactOptional(),
        fieldId: z.string().exactOptional(),
        projectId: z.array(z.string()).exactOptional(),
        issueTypeId: z.array(z.string()).exactOptional(),
        avatarSize: z
          .enum([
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
          ])
          .default('xsmall')
          .exactOptional(),
        caseInsensitive: z.boolean().default(false).exactOptional(),
        excludeConnectAddons: z.boolean().default(false).exactOptional(),
        includeAiAgents: z.boolean().default(false).exactOptional(),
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
      z.object({
        userAccountId: z.string().exactOptional(),
        nextPageToken: z.string().exactOptional(),
        maxResults: z.int32().exactOptional(),
      }),
    )
    .output(AuditPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issue: t.procedure
    .input(
      z.object({
        updateHistory: z.boolean().default(false).exactOptional(),
        preferFieldAssociatedErrors: z.boolean().default(false).exactOptional(),
        fields: z
          .record(z.string(), z.any())
          .meta({
            description:
              'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
          })
          .exactOptional(),
        historyMetadata: HistoryMetadataSchema.meta({
          description: 'Additional issue history details.',
        }).exactOptional(),
        properties: z
          .array(EntityPropertySchema)
          .meta({ description: 'Details of issue properties to be add or update.' })
          .exactOptional(),
        transition: IssueTransitionSchema.meta({
          description:
            'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
        }).exactOptional(),
        update: z
          .record(z.string(), z.array(FieldUpdateOperationSchema))
          .meta({
            description:
              'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
          })
          .exactOptional(),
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
    .output(z.string())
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
      z.object({
        projectIds: z.array(z.string()).exactOptional(),
        projectKeys: z.array(z.string()).exactOptional(),
        issuetypeIds: z.array(z.string()).exactOptional(),
        issuetypeNames: z.array(z.string()).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(IssueCreateMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypes: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().max(200).default(50).exactOptional(),
      }),
    )
    .output(PageOfCreateMetaIssueTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypesIssueTypeId: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        issueTypeId: z.string(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().max(200).default(50).exactOptional(),
      }),
    )
    .output(PageOfCreateMetaIssueTypeWithFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLimitAdfReport: t.procedure
    .input(
      z.object({
        isReturningKeys: z.boolean().default(false).exactOptional(),
        fieldType: z.array(z.string()).exactOptional(),
      }),
    )
    .output(IssueLimitReportResponseBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLimitReport: t.procedure
    .input(z.object({ isReturningKeys: z.boolean().default(false).exactOptional() }))
    .output(IssueLimitReportResponseBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuePicker: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        currentJQL: z.string().exactOptional(),
        currentIssueKey: z.string().exactOptional(),
        currentProjectId: z.string().exactOptional(),
        showSubTasks: z.boolean().exactOptional(),
        showSubTaskParent: z.boolean().exactOptional(),
      }),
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
      z.object({
        propertyKey: z.string(),
        expression: z
          .string()
          .meta({
            description:
              'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
          })
          .exactOptional(),
        filter: IssueFilterForBulkPropertySetSchema.meta({
          description: 'The bulk operation filter.',
        }).exactOptional(),
        value: z
          .any()
          .meta({
            description:
              'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuePropertiesPropertyKey: t.procedure
    .input(
      z.object({
        propertyKey: z.string(),
        currentValue: z
          .any()
          .meta({ description: 'The value of properties to perform the bulk operation on.' })
          .exactOptional(),
        entityIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'List of issues to perform the bulk delete operation on.' })
          .exactOptional(),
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
      z.object({
        issueIdOrKey: z.string(),
        fields: z.array(z.string().default('*all')).exactOptional(),
        fieldsByKeys: z.boolean().default(false).exactOptional(),
        expand: z.string().exactOptional(),
        properties: z.array(z.string().default('null')).exactOptional(),
        updateHistory: z.boolean().default(false).exactOptional(),
        failFast: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(IssueBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        notifyUsers: z.boolean().default(true).exactOptional(),
        overrideScreenSecurity: z.boolean().default(false).exactOptional(),
        overrideEditableFlag: z.boolean().default(false).exactOptional(),
        returnIssue: z.boolean().default(false).exactOptional(),
        expand: z.string().default('').exactOptional(),
        fields: z
          .record(z.string(), z.any())
          .meta({
            description:
              'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
          })
          .exactOptional(),
        historyMetadata: HistoryMetadataSchema.meta({
          description: 'Additional issue history details.',
        }).exactOptional(),
        properties: z
          .array(EntityPropertySchema)
          .meta({ description: 'Details of issue properties to be add or update.' })
          .exactOptional(),
        transition: IssueTransitionSchema.meta({
          description:
            'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
        }).exactOptional(),
        update: z
          .record(z.string(), z.array(FieldUpdateOperationSchema))
          .meta({
            description:
              'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        deleteSubtasks: z.enum(['true', 'false']).default('false').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyAssignee: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        accountId: z
          .string()
          .max(128)
          .meta({
            description:
              'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
          })
          .exactOptional(),
        accountType: z
          .enum(['atlassian', 'app', 'customer', 'unknown'])
          .meta({
            description:
              'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
            readOnly: true,
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Whether the user is active.', readOnly: true })
          .exactOptional(),
        appType: z
          .string()
          .meta({
            description:
              "The app type of the user account when accountType is 'app'. Can take the following values:\n\n *  `service` Service Account\n *  `agent` Rovo Agent Account\n *  `unknown` Unknown app type",
            readOnly: true,
          })
          .exactOptional(),
        applicationRoles: SimpleListWrapperApplicationRoleSchema.meta({
          description: 'The application roles the user is assigned to.',
          readOnly: true,
        }).exactOptional(),
        avatarUrls: AvatarUrlsBeanSchema.meta({
          description: 'The avatars of the user.',
          readOnly: true,
        }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
            readOnly: true,
          })
          .exactOptional(),
        emailAddress: z
          .string()
          .meta({
            description:
              'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
            readOnly: true,
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description: 'Expand options that include additional user details in the response.',
            readOnly: true,
          })
          .exactOptional(),
        groups: SimpleListWrapperGroupNameSchema.meta({
          description: 'The groups that the user belongs to.',
          readOnly: true,
        }).exactOptional(),
        guest: z
          .boolean()
          .meta({ description: 'Whether the user is a guest.', readOnly: true })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
          })
          .exactOptional(),
        self: z.url().meta({ description: 'The URL of the user.', readOnly: true }).exactOptional(),
        timeZone: z
          .string()
          .meta({
            description:
              "The time zone specified in the user's profile. If the user's time zone is not visible to the current user (due to user's profile setting), or if a time zone has not been set, the instance's default time zone will be returned.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyAttachments: t.procedure
    .input(z.object({ issueIdOrKey: z.string() }))
    .output(z.array(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyChangelog: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
      }),
    )
    .output(PageBeanChangelogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyChangelogList: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        changelogIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The list of changelog IDs.' }),
      }),
    )
    .output(PageOfChangelogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyComment: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
        orderBy: z.enum(['created', '-created', '+created']).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(PageOfCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyComment: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        expand: z.string().exactOptional(),
        author: UserDetailsSchema.meta({
          description: 'The ID of the user who created the comment.',
          readOnly: true,
        }).exactOptional(),
        body: z
          .any()
          .meta({
            description:
              'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time at which the comment was created.',
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID of the comment.', readOnly: true })
          .exactOptional(),
        jsdAuthorCanSeeRequest: z
          .boolean()
          .meta({
            description:
              'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
            readOnly: true,
          })
          .exactOptional(),
        jsdPublic: z
          .boolean()
          .meta({
            description:
              "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
            readOnly: true,
          })
          .exactOptional(),
        properties: z
          .array(EntityPropertySchema)
          .meta({ description: 'A list of comment properties. Optional on create and update.' })
          .exactOptional(),
        renderedBody: z
          .string()
          .meta({ description: 'The rendered version of the comment.', readOnly: true })
          .exactOptional(),
        self: z
          .string()
          .meta({ description: 'The URL of the comment.', readOnly: true })
          .exactOptional(),
        updateAuthor: UserDetailsSchema.meta({
          description: 'The ID of the user who updated the comment last.',
          readOnly: true,
        }).exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time at which the comment was updated last.',
            readOnly: true,
          })
          .exactOptional(),
        visibility: VisibilitySchema.meta({
          description:
            'The group or role to which this comment is visible. Optional on create and update.',
        }).exactOptional(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(
      z.object({ issueIdOrKey: z.string(), id: z.string(), expand: z.string().exactOptional() }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        id: z.string(),
        notifyUsers: z.boolean().default(true).exactOptional(),
        overrideEditableFlag: z.boolean().default(false).exactOptional(),
        expand: z.string().exactOptional(),
        author: UserDetailsSchema.meta({
          description: 'The ID of the user who created the comment.',
          readOnly: true,
        }).exactOptional(),
        body: z
          .any()
          .meta({
            description:
              'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time at which the comment was created.',
            readOnly: true,
          })
          .exactOptional(),
        jsdAuthorCanSeeRequest: z
          .boolean()
          .meta({
            description:
              'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
            readOnly: true,
          })
          .exactOptional(),
        jsdPublic: z
          .boolean()
          .meta({
            description:
              "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
            readOnly: true,
          })
          .exactOptional(),
        properties: z
          .array(EntityPropertySchema)
          .meta({ description: 'A list of comment properties. Optional on create and update.' })
          .exactOptional(),
        renderedBody: z
          .string()
          .meta({ description: 'The rendered version of the comment.', readOnly: true })
          .exactOptional(),
        self: z
          .string()
          .meta({ description: 'The URL of the comment.', readOnly: true })
          .exactOptional(),
        updateAuthor: UserDetailsSchema.meta({
          description: 'The ID of the user who updated the comment last.',
          readOnly: true,
        }).exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time at which the comment was updated last.',
            readOnly: true,
          })
          .exactOptional(),
        visibility: VisibilitySchema.meta({
          description:
            'The group or role to which this comment is visible. Optional on create and update.',
        }).exactOptional(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyEditmeta: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        overrideScreenSecurity: z.boolean().default(false).exactOptional(),
        overrideEditableFlag: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(IssueUpdateMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyNotify: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        htmlBody: z
          .string()
          .meta({ description: 'The HTML body of the email notification for the issue.' })
          .exactOptional(),
        restrict: NotificationRecipientsRestrictionsSchema.meta({
          description: 'Restricts the notifications to users with the specified permissions.',
        }).exactOptional(),
        subject: z
          .string()
          .meta({
            description:
              'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
          })
          .exactOptional(),
        textBody: z
          .string()
          .meta({ description: 'The plain text body of the email notification for the issue.' })
          .exactOptional(),
        to: NotificationRecipientsSchema.meta({
          description: 'The recipients of the email notification for the issue.',
        }).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyProperties: t.procedure
    .input(z.object({ issueIdOrKey: z.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), propertyKey: z.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), propertyKey: z.string(), body: z.any() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), propertyKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string().meta({ examples: ['10000'] }),
        globalId: z.string().exactOptional(),
      }),
    )
    .output(z.xor([z.array(RemoteIssueLinkSchema), RemoteIssueLinkSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        application: ApplicationSchema.meta({
          description:
            'Details of the remote application the linked item is in. For example, trello.',
        }).exactOptional(),
        globalId: z
          .string()
          .meta({
            description:
              "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
          })
          .exactOptional(),
        object: RemoteObjectSchema.meta({ description: 'Details of the item linked to.' }),
        relationship: z
          .string()
          .meta({
            description:
              'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
          })
          .exactOptional(),
      }),
    )
    .output(RemoteIssueLinkIdentifiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string().meta({ examples: ['10000'] }),
        globalId: z.string().meta({ examples: ['system=http://www.mycompany.com/support&id=1'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), linkId: z.string() }))
    .output(RemoteIssueLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string().meta({ examples: ['10000'] }),
        linkId: z.string().meta({ examples: ['10000'] }),
        application: ApplicationSchema.meta({
          description:
            'Details of the remote application the linked item is in. For example, trello.',
        }).exactOptional(),
        globalId: z
          .string()
          .meta({
            description:
              "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
          })
          .exactOptional(),
        object: RemoteObjectSchema.meta({ description: 'Details of the item linked to.' }),
        relationship: z
          .string()
          .meta({
            description:
              'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string().meta({ examples: ['10000'] }),
        linkId: z.string().meta({ examples: ['10000'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyTransitions: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        expand: z.string().exactOptional(),
        transitionId: z.string().exactOptional(),
        skipRemoteOnlyCondition: z.boolean().default(false).exactOptional(),
        includeUnavailableTransitions: z.boolean().default(false).exactOptional(),
        sortByOpsBarAndStatus: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TransitionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyTransitions: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        preferFieldAssociatedErrors: z.boolean().default(false).exactOptional(),
        fields: z
          .record(z.string(), z.any())
          .meta({
            description:
              'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
          })
          .exactOptional(),
        historyMetadata: HistoryMetadataSchema.meta({
          description: 'Additional issue history details.',
        }).exactOptional(),
        properties: z
          .array(EntityPropertySchema)
          .meta({ description: 'Details of issue properties to be add or update.' })
          .exactOptional(),
        transition: IssueTransitionSchema.meta({
          description:
            'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
        }).exactOptional(),
        update: z
          .record(z.string(), z.array(FieldUpdateOperationSchema))
          .meta({
            description:
              'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(z.object({ issueIdOrKey: z.string() }))
    .output(VotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(z.object({ issueIdOrKey: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(z.object({ issueIdOrKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(z.object({ issueIdOrKey: z.string() }))
    .output(WatchersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), body: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        username: z.string().exactOptional(),
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(5000).exactOptional(),
        startedAfter: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        startedBefore: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        expand: z.string().default('').exactOptional(),
      }),
    )
    .output(PageOfWorklogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        notifyUsers: z.boolean().default(true).exactOptional(),
        adjustEstimate: z.enum(['new', 'leave', 'manual', 'auto']).default('auto').exactOptional(),
        newEstimate: z.string().exactOptional(),
        reduceBy: z.string().exactOptional(),
        expand: z.string().default('').exactOptional(),
        overrideEditableFlag: z.boolean().default(false).exactOptional(),
        author: UserDetailsSchema.meta({
          description: 'Details of the user who created the worklog.',
          readOnly: true,
        }).exactOptional(),
        comment: z
          .any()
          .meta({
            description:
              'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The datetime on which the worklog was created.', readOnly: true })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID of the worklog record.', readOnly: true })
          .exactOptional(),
        issueId: z
          .string()
          .meta({ description: 'The ID of the issue this worklog is for.', readOnly: true })
          .exactOptional(),
        properties: z
          .array(EntityPropertySchema)
          .meta({
            description:
              'Details of properties for the worklog. Optional when creating or updating a worklog.',
          })
          .exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the worklog item.', readOnly: true })
          .exactOptional(),
        started: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
          })
          .exactOptional(),
        timeSpent: z
          .string()
          .meta({
            description:
              "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
          })
          .exactOptional(),
        timeSpentSeconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
          })
          .exactOptional(),
        updateAuthor: UserDetailsSchema.meta({
          description: 'Details of the user who last updated the worklog.',
          readOnly: true,
        }).exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The datetime on which the worklog was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        visibility: VisibilitySchema.meta({
          description:
            'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
        }).exactOptional(),
      }),
    )
    .output(WorklogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        adjustEstimate: z.enum(['leave', 'auto']).default('auto').exactOptional(),
        overrideEditableFlag: z.boolean().default(false).exactOptional(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'A list of worklog IDs.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWorklogMove: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        adjustEstimate: z.enum(['leave', 'auto']).default('auto').exactOptional(),
        overrideEditableFlag: z.boolean().default(false).exactOptional(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'A list of worklog IDs.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        id: z.string(),
        expand: z.string().default('').exactOptional(),
      }),
    )
    .output(WorklogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        id: z.string(),
        notifyUsers: z.boolean().default(true).exactOptional(),
        adjustEstimate: z.enum(['new', 'leave', 'manual', 'auto']).default('auto').exactOptional(),
        newEstimate: z.string().exactOptional(),
        expand: z.string().default('').exactOptional(),
        overrideEditableFlag: z.boolean().default(false).exactOptional(),
        author: UserDetailsSchema.meta({
          description: 'Details of the user who created the worklog.',
          readOnly: true,
        }).exactOptional(),
        comment: z
          .any()
          .meta({
            description:
              'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The datetime on which the worklog was created.', readOnly: true })
          .exactOptional(),
        issueId: z
          .string()
          .meta({ description: 'The ID of the issue this worklog is for.', readOnly: true })
          .exactOptional(),
        properties: z
          .array(EntityPropertySchema)
          .meta({
            description:
              'Details of properties for the worklog. Optional when creating or updating a worklog.',
          })
          .exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the worklog item.', readOnly: true })
          .exactOptional(),
        started: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
          })
          .exactOptional(),
        timeSpent: z
          .string()
          .meta({
            description:
              "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
          })
          .exactOptional(),
        timeSpentSeconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
          })
          .exactOptional(),
        updateAuthor: UserDetailsSchema.meta({
          description: 'Details of the user who last updated the worklog.',
          readOnly: true,
        }).exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The datetime on which the worklog was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        visibility: VisibilitySchema.meta({
          description:
            'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
        }).exactOptional(),
      }),
    )
    .output(WorklogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        id: z.string(),
        notifyUsers: z.boolean().default(true).exactOptional(),
        adjustEstimate: z.enum(['new', 'leave', 'manual', 'auto']).default('auto').exactOptional(),
        newEstimate: z.string().exactOptional(),
        increaseBy: z.string().exactOptional(),
        overrideEditableFlag: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdProperties: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), worklogId: z.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), worklogId: z.string(), propertyKey: z.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(
      z.object({
        issueIdOrKey: z.string(),
        worklogId: z.string(),
        propertyKey: z.string(),
        body: z.any(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(z.object({ issueIdOrKey: z.string(), worklogId: z.string(), propertyKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueLink: t.procedure
    .input(LinkIssueRequestJsonBeanSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLinkLinkId: t.procedure
    .input(z.object({ linkId: z.string() }))
    .output(IssueLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueLinkLinkId: t.procedure
    .input(z.object({ linkId: z.string() }))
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
    .input(z.object({ issueLinkTypeId: z.string() }))
    .output(IssueLinkTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(
      z.object({
        issueLinkTypeId: z.string(),
        id: z
          .string()
          .meta({
            description:
              "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
          })
          .exactOptional(),
        inward: z
          .string()
          .meta({
            description:
              'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
          })
          .exactOptional(),
        outward: z
          .string()
          .meta({
            description:
              'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
          })
          .exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the issue link type. Read only.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(IssueLinkTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(z.object({ issueLinkTypeId: z.string() }))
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
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        schemeId: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        onlyDefault: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PageBeanSecurityLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesLevelDefault: t.procedure
    .input(SetDefaultLevelsRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesLevelMember: t.procedure
    .input(
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        schemeId: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        levelId: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(PageBeanSecurityLevelMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesProject: t.procedure
    .input(
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        issueSecuritySchemeId: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        projectId: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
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
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        projectId: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(PageBeanSecuritySchemeWithProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SecuritySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'The description of the security scheme scheme.', writeOnly: true })
          .exactOptional(),
        name: z
          .string()
          .max(60)
          .meta({
            description: 'The name of the security scheme scheme. Must be unique.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembers: t.procedure
    .input(
      z.object({
        issueSecuritySchemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        issueSecurityLevelId: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(PageBeanIssueSecurityLevelMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeId: t.procedure
    .input(z.object({ schemeId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevel: t.procedure
    .input(
      z.object({
        schemeId: z.string(),
        levels: z
          .array(SecuritySchemeLevelBeanSchema)
          .meta({
            description: 'The list of scheme levels which should be added to the security scheme.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelId: t.procedure
    .input(
      z.object({
        schemeId: z.string(),
        levelId: z.string(),
        description: z
          .string()
          .max(255)
          .meta({
            description: 'The description of the issue security scheme level.',
            writeOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .max(60)
          .meta({
            description: 'The name of the issue security scheme level. Must be unique.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelId: t.procedure
    .input(
      z.object({
        schemeId: z.string(),
        levelId: z.string(),
        replaceWith: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMember: t.procedure
    .input(
      z
        .looseObject({
          schemeId: z.string(),
          levelId: z.string(),
          members: z
            .array(SecuritySchemeLevelMemberBeanSchema)
            .meta({
              description:
                'The list of level members which should be added to the issue security scheme level.',
              writeOnly: true,
            })
            .exactOptional(),
        })
        .refine((val) => ['securitySchemeLevelMembers'].every((key) => key in val)),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMemberMemberId: t.procedure
    .input(z.object({ schemeId: z.string(), levelId: z.string(), memberId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetype: t.procedure.output(z.array(IssueTypeDetailsSchema)).query(() => {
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
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        level: z.int32().exactOptional(),
      }),
    )
    .output(z.array(IssueTypeDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IssueTypeDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeId: t.procedure
    .input(
      z.object({
        id: z.string(),
        avatarId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of an issue type avatar. This can be obtained be obtained from the following endpoints:\n\n *  [System issue type avatar IDs only](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-avatar-type-system-get)\n *  [System and custom issue type avatar IDs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-universal-avatar-type-type-owner-entityid-get)',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the issue type.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The unique name for the issue type. The maximum length is 60 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(IssueTypeDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeId: t.procedure
    .input(z.object({ id: z.string(), alternativeIssueTypeId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIdAlternatives: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(IssueTypeDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssuetypeIdAvatar2: t.procedure
    .input(
      z.object({
        id: z.string(),
        x: z.int32().default(0).exactOptional(),
        y: z.int32().default(0).exactOptional(),
        size: z.int32(),
      }),
    )
    .output(AvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIssueTypeIdProperties: t.procedure
    .input(z.object({ issueTypeId: z.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(z.object({ issueTypeId: z.string(), propertyKey: z.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(z.object({ issueTypeId: z.string(), propertyKey: z.string(), body: z.any() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(z.object({ issueTypeId: z.string(), propertyKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetypescheme: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        orderBy: z
          .enum(['name', '-name', '+name', 'id', '-id', '+id'])
          .default('id')
          .exactOptional(),
        expand: z.string().default('').exactOptional(),
        queryString: z.string().default('').exactOptional(),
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
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        issueTypeSchemeId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(PageBeanIssueTypeSchemeMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeschemeProject: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        projectId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(PageBeanIssueTypeSchemeProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeProject: t.procedure
    .input(IssueTypeSchemeProjectAssociationSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeId: t.procedure
    .input(
      z.object({
        issueTypeSchemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        defaultIssueTypeId: z
          .string()
          .meta({
            description: 'The ID of the default issue type of the issue type scheme.',
            writeOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The description of the issue type scheme. The maximum length is 4000 characters.',
            writeOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeId: t.procedure
    .input(
      z.object({
        issueTypeSchemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetype: t.procedure
    .input(
      z.object({
        issueTypeSchemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueTypeIds: z
          .array(z.string().meta({ writeOnly: true }))
          .meta({ description: 'The list of issue type IDs.', writeOnly: true }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMove: t.procedure
    .input(
      z.object({
        issueTypeSchemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        after: z
          .string()
          .meta({
            description:
              "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
            writeOnly: true,
          })
          .exactOptional(),
        issueTypeIds: z
          .array(z.string().meta({ writeOnly: true }))
          .meta({
            description:
              'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
            writeOnly: true,
          }),
        position: z
          .enum(['First', 'Last'])
          .meta({
            description:
              "The position the issue types should be moved to. Required if `after` isn't provided.",
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeId: t.procedure
    .input(
      z.object({
        issueTypeSchemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueTypeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetypescreenscheme: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        queryString: z.string().default('').exactOptional(),
        orderBy: z
          .enum(['name', '-name', '+name', 'id', '-id', '+id'])
          .default('id')
          .exactOptional(),
        expand: z.string().default('').exactOptional(),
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
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        issueTypeScreenSchemeId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(PageBeanIssueTypeScreenSchemeItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeProject: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        projectId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(PageBeanIssueTypeScreenSchemesProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeProject: t.procedure
    .input(IssueTypeScreenSchemeProjectAssociationSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: t.procedure
    .input(
      z.object({
        issueTypeScreenSchemeId: z.string(),
        description: z
          .string()
          .meta({
            description:
              'The description of the issue type screen scheme. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: t.procedure
    .input(z.object({ issueTypeScreenSchemeId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMapping: t.procedure
    .input(
      z.object({
        issueTypeScreenSchemeId: z.string(),
        issueTypeMappings: z
          .array(IssueTypeScreenSchemeMappingSchema)
          .meta({
            description:
              'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
            writeOnly: true,
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefault: t.procedure
    .input(
      z.object({
        issueTypeScreenSchemeId: z.string(),
        screenSchemeId: z
          .string()
          .meta({ description: 'The ID of the screen scheme.', writeOnly: true }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemove: t.procedure
    .input(
      z.object({
        issueTypeScreenSchemeId: z.string(),
        issueTypeIds: z
          .array(z.string().meta({ writeOnly: true }))
          .meta({ description: 'The list of issue type IDs.', writeOnly: true }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProject: t.procedure
    .input(
      z.object({
        issueTypeScreenSchemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        query: z.string().default('').exactOptional(),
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
      z.object({
        fieldName: z
          .string()
          .meta({ examples: ['reporter'] })
          .exactOptional(),
        fieldValue: z.string().exactOptional(),
        predicateName: z.string().exactOptional(),
        predicateValue: z.string().exactOptional(),
        maxResults: z
          .int32()
          .meta({
            description:
              'EXPERIMENTAL. A hint for the maximum number of suggestions to return. Capped at 50 and may be ignored, in which case the default of 15 is used.',
          })
          .exactOptional(),
      }),
    )
    .output(AutoCompleteSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlFunctionComputation: t.procedure
    .input(
      z.object({
        functionKey: z.array(z.string().default('')).exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
        orderBy: z.string().exactOptional(),
      }),
    )
    .output(PageBean2JqlFunctionPrecomputationBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlFunctionComputation: t.procedure
    .input(
      z.object({
        skipNotFoundPrecomputations: z.boolean().default(false).exactOptional(),
        values: z.array(JqlFunctionPrecomputationUpdateBeanSchema).exactOptional(),
      }),
    )
    .output(JqlFunctionPrecomputationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlFunctionComputationSearch: t.procedure
    .input(
      z.object({
        orderBy: z.string().exactOptional(),
        precomputationIDs: z
          .array(z.string().meta({ writeOnly: true }))
          .meta({ writeOnly: true })
          .exactOptional(),
      }),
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
      z.object({
        validation: z.enum(['strict', 'warn', 'none']).default('strict'),
        queries: z.array(z.string().min(1)).meta({ description: 'A list of queries to parse.' }),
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
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(1000).exactOptional(),
        query: z.string().exactOptional(),
        scope: z.string().exactOptional(),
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
      z.object({
        applicationKey: z.enum([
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
      z.object({
        projectKey: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        issueKey: z.string().exactOptional(),
        issueId: z.string().exactOptional(),
        permissions: z
          .string()
          .meta({ examples: ['BROWSE_PROJECTS,EDIT_ISSUES'] })
          .exactOptional(),
        projectUuid: z.string().exactOptional(),
        projectConfigurationUuid: z.string().exactOptional(),
        commentId: z.string().exactOptional(),
      }),
    )
    .output(PermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Mypreferences: t.procedure
    .input(z.object({ key: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3Mypreferences: t.procedure
    .input(z.object({ key: z.string(), body: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Mypreferences: t.procedure.input(z.object({ key: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3MypreferencesLocale: t.procedure.output(LocaleSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3MypreferencesLocale: t.procedure
    .input(LocaleSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Myself: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Notificationscheme: t.procedure
    .input(
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        projectId: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        onlyDefault: z.boolean().default(false).exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        notificationSchemeId: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        projectId: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3NotificationschemeId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
      }),
    )
    .output(NotificationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3NotificationschemeId: t.procedure
    .input(
      z.object({
        id: z.string(),
        description: z
          .string()
          .max(4000)
          .meta({ description: 'The description of the notification scheme.', writeOnly: true })
          .exactOptional(),
        name: z
          .string()
          .max(255)
          .meta({
            description: 'The name of the notification scheme. Must be unique.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3NotificationschemeIdNotification: t.procedure
    .input(
      z.object({
        id: z.string(),
        notificationSchemeEvents: z
          .array(NotificationSchemeEventDetailsSchema)
          .meta({
            description:
              'The list of notifications which should be added to the notification scheme.',
            writeOnly: true,
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3NotificationschemeNotificationSchemeId: t.procedure
    .input(z.object({ notificationSchemeId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationId: t.procedure
    .input(z.object({ notificationSchemeId: z.string(), notificationId: z.string() }))
    .output(z.any())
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
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(PermissionSchemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Permissionscheme: t.procedure
    .input(
      z.object({
        expand: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description for the permission scheme.' })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the permission scheme.', readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the permission scheme. Must be unique.' }),
        permissions: z
          .array(PermissionGrantSchema)
          .meta({
            description:
              'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
          })
          .exactOptional(),
        scope: ScopeSchema.meta({
          description: 'The scope of the permission scheme.',
        }).exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the permission scheme.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(PermissionSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      z.object({
        schemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
      }),
    )
    .output(PermissionSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      z.object({
        schemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description for the permission scheme.' })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the permission scheme.', readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the permission scheme. Must be unique.' }),
        permissions: z
          .array(PermissionGrantSchema)
          .meta({
            description:
              'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
          })
          .exactOptional(),
        scope: ScopeSchema.meta({
          description: 'The scope of the permission scheme.',
        }).exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the permission scheme.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(PermissionSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      z.object({
        schemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeIdPermission: t.procedure
    .input(
      z.object({
        schemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
      }),
    )
    .output(PermissionGrantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PermissionschemeSchemeIdPermission: t.procedure
    .input(
      z.object({
        schemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
        holder: PermissionHolderSchema.meta({
          description:
            'The user or group being granted the permission. It consists of a `type`, a type-dependent `parameter` and a type-dependent `value`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
        }).exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the permission granted details.', readOnly: true })
          .exactOptional(),
        permission: z
          .string()
          .meta({
            description:
              'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
          })
          .exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the permission granted details.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeIdPermissionPermissionId: t.procedure
    .input(
      z.object({
        schemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        permissionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expand: z.string().exactOptional(),
      }),
    )
    .output(PermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PermissionschemeSchemeIdPermissionPermissionId: t.procedure
    .input(
      z.object({
        schemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        permissionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlan: t.procedure
    .input(
      z.object({
        includeTrashed: z.boolean().default(false).exactOptional(),
        includeArchived: z.boolean().default(false).exactOptional(),
        cursor: z.string().default('').exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageWithCursorGetPlanResponseForPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlan: t.procedure
    .input(
      z.object({
        useGroupId: z.boolean().default(false).exactOptional(),
        crossProjectReleases: z
          .array(CreateCrossProjectReleaseRequestSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The cross-project releases to include in the plan.' })
          .exactOptional(),
        customFields: z
          .array(CreateCustomFieldRequestSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The custom fields for the plan.' })
          .exactOptional(),
        exclusionRules: CreateExclusionRulesRequestSchema.meta({
          description: 'The exclusion rules for the plan.',
        }).exactOptional(),
        issueSources: z
          .array(CreateIssueSourceRequestSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The issue sources to include in the plan.' }),
        leadAccountId: z
          .string()
          .meta({ description: 'The account ID of the plan lead.' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'The plan name.' }),
        permissions: z
          .array(CreatePermissionRequestSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The permissions for the plan.' })
          .exactOptional(),
        scheduling: CreateSchedulingRequestSchema.meta({
          description: 'The scheduling settings for the plan.',
        }),
      }),
    )
    .output(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanId: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        useGroupId: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GetPlanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanId: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        useGroupId: z.boolean().default(false).exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdArchive: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdDuplicate: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().meta({ description: 'The plan name.' }),
      }),
    )
    .output(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeam: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        cursor: z.string().default('').exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(PageWithCursorGetTeamResponseForPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdTeamAtlassian: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        capacity: z
          .number()
          .meta({ description: 'The capacity for the Atlassian team.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The Atlassian team ID.' }),
        issueSourceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the issue source for the Atlassian team.' })
          .exactOptional(),
        planningStyle: z
          .enum(['Scrum', 'Kanban'])
          .meta({
            description:
              'The planning style for the Atlassian team. This must be "Scrum" or "Kanban".',
          }),
        sprintLength: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The sprint length for the Atlassian team.' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        atlassianTeamId: z.string(),
      }),
    )
    .output(GetAtlassianTeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        atlassianTeamId: z.string(),
        body: z.object({}),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        atlassianTeamId: z.string(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdTeamPlanonly: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        capacity: z
          .number()
          .meta({ description: 'The capacity for the plan-only team.' })
          .exactOptional(),
        issueSourceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the issue source for the plan-only team.' })
          .exactOptional(),
        memberAccountIds: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'The account IDs of the plan-only team members.' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'The plan-only team name.' }),
        planningStyle: z
          .enum(['Scrum', 'Kanban'])
          .meta({
            description:
              'The planning style for the plan-only team. This must be "Scrum" or "Kanban".',
          }),
        sprintLength: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The sprint length for the plan-only team.' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        planOnlyTeamId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GetPlanOnlyTeamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        planOnlyTeamId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.object({}),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        planOnlyTeamId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTrash: t.procedure
    .input(
      z.object({
        planId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Policies: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(PolicySummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PoliciesProjectProjectIdOrKey: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(z.array(StatePolicyDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PoliciesProjectProjectIdOrKeyPolicies: t.procedure
    .input(z.object({ projectIdOrKey: z.string(), policyIds: z.array(z.string()).exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PoliciesProjectProjectIdOrKeyRules: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        ruleTypeIds: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(z.array(StatePolicyRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesProjectProjectIdOrKeyValidate: t.procedure
    .input(z.object({ projectIdOrKey: z.string(), policyIds: z.array(z.string()).exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesPolicyIdApply: t.procedure
    .input(
      z.object({
        policyId: z.string(),
        projectIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .output(BulkPolicyOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesPolicyIdRemove: t.procedure
    .input(
      z.object({
        policyId: z.string(),
        projectIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .output(BulkPolicyOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Priority: t.procedure.output(z.array(PrioritySchema)).query(() => {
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
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityMove: t.procedure
    .input(ReorderIssuePrioritiesSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PrioritySearch: t.procedure
    .input(
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z.array(z.string().default('')).exactOptional(),
        projectId: z.array(z.string().default('')).exactOptional(),
        priorityName: z.string().default('').exactOptional(),
        onlyDefault: z.boolean().default(false).exactOptional(),
        expand: z.string().default('').exactOptional(),
      }),
    )
    .output(PageBeanPrioritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PrioritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityId: t.procedure
    .input(
      z.object({
        id: z.string(),
        avatarId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID for the avatar for the priority. This parameter is nullable and both iconUrl and avatarId cannot be defined.',
            writeOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The description of the priority.', writeOnly: true })
          .exactOptional(),
        iconUrl: z
          .enum([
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
          ])
          .nullable()
          .meta({
            description:
              'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Both iconUrl and avatarId cannot be defined.',
            writeOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .max(60)
          .nullable()
          .meta({ description: 'The name of the priority. Must be unique.', writeOnly: true })
          .exactOptional(),
        statusColor: z
          .string()
          .nullable()
          .meta({
            description:
              'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PriorityId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3Priorityscheme: t.procedure
    .input(
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        priorityId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        schemeId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        schemeName: z.string().default('').exactOptional(),
        onlyDefault: z.boolean().default(false).exactOptional(),
        orderBy: z.enum(['name', '+name', '-name']).default('+name').exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        query: z.string().default('').exactOptional(),
        schemeId: z.string(),
        exclude: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(PageBeanPriorityWithSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityschemeSchemeId: t.procedure
    .input(
      z.object({
        schemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        defaultPriorityId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The default priority of the scheme.', writeOnly: true })
          .exactOptional(),
        description: z
          .string()
          .max(4000)
          .meta({ description: 'The description of the priority scheme.', writeOnly: true })
          .exactOptional(),
        mappings: PriorityMappingSchema.meta({
          description:
            "Instructions to migrate the priorities of issues.\n\n`in` mappings are used to migrate the priorities of issues to priorities used within the priority scheme.\n\n`out` mappings are used to migrate the priorities of issues to priorities not used within the priority scheme.\n\n *  When **priorities** are **added** to the priority scheme, no mapping needs to be provided as the new priorities are not used by any issues.\n *  When **priorities** are **removed** from the priority scheme, issues that are using those priorities must be migrated to new priorities used by the priority scheme.\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **added** to the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities used by the priority scheme. This can occur when the current scheme does not use all the priorities in the project(s)' priority scheme(s).\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **removed** from the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities within the **Default Priority Scheme** that are not used by the priority scheme. This can occur when the **Default Priority Scheme** does not use all the priorities within the current scheme.\n    \n     *  An `out` mapping must be provided for each of these priorities.\n\nFor more information on `in` and `out` mappings, see the child properties documentation for the `PriorityMapping` object below.",
        }).exactOptional(),
        name: z
          .string()
          .max(255)
          .meta({
            description: 'The name of the priority scheme. Must be unique.',
            writeOnly: true,
          })
          .exactOptional(),
        priorities: UpdatePrioritiesInSchemeRequestBeanSchema.meta({
          description: 'The priorities in the scheme.',
        }).exactOptional(),
        projects: UpdateProjectsInSchemeRequestBeanSchema.meta({
          description: 'The projects in the scheme.',
        }).exactOptional(),
      }),
    )
    .output(UpdatePrioritySchemeResponseBeanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PriorityschemeSchemeId: t.procedure
    .input(
      z.object({
        schemeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemeSchemeIdPriorities: t.procedure
    .input(
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        schemeId: z.string(),
      }),
    )
    .output(PageBeanPriorityWithSequenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemeSchemeIdProjects: t.procedure
    .input(
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        projectId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        schemeId: z.string(),
        query: z.string().default('').exactOptional(),
      }),
    )
    .output(PageBeanProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Project: t.procedure
    .input(
      z.object({
        expand: z.string().exactOptional(),
        recent: z.int32().exactOptional(),
        properties: z.array(z.string().default('')).exactOptional(),
      }),
    )
    .output(z.array(ProjectSchema))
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
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTemplateLiveTemplate: t.procedure
    .input(
      z.object({ projectId: z.string().exactOptional(), templateKey: z.string().exactOptional() }),
    )
    .output(ProjectTemplateModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectTemplateRemoveTemplate: t.procedure
    .input(z.object({ templateKey: z.string() }))
    .output(z.any())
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
    .input(
      z.object({
        expand: z.string().exactOptional(),
        properties: z.array(StringListSchema).exactOptional(),
      }),
    )
    .output(z.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectSearch: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().max(100).default(50).exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .default('key')
          .exactOptional(),
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        keys: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        query: z.string().exactOptional(),
        typeKey: z.string().exactOptional(),
        categoryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        action: z.enum(['view', 'browse', 'edit', 'create']).default('view').exactOptional(),
        expand: z.string().exactOptional(),
        status: z.array(z.enum(['live', 'archived', 'deleted']).default('live')).exactOptional(),
        properties: z.array(StringListSchema).exactOptional(),
        propertyQuery: z.string().exactOptional(),
        nullsLast: z
          .boolean()
          .default(false)
          .meta({
            description:
              'EXPERIMENTAL. Sort projects without a last issue update last when ordering by lastIssueUpdatedTime. Ignored for other orderBy fields. Requires expand=insight.',
          })
          .exactOptional(),
      }),
    )
    .output(PageBeanProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectType: t.procedure.output(z.array(ProjectTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ProjectTypeAccessible: t.procedure.output(z.array(ProjectTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3ProjectTypeProjectTypeKey: t.procedure
    .input(
      z.object({
        projectTypeKey: z.enum(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    )
    .output(ProjectTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTypeProjectTypeKeyAccessible: t.procedure
    .input(
      z.object({
        projectTypeKey: z.enum(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    )
    .output(ProjectTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        expand: z.string().exactOptional(),
        properties: z.array(z.string().default('')).exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string().meta({ examples: ['10001'] }),
        expand: z.string().exactOptional(),
        assigneeType: z
          .enum(['PROJECT_LEAD', 'UNASSIGNED'])
          .meta({ description: 'The default assignee when creating issues for this project.' })
          .exactOptional(),
        avatarId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: "An integer value for the project's avatar." })
          .exactOptional(),
        categoryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A brief description of the project.' })
          .exactOptional(),
        issueSecurityScheme: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
          })
          .exactOptional(),
        lead: z
          .string()
          .meta({
            description:
              'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
          })
          .exactOptional(),
        leadAccountId: z
          .string()
          .max(128)
          .meta({
            description: 'The account ID of the project lead. Cannot be provided with `lead`.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the project.' }).exactOptional(),
        notificationScheme: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
          })
          .exactOptional(),
        permissionScheme: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
          })
          .exactOptional(),
        releasedProjectKeys: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'Previous project keys to be released from the current project. Released keys must belong to the current project and not contain the current project key',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'A link to information about this project, such as project documentation',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string().meta({ examples: ['10001'] }),
        enableUndo: z.boolean().default(true).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyArchive: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyAvatar: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        fileName: z
          .string()
          .meta({
            description: 'The file name of the avatar icon. Returned for system avatars.',
            readOnly: true,
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the avatar.' }),
        isDeletable: z
          .boolean()
          .meta({ description: 'Whether the avatar can be deleted.', readOnly: true })
          .exactOptional(),
        isSelected: z
          .boolean()
          .meta({
            description:
              "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
            readOnly: true,
          })
          .exactOptional(),
        isSystemAvatar: z
          .boolean()
          .meta({ description: 'Whether the avatar is a system avatar.', readOnly: true })
          .exactOptional(),
        owner: z
          .string()
          .meta({
            description:
              'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
            readOnly: true,
          })
          .exactOptional(),
        urls: z
          .record(z.string(), z.url().meta({ readOnly: true }))
          .meta({ description: 'The list of avatar icon URLs.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyAvatarId: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyAvatar2: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        x: z.int32().default(0).exactOptional(),
        y: z.int32().default(0).exactOptional(),
        size: z.int32().default(0).exactOptional(),
      }),
    )
    .output(AvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyAvatars: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(ProjectAvatarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyClassificationConfig: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        id: z.string().meta({ description: 'The ID of the project classification.' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyComponent: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .exactOptional(),
        componentSource: z.enum(['jira', 'compass', 'auto']).default('jira').exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(PageBeanComponentWithIssueCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyComponents: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        componentSource: z.enum(['jira', 'compass', 'auto']).default('jira').exactOptional(),
      }),
    )
    .output(z.array(ProjectComponentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyDelete: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyFeatures: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(ContainerForProjectFeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKey: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        featureKey: z.string(),
        state: z
          .enum(['ENABLED', 'DISABLED', 'COMING_SOON'])
          .meta({ description: 'The feature state.' })
          .exactOptional(),
      }),
    )
    .output(ContainerForProjectFeaturesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyProperties: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(z.object({ projectIdOrKey: z.string(), propertyKey: z.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(z.object({ projectIdOrKey: z.string(), propertyKey: z.string(), body: z.any() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(z.object({ projectIdOrKey: z.string(), propertyKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyRestore: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRole: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(z.record(z.string(), z.url()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        excludeInactiveUsers: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ProjectRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        categorisedActors: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group: z
          .array(z.string())
          .meta({
            description:
              "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
          })
          .exactOptional(),
        groupId: z
          .array(z.string())
          .meta({
            description:
              'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
          })
          .exactOptional(),
        user: z
          .array(z.string())
          .meta({ description: 'The user account ID of the user to add.' })
          .exactOptional(),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user: z
          .string()
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        group: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRoledetails: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        currentMember: z.boolean().default(false).exactOptional(),
        excludeConnectAddons: z.boolean().default(false).exactOptional(),
        excludeOtherServiceRoles: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(ProjectRoleDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyStatuses: t.procedure
    .input(z.object({ projectIdOrKey: z.string() }))
    .output(z.array(IssueTypeWithStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyVersion: t.procedure
    .input(
      z.object({
        projectIdOrKey: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        orderBy: z
          .enum([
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
          ])
          .exactOptional(),
        query: z.string().exactOptional(),
        status: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(PageBeanVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyVersions: t.procedure
    .input(z.object({ projectIdOrKey: z.string(), expand: z.string().exactOptional() }))
    .output(z.array(VersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdEmail: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectEmailAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdEmail: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        emailAddress: z.string().meta({ description: 'The email address.' }).exactOptional(),
        emailAddressStatus: z
          .array(z.string())
          .meta({ description: 'When using a custom domain, the status of the email address.' })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdHierarchy: t.procedure
    .input(
      z.object({
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectIssueTypeHierarchySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelscheme: t.procedure
    .input(z.object({ projectKeyOrId: z.string() }))
    .output(SecuritySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdNotificationscheme: t.procedure
    .input(z.object({ projectKeyOrId: z.string(), expand: z.string().exactOptional() }))
    .output(NotificationSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdPermissionscheme: t.procedure
    .input(z.object({ projectKeyOrId: z.string(), expand: z.string().exactOptional() }))
    .output(PermissionSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectKeyOrIdPermissionscheme: t.procedure
    .input(
      z.object({
        projectKeyOrId: z.string(),
        expand: z.string().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
          }),
      }),
    )
    .output(PermissionSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdSecuritylevel: t.procedure
    .input(z.object({ projectKeyOrId: z.string() }))
    .output(ProjectIssueSecurityLevelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectCategory: t.procedure.output(z.array(ProjectCategorySchema)).query(() => {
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
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectCategoryId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        description: z
          .string()
          .meta({ description: 'The description of the project category.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the project category. Required on create, optional on update.',
          })
          .exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the project category.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(UpdatedProjectCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectCategoryId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectsFields: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({
            description:
              'The index of the first item to return in a page of results (page offset).',
          })
          .exactOptional(),
        maxResults: z
          .int32()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'The maximum number of items to return per page.' })
          .exactOptional(),
        projectId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The IDs of projects to return fields for.' }),
          )
          .meta({
            description: 'The IDs of projects to return fields for.',
            examples: [[10000, 10001]],
          }),
        workTypeId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The IDs of work types (issue types) to return fields for.' }),
          )
          .meta({
            description: 'The IDs of work types (issue types) to return fields for.',
            examples: [[10000, 10001]],
          }),
        fieldId: z
          .array(
            z
              .string()
              .meta({
                description:
                  'The IDs of fields to return. If not provided, all fields are returned.',
                examples: ['["summary","description"]'],
              }),
          )
          .meta({
            description: 'The IDs of fields to return. If not provided, all fields are returned.',
            examples: [['summary', 'description']],
          })
          .exactOptional(),
      }),
    )
    .output(PageBean2ProjectFieldBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateKey: t.procedure
    .input(
      z.object({
        key: z
          .string()
          .meta({ examples: ['HSP'] })
          .exactOptional(),
      }),
    )
    .output(ErrorCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateValidProjectKey: t.procedure
    .input(
      z.object({
        key: z
          .string()
          .meta({ examples: ['HSP'] })
          .exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateValidProjectName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Redact: t.procedure
    .input(BulkRedactionRequestSchema)
    .output(z.uuid())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RedactStatusJobId: t.procedure
    .input(z.object({ jobId: z.string() }))
    .output(RedactionJobStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Resolution: t.procedure.output(z.array(ResolutionSchema)).query(() => {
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
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionMove: t.procedure
    .input(ReorderIssueResolutionsRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ResolutionSearch: t.procedure
    .input(
      z.object({
        startAt: z.string().default('0').exactOptional(),
        maxResults: z.string().default('50').exactOptional(),
        id: z.array(z.string().default('')).exactOptional(),
        onlyDefault: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PageBeanResolutionJsonBeanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ResolutionId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResolutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionId: t.procedure
    .input(
      z.object({
        id: z.string(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'The description of the resolution.', writeOnly: true })
          .exactOptional(),
        name: z
          .string()
          .max(60)
          .meta({ description: 'The name of the resolution. Must be unique.', writeOnly: true }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ResolutionId: t.procedure
    .input(z.object({ id: z.string(), replaceWith: z.string().default('') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Role: t.procedure.output(z.array(ProjectRoleSchema)).query(() => {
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
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3RoleId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        description: z
          .string()
          .meta({
            description:
              'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3RoleId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        description: z
          .string()
          .meta({
            description:
              'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3RoleId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        swap: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RoleIdActors: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3RoleIdActors: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group: z
          .array(z.string())
          .meta({
            description:
              'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
          })
          .exactOptional(),
        groupId: z
          .array(z.string())
          .meta({
            description:
              'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
          })
          .exactOptional(),
        user: z
          .array(z.string())
          .meta({
            description:
              'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3RoleIdActors: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user: z
          .string()
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        groupId: z.string().exactOptional(),
        group: z.string().exactOptional(),
      }),
    )
    .output(ProjectRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Screens: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        queryString: z.string().default('').exactOptional(),
        scope: z
          .array(z.enum(['GLOBAL', 'TEMPLATE', 'PROJECT']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        orderBy: z.enum(['name', '-name', '+name', 'id', '-id', '+id']).exactOptional(),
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
    .input(z.object({ fieldId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensTabs: t.procedure
    .input(
      z.object({
        screenId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tabId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResult: z.int32().default(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreensScreenId: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        description: z
          .string()
          .meta({
            description: 'The description of the screen. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the screen. The name must be unique. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ScreenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenId: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdAvailableFields: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(ScreenableFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdTabs: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        projectKey: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScreenableTabSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabs: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the screen tab.', readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the screen tab. The maximum length is 255 characters.',
          }),
      }),
    )
    .output(ScreenableTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreensScreenIdTabsTabId: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tabId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the screen tab.', readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the screen tab. The maximum length is 255 characters.',
          }),
      }),
    )
    .output(ScreenableTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenIdTabsTabId: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tabId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdTabsTabIdFields: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tabId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        projectKey: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScreenableFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdFields: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tabId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        skipFieldAssociation: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to skip associating the added field with projects linked to this screen. By default, adding a field to a screen tab also updates the field configuration of associated projects, making the field visible in issue experiences. When set to true, the field is added to the screen tab only and will not be visible in experiences such as issue view for associated projects unless the field association is updated separately.',
          })
          .exactOptional(),
        fieldId: z.string().meta({ description: 'The ID of the field to add.' }),
      }),
    )
    .output(ScreenableFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenIdTabsTabIdFieldsId: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tabId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdFieldsIdMove: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tabId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z.string(),
        after: z
          .url()
          .meta({
            description:
              "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
          })
          .exactOptional(),
        position: z
          .enum(['Earlier', 'Later', 'First', 'Last'])
          .meta({
            description:
              "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdMovePos: t.procedure
    .input(
      z.object({
        screenId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tabId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        pos: z.int32(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Screenscheme: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(25).exactOptional(),
        id: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expand: z.string().default('').exactOptional(),
        queryString: z.string().default('').exactOptional(),
        orderBy: z.enum(['name', '-name', '+name', 'id', '-id', '+id']).exactOptional(),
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
      z.object({
        screenSchemeId: z.string(),
        description: z
          .string()
          .meta({
            description:
              'The description of the screen scheme. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
        screens: UpdateScreenTypesSchema.meta({
          description:
            'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
        }).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreenschemeScreenSchemeId: t.procedure
    .input(z.object({ screenSchemeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Search: t.procedure
    .input(
      z.object({
        jql: z
          .string()
          .meta({ examples: ['project = HSP'] })
          .exactOptional(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        validateQuery: z
          .enum(['strict', 'warn', 'none', 'true', 'false'])
          .default('strict')
          .exactOptional(),
        fields: z.array(z.string().default('*navigable')).exactOptional(),
        expand: z.string().exactOptional(),
        properties: z.array(z.string()).exactOptional(),
        fieldsByKeys: z.boolean().default(false).exactOptional(),
        failFast: z.boolean().default(false).exactOptional(),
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
      z.object({
        jql: z
          .string()
          .meta({ examples: ['project = HSP'] })
          .exactOptional(),
        nextPageToken: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        maxResults: z
          .int32()
          .default(50)
          .meta({ examples: [114] })
          .exactOptional(),
        fields: z.array(z.string().default('id')).exactOptional(),
        expand: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        properties: z.array(z.string()).exactOptional(),
        fieldsByKeys: z.boolean().default(false).exactOptional(),
        failFast: z.boolean().default(false).exactOptional(),
        reconcileIssues: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        includeArchivedProjects: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(SecurityLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ServerInfo: t.procedure.output(ServerInformationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3SettingsColumns: t.procedure.output(z.array(ColumnItemSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRestApi3SettingsColumns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3Status: t.procedure.output(z.array(StatusDetailsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3StatusIdOrName: t.procedure
    .input(z.object({ idOrName: z.string() }))
    .output(StatusDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Statuscategory: t.procedure.output(z.array(StatusCategorySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3StatuscategoryIdOrKey: t.procedure
    .input(z.object({ idOrKey: z.string() }))
    .output(StatusCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Statuses: t.procedure
    .input(z.object({ id: z.array(z.string()) }))
    .output(z.array(JiraStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3Statuses: t.procedure
    .input(StatusUpdateRequestSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Statuses: t.procedure
    .input(StatusCreateRequestSchema)
    .output(z.array(JiraStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Statuses: t.procedure
    .input(z.object({ id: z.array(z.string()) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesByNames: t.procedure
    .input(z.object({ name: z.array(z.string()), projectId: z.string().exactOptional() }))
    .output(z.array(JiraStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesSearch: t.procedure
    .input(
      z.object({
        projectId: z.string().exactOptional(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(200).exactOptional(),
        searchString: z.string().max(255).exactOptional(),
        statusCategory: z.string().exactOptional(),
        includeGlobalStatuses: z.boolean().exactOptional(),
      }),
    )
    .output(PageOfStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdProjectProjectIdIssueTypeUsages: t.procedure
    .input(
      z.object({
        statusId: z.string(),
        projectId: z.string(),
        nextPageToken: z.string().exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(StatusProjectIssueTypeUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdProjectUsages: t.procedure
    .input(
      z.object({
        statusId: z.string(),
        nextPageToken: z.string().exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(StatusProjectUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdWorkflowUsages: t.procedure
    .input(
      z.object({
        statusId: z.string(),
        nextPageToken: z.string().exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(StatusWorkflowUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3TaskTaskId: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(TaskProgressBeanObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3TaskTaskIdCancel: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UiModifications: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        uiModificationId: z.string(),
        contexts: z
          .array(UiModificationContextDetailsSchema)
          .meta({
            description:
              'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
            writeOnly: true,
          })
          .exactOptional(),
        data: z
          .string()
          .meta({
            description:
              'The data of the UI modification. The maximum size of the data is 50000 characters.',
            writeOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The description of the UI modification. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the UI modification. The maximum length is 255 characters.',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UiModificationsUiModificationId: t.procedure
    .input(z.object({ uiModificationId: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarTypeTypeOwnerEntityId: t.procedure
    .input(z.object({ type: z.enum(['project', 'issuetype', 'priority']), entityId: z.string() }))
    .output(AvatarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3UniversalAvatarTypeTypeOwnerEntityId: t.procedure
    .input(
      z.object({
        type: z.enum(['project', 'issuetype', 'priority']),
        entityId: z.string(),
        x: z.int32().default(0).exactOptional(),
        y: z.int32().default(0).exactOptional(),
        size: z.int32().default(0),
      }),
    )
    .output(AvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarId: t.procedure
    .input(
      z.object({
        type: z.enum(['project', 'issuetype', 'priority']),
        owningObjectId: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeType: t.procedure
    .input(
      z.object({
        type: z.enum(['issuetype', 'project', 'priority']),
        size: z.enum(['xsmall', 'small', 'medium', 'large', 'xlarge']).exactOptional(),
        format: z.enum(['png', 'svg']).exactOptional(),
      }),
    )
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeTypeAvatarId: t.procedure
    .input(
      z.object({
        type: z.enum(['issuetype', 'project', 'priority']),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        size: z.enum(['xsmall', 'small', 'medium', 'large', 'xlarge']).exactOptional(),
        format: z.enum(['png', 'svg']).exactOptional(),
      }),
    )
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeTypeOwnerEntityId: t.procedure
    .input(
      z.object({
        type: z.enum(['issuetype', 'project', 'priority']),
        entityId: z.string(),
        size: z.enum(['xsmall', 'small', 'medium', 'large', 'xlarge']).exactOptional(),
        format: z.enum(['png', 'svg']).exactOptional(),
      }),
    )
    .output(StreamingResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3User: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        key: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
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
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        username: z.string().exactOptional(),
        key: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserAssignableMultiProjectSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        projectKeys: z.string(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserAssignableSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        sessionId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        project: z.string().exactOptional(),
        issueKey: z.string().exactOptional(),
        issueId: z.string().exactOptional(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        actionDescriptorId: z.int32().exactOptional(),
        recommend: z.boolean().default(false).exactOptional(),
        accountType: z.array(z.string()).exactOptional(),
        appType: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserBulk: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        username: z.array(z.string()).exactOptional(),
        key: z.array(z.string()).exactOptional(),
        accountId: z
          .array(
            z
              .string()
              .max(128)
              .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          )
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
      }),
    )
    .output(PageBeanUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserBulkMigration: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(10).exactOptional(),
        username: z.array(z.string()).exactOptional(),
        key: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(UserMigrationBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserColumns: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.array(ColumnItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UserColumns: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UserColumns: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserEmail: t.procedure
    .input(z.object({ accountId: z.string().max(128) }))
    .output(UnrestrictedUserEmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserEmailBulk: t.procedure
    .input(z.object({ accountId: z.array(z.string().max(128)) }))
    .output(UnrestrictedUserEmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserGroups: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        username: z.string().exactOptional(),
        key: z.string().exactOptional(),
      }),
    )
    .output(z.array(GroupNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPermissionSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        permissions: z.string(),
        issueKey: z.string().exactOptional(),
        projectKey: z.string().exactOptional(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPicker: t.procedure
    .input(
      z.object({
        query: z.string(),
        maxResults: z.int32().default(50).exactOptional(),
        showAvatar: z.boolean().default(false).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        excludeAccountIds: z.array(z.string()).exactOptional(),
        avatarSize: z.string().exactOptional(),
        excludeConnectUsers: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(FoundUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserProperties: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        userKey: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        userKey: z.string().exactOptional(),
        username: z.string().exactOptional(),
        propertyKey: z.string(),
      }),
    )
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        userKey: z.string().exactOptional(),
        username: z.string().exactOptional(),
        propertyKey: z.string(),
        body: z.any(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      z.object({
        accountId: z
          .string()
          .max(128)
          .meta({ examples: ['5b10ac8d82e05b22cc7d4ef5'] })
          .exactOptional(),
        userKey: z.string().exactOptional(),
        username: z.string().exactOptional(),
        propertyKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        property: z.string().exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearchQuery: t.procedure
    .input(
      z.object({
        query: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
      }),
    )
    .output(PageBeanUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearchQueryKey: t.procedure
    .input(
      z.object({
        query: z.string(),
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResult: z.int32().default(100).exactOptional(),
      }),
    )
    .output(PageBeanUserKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserViewissueSearch: t.procedure
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['query'] })
          .exactOptional(),
        username: z.string().exactOptional(),
        accountId: z.string().max(128).exactOptional(),
        issueKey: z.string().exactOptional(),
        projectKey: z.string().exactOptional(),
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Users: t.procedure
    .input(
      z.object({
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UsersSearch: t.procedure
    .input(
      z.object({
        startAt: z.int32().default(0).exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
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
    .input(z.object({ id: z.string(), expand: z.string().exactOptional() }))
    .output(VersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionId: t.procedure
    .input(
      z.object({
        id: z.string(),
        approvers: z
          .array(VersionApproverSchema)
          .meta({
            description:
              'If the expand option `approvers` is used, returns a list containing the approvers for this version.',
            readOnly: true,
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              'Indicates that the version is archived. Optional when creating or updating a version.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The description of the version. Optional when creating or updating a version. The maximum size is 16,384 bytes.',
          })
          .exactOptional(),
        driver: z
          .string()
          .meta({
            description:
              'The Atlassian account ID of the version driver. Optional when creating or updating a version. If the expand option `driver` is used, returns the Atlassian account ID of the driver.',
          })
          .exactOptional(),
        expand: z
          .string()
          .meta({
            description:
              'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n *  `driver` Returns the Atlassian account ID of the version driver.\n *  `approvers` Returns a list containing approvers for this version.\n\nOptional for create and update.',
          })
          .exactOptional(),
        issuesStatusForFixVersion: VersionIssuesStatusSchema.meta({
          description:
            'If the expand option `issuesstatus` is used, returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.',
          readOnly: true,
        }).exactOptional(),
        moveUnfixedIssuesTo: z
          .url()
          .meta({
            description:
              'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
          })
          .exactOptional(),
        operations: z
          .array(SimpleLinkSchema)
          .meta({
            description:
              'If the expand option `operations` is used, returns the list of operations available for this version.',
            readOnly: true,
          })
          .exactOptional(),
        overdue: z
          .boolean()
          .meta({ description: 'Indicates that the version is overdue.', readOnly: true })
          .exactOptional(),
        project: z.string().meta({ description: 'Deprecated. Use `projectId`.' }).exactOptional(),
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
          })
          .exactOptional(),
        releaseDate: z.iso
          .date()
          .meta({
            description:
              'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
          })
          .exactOptional(),
        released: z
          .boolean()
          .meta({
            description:
              'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
          })
          .exactOptional(),
        self: z
          .url()
          .meta({ description: 'The URL of the version.', readOnly: true })
          .exactOptional(),
        startDate: z.iso
          .date()
          .meta({
            description:
              'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
          })
          .exactOptional(),
        userReleaseDate: z
          .string()
          .meta({
            description:
              "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
            readOnly: true,
          })
          .exactOptional(),
        userStartDate: z
          .string()
          .meta({
            description:
              "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3VersionId: t.procedure
    .input(
      z.object({
        id: z.string(),
        moveFixIssuesTo: z.string().exactOptional(),
        moveAffectedIssuesTo: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionIdMergetoMoveIssuesTo: t.procedure
    .input(z.object({ id: z.string(), moveIssuesTo: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdMove: t.procedure
    .input(
      z.object({
        id: z.string(),
        after: z
          .url()
          .meta({
            description:
              'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
          })
          .exactOptional(),
        position: z
          .enum(['Earlier', 'Later', 'First', 'Last'])
          .meta({
            description:
              'An absolute position in which to place the moved version. Cannot be used with `after`.',
          })
          .exactOptional(),
      }),
    )
    .output(VersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdRelatedIssueCounts: t.procedure
    .input(z.object({ id: z.string() }))
    .output(VersionIssueCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdRelatedwork: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(VersionRelatedWorkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionIdRelatedwork: t.procedure
    .input(
      z.object({
        id: z.string(),
        category: z.string().meta({ description: 'The category of the related work' }),
        issueId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
            readOnly: true,
          })
          .exactOptional(),
        relatedWorkId: z
          .string()
          .meta({
            description:
              'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
            readOnly: true,
          })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the related work' }).exactOptional(),
        url: z
          .url()
          .meta({
            description:
              'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
          })
          .exactOptional(),
      }),
    )
    .output(VersionRelatedWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdRelatedwork: t.procedure
    .input(
      z.object({
        id: z.string(),
        category: z.string().meta({ description: 'The category of the related work' }),
        issueId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
            readOnly: true,
          })
          .exactOptional(),
        relatedWorkId: z
          .string()
          .meta({
            description:
              'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
            readOnly: true,
          })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the related work' }).exactOptional(),
        url: z
          .url()
          .meta({
            description:
              'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
          })
          .exactOptional(),
      }),
    )
    .output(VersionRelatedWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdRemoveAndSwap: t.procedure
    .input(
      z.object({
        id: z.string(),
        customFieldReplacementList: z
          .array(CustomFieldReplacementSchema)
          .meta({
            description:
              'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
          })
          .exactOptional(),
        moveAffectedIssuesTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
          })
          .exactOptional(),
        moveFixIssuesTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdUnresolvedIssueCount: t.procedure
    .input(z.object({ id: z.string() }))
    .output(VersionUnresolvedIssuesCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3VersionVersionIdRelatedworkRelatedWorkId: t.procedure
    .input(z.object({ versionId: z.string(), relatedWorkId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Webhook: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(100).exactOptional(),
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
      z.object({
        maxResults: z.int32().exactOptional(),
        after: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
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
      z.object({
        expand: z.string().exactOptional(),
        workflowId: z
          .string()
          .meta({ description: 'The id of the workflow to read the history for.' })
          .exactOptional(),
      }),
    )
    .output(WorkflowHistoryListResponseDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowRuleConfig: t.procedure
    .input(
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().max(50).default(10).exactOptional(),
        types: z
          .array(z.enum(['postfunction', 'condition', 'validator']))
          .refine((val) => new Set(val).size === val.length),
        keys: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        workflowNames: z
          .array(z.string().max(50).default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        withTags: z
          .array(z.string().max(20).default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        draft: z.boolean().exactOptional(),
        expand: z.string().exactOptional(),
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
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
        workflowName: z
          .array(z.string().default(''))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        expand: z.string().exactOptional(),
        queryString: z.string().exactOptional(),
        orderBy: z
          .enum([
            'name',
            '-name',
            '+name',
            'created',
            '-created',
            '+created',
            'updated',
            '+updated',
            '-updated',
          ])
          .exactOptional(),
        isActive: z.boolean().exactOptional(),
      }),
    )
    .output(PageBeanWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowEntityId: t.procedure
    .input(z.object({ entityId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdProjectProjectIdIssueTypeUsages: t.procedure
    .input(
      z.object({
        workflowId: z.string(),
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        nextPageToken: z.string().exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(WorkflowProjectIssueTypeUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdProjectUsages: t.procedure
    .input(
      z.object({
        workflowId: z.string(),
        nextPageToken: z.string().exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(WorkflowProjectUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdWorkflowSchemes: t.procedure
    .input(
      z.object({
        workflowId: z.string(),
        nextPageToken: z.string().exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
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
      z.object({
        workflowId: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        issueTypeId: z.string().exactOptional(),
      }),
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
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        maxResults: z.int32().exactOptional(),
        expand: z.string().exactOptional(),
        queryString: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        isActive: z.boolean().exactOptional(),
        projectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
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
      z.object({
        startAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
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
      z.object({
        projectId: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [10010] }),
          )
          .min(1)
          .max(100)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(ContainerOfWorkflowSchemeAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeProject: t.procedure
    .input(WorkflowSchemeProjectAssociationSchema)
    .output(z.any())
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
    .output(z.array(WorkflowSchemeReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeUpdate: t.procedure
    .input(WorkflowSchemeUpdateRequestSchema)
    .output(z.any())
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
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        returnDraftIfExists: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        defaultWorkflow: z
          .string()
          .meta({
            description:
              'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the workflow scheme.' })
          .exactOptional(),
        draft: z
          .boolean()
          .meta({ description: 'Whether the workflow scheme is a draft or not.', readOnly: true })
          .exactOptional(),
        issueTypeMappings: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
          })
          .exactOptional(),
        issueTypes: z
          .record(z.string(), IssueTypeDetailsSchema)
          .meta({ description: 'The issue types available in Jira.', readOnly: true })
          .exactOptional(),
        lastModified: z
          .string()
          .meta({
            description:
              'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
            readOnly: true,
          })
          .exactOptional(),
        lastModifiedUser: UserSchema.meta({
          description:
            'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
          readOnly: true,
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
          })
          .exactOptional(),
        originalDefaultWorkflow: z
          .string()
          .meta({
            description:
              'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
            readOnly: true,
          })
          .exactOptional(),
        originalIssueTypeMappings: z
          .record(z.string(), z.string().meta({ readOnly: true }))
          .meta({
            description:
              'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
            readOnly: true,
          })
          .exactOptional(),
        self: z.url().meta({ readOnly: true }).exactOptional(),
        updateDraftIfNeeded: z
          .boolean()
          .meta({
            description:
              'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeIdCreatedraft: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDefault: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        returnDraftIfExists: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DefaultWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDefault: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        updateDraftIfNeeded: z
          .boolean()
          .meta({
            description:
              'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
          })
          .exactOptional(),
        workflow: z
          .string()
          .meta({ description: 'The name of the workflow to set as the default workflow.' }),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDefault: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        updateDraftIfNeeded: z.boolean().exactOptional(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraft: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(WorkflowSchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraft: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        defaultWorkflow: z
          .string()
          .meta({
            description:
              'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the workflow scheme.' })
          .exactOptional(),
        draft: z
          .boolean()
          .meta({ description: 'Whether the workflow scheme is a draft or not.', readOnly: true })
          .exactOptional(),
        issueTypeMappings: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
          })
          .exactOptional(),
        issueTypes: z
          .record(z.string(), IssueTypeDetailsSchema)
          .meta({ description: 'The issue types available in Jira.', readOnly: true })
          .exactOptional(),
        lastModified: z
          .string()
          .meta({
            description:
              'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
            readOnly: true,
          })
          .exactOptional(),
        lastModifiedUser: UserSchema.meta({
          description:
            'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
          readOnly: true,
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
          })
          .exactOptional(),
        originalDefaultWorkflow: z
          .string()
          .meta({
            description:
              'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
            readOnly: true,
          })
          .exactOptional(),
        originalIssueTypeMappings: z
          .record(z.string(), z.string().meta({ readOnly: true }))
          .meta({
            description:
              'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
            readOnly: true,
          })
          .exactOptional(),
        self: z.url().meta({ readOnly: true }).exactOptional(),
        updateDraftIfNeeded: z
          .boolean()
          .meta({
            description:
              'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
          })
          .exactOptional(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraft: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftDefault: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DefaultWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftDefault: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        updateDraftIfNeeded: z
          .boolean()
          .meta({
            description:
              'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
          })
          .exactOptional(),
        workflow: z
          .string()
          .meta({ description: 'The name of the workflow to set as the default workflow.' }),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftDefault: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueType: z.string(),
      }),
    )
    .output(IssueTypeWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueType: z.string(),
        updateDraftIfNeeded: z
          .boolean()
          .meta({
            description:
              'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
          })
          .exactOptional(),
        workflow: z.string().meta({ description: 'The name of the workflow.' }).exactOptional(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueType: z.string(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeIdDraftPublish: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        validateOnly: z.boolean().default(false).exactOptional(),
        statusMappings: z
          .array(StatusMappingSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Mappings of statuses to new statuses for issue types.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflowName: z.string().exactOptional(),
      }),
    )
    .output(IssueTypesWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflowName: z.string(),
        defaultMapping: z
          .boolean()
          .meta({
            description: 'Whether the workflow is the default workflow for the workflow scheme.',
          })
          .exactOptional(),
        issueTypes: z
          .array(z.string())
          .meta({ description: 'The list of issue type IDs.' })
          .exactOptional(),
        updateDraftIfNeeded: z
          .boolean()
          .meta({
            description:
              'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
          })
          .exactOptional(),
        workflow: z
          .string()
          .meta({
            description:
              'The name of the workflow. Optional if updating the workflow-issue types mapping.',
          })
          .exactOptional(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflowName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueType: z.string(),
        returnDraftIfExists: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(IssueTypeWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueType: z.string(),
        updateDraftIfNeeded: z
          .boolean()
          .meta({
            description:
              'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
          })
          .exactOptional(),
        workflow: z.string().meta({ description: 'The name of the workflow.' }).exactOptional(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issueType: z.string(),
        updateDraftIfNeeded: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdWorkflow: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflowName: z.string().exactOptional(),
        returnDraftIfExists: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(IssueTypesWorkflowMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdWorkflow: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflowName: z.string(),
        defaultMapping: z
          .boolean()
          .meta({
            description: 'Whether the workflow is the default workflow for the workflow scheme.',
          })
          .exactOptional(),
        issueTypes: z
          .array(z.string())
          .meta({ description: 'The list of issue type IDs.' })
          .exactOptional(),
        updateDraftIfNeeded: z
          .boolean()
          .meta({
            description:
              'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
          })
          .exactOptional(),
        workflow: z
          .string()
          .meta({
            description:
              'The name of the workflow. Optional if updating the workflow-issue types mapping.',
          })
          .exactOptional(),
      }),
    )
    .output(WorkflowSchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdWorkflow: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflowName: z.string(),
        updateDraftIfNeeded: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeWorkflowSchemeIdProjectUsages: t.procedure
    .input(
      z.object({
        workflowSchemeId: z.string(),
        nextPageToken: z.string().exactOptional(),
        maxResults: z.int32().default(50).exactOptional(),
      }),
    )
    .output(WorkflowSchemeProjectUsageDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorklogDeleted: t.procedure
    .input(
      z.object({
        since: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(ChangedWorklogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorklogList: t.procedure
    .input(
      z.object({
        expand: z.string().default('').exactOptional(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'A list of worklog IDs.' }),
      }),
    )
    .output(z.array(WorklogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorklogUpdated: t.procedure
    .input(
      z.object({
        since: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        expand: z.string().default('').exactOptional(),
      }),
    )
    .output(ChangedWorklogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AddonsAddonKeyProperties: t.procedure
    .input(z.object({ addonKey: z.string() }))
    .output(PropertyKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(z.object({ addonKey: z.string(), propertyKey: z.string() }))
    .output(EntityPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(z.object({ addonKey: z.string(), propertyKey: z.string(), body: z.any() }))
    .output(OperationMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(z.object({ addonKey: z.string(), propertyKey: z.string() }))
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
    .input(z.object({ moduleKey: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1MigrationField: t.procedure
    .input(ConnectCustomFieldValuesSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1MigrationPropertiesEntityType: t.procedure
    .input(
      z.object({
        entityType: z.enum([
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
        body: z.array(EntityPropertyDetailsSchema).min(1).max(50),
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
    .input(z.object({ connectKey: z.string(), jiraIssueFieldsKey: z.string() }))
    .output(TaskProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTask: t.procedure
    .input(
      z.object({
        connectKey: z.string(),
        jiraIssueFieldsKey: z.string(),
        retriggerCompletedMigration: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1ServiceRegistry: t.procedure
    .input(z.object({ serviceIds: z.array(z.string()).min(1).max(20) }))
    .output(z.array(ServiceRegistrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestForge1AppProperties: t.procedure
    .output(
      z.object({
        keys: z
          .array(z.object({ key: z.string().exactOptional(), self: z.string().exactOptional() }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestForge1AppPropertiesPropertyKey: t.procedure
    .input(z.object({ propertyKey: z.string() }))
    .output(z.object({ key: z.string().exactOptional(), value: z.any().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestForge1AppPropertiesPropertyKey: t.procedure
    .input(z.object({ propertyKey: z.string(), body: z.any() }))
    .output(OperationMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestForge1AppPropertiesPropertyKey: t.procedure
    .input(z.object({ propertyKey: z.string() }))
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
