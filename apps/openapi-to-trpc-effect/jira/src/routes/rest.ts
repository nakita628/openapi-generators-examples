import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    .input(Schema.toStandardSchemaV1(BulkStartAgentSessionsBatchRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkAgentSessionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AgentsBulkInvokeUniform: t.procedure
    .input(Schema.toStandardSchemaV1(BulkStartUniformAgentSessionsRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkAgentSessionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AnnouncementBanner: t.procedure
    .output(Schema.toStandardSchemaV1(AnnouncementBannerConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AnnouncementBanner: t.procedure
    .input(Schema.toStandardSchemaV1(AnnouncementBannerConfigurationUpdateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AppFieldContextConfigurationList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          fieldContextId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          issueId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          projectKeyOrId: Schema.optionalKey(Schema.String),
          issueTypeId: Schema.optionalKey(Schema.String),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          fieldIdsOrKeys: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'List of IDs or keys of the custom fields. It can be a mix of IDs and keys in the same query.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanBulkContextualConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3AppFieldValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generateChangelog: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          generateAppEvents: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          updates: Schema.optionalKey(Schema.Array(MultipleCustomFieldValuesUpdateSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AppFieldFieldIdOrKeyContextConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldIdOrKey: Schema.String,
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          fieldContextId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          issueId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          projectKeyOrId: Schema.optionalKey(Schema.String),
          issueTypeId: Schema.optionalKey(Schema.String),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanContextualConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AppFieldFieldIdOrKeyContextConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldIdOrKey: Schema.String,
          configurations: Schema.Array(ContextualConfigurationSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(1000), Schema.isUnique())
            .annotate({ description: 'The list of custom field configuration details.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3AppFieldFieldIdOrKeyValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldIdOrKey: Schema.String,
          generateChangelog: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          generateAppEvents: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          updates: Schema.optionalKey(
            Schema.Array(CustomFieldValueUpdateSchema).annotate({
              description: 'The list of custom field update details.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ApplicationProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          permissionLevel: Schema.optionalKey(Schema.String),
          keyFilter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationPropertySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ApplicationPropertiesAdvancedSettings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationPropertySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ApplicationPropertiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          value: Schema.optionalKey(Schema.String.annotate({ description: 'The new value.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationPropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Applicationrole: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ApplicationroleKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['jira-software'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentContentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          redirect: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentMeta: t.procedure
    .output(Schema.toStandardSchemaV1(AttachmentSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentThumbnailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          redirect: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          fallbackToDefault: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AttachmentMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3AttachmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentIdExpandHuman: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AttachmentArchiveMetadataReadableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AttachmentIdExpandRaw: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AttachmentArchiveImplSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AuditingRecord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
          filter: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3AvatarTypeSystem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['issuetype', 'project', 'user', 'priority']).annotate({
            jsonSchemaExamples: ['project'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemAvatarsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesDelete: t.procedure
    .input(Schema.toStandardSchemaV1(IssueBulkDeletePayloadSchema))
    .output(Schema.toStandardSchemaV1(SubmittedBulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3BulkIssuesFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdsOrKeys: Schema.String,
          searchText: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          startingAfter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkEditGetFieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesFields: t.procedure
    .input(Schema.toStandardSchemaV1(IssueBulkEditPayloadSchema))
    .output(Schema.toStandardSchemaV1(SubmittedBulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesMove: t.procedure
    .input(Schema.toStandardSchemaV1(IssueBulkMovePayloadSchema))
    .output(Schema.toStandardSchemaV1(SubmittedBulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3BulkIssuesTransition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdsOrKeys: Schema.String,
          endingBefore: Schema.optionalKey(Schema.String),
          startingAfter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkTransitionGetAvailableTransitionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesTransition: t.procedure
    .input(Schema.toStandardSchemaV1(IssueBulkTransitionPayloadSchema))
    .output(Schema.toStandardSchemaV1(SubmittedBulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesUnwatch: t.procedure
    .input(Schema.toStandardSchemaV1(IssueBulkWatchOrUnwatchPayloadSchema))
    .output(Schema.toStandardSchemaV1(SubmittedBulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3BulkIssuesWatch: t.procedure
    .input(Schema.toStandardSchemaV1(IssueBulkWatchOrUnwatchPayloadSchema))
    .output(Schema.toStandardSchemaV1(SubmittedBulkOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3BulkQueueTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BulkOperationProgressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ChangelogBulkfetch: t.procedure
    .input(Schema.toStandardSchemaV1(BulkChangelogRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(BulkChangelogResponseBeanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ClassificationLevels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['PUBLISHED', 'ARCHIVED', 'DRAFT']).annotate({
                description: 'The status of the project classification.',
              }),
            ).check(Schema.isUnique()),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['rank', '-rank', '+rank'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataClassificationLevelsBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3CommentList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          ids: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          )
            .check(Schema.isUnique())
            .annotate({
              description: 'The list of comment IDs. A maximum of 1000 IDs can be specified.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CommentCommentIdProperties: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ commentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String,
          propertyKey: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3CommentCommentIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commentId: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Component: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdsOrKeys: Schema.optionalKey(Schema.Array(Schema.String)),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals([
              'description',
              '-description',
              '+description',
              'name',
              '-name',
              '+name',
            ]),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBean2ComponentJsonBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Component: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectComponentSchema))
    .output(Schema.toStandardSchemaV1(ProjectComponentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ComponentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectComponentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ComponentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ari: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Compass component's ID. Can't be updated. Not required for creating a Project Component.",
              readOnly: true,
            }),
          ),
          assignee: Schema.optionalKey(
            UserSchema.annotate({
              description:
                'The details of the user associated with `assigneeType`, if any. See `realAssignee` for details of the user assigned to issues created with this component.',
              readOnly: true,
            }),
          ),
          assigneeType: Schema.optionalKey(
            Schema.Literals([
              'PROJECT_DEFAULT',
              'COMPONENT_LEAD',
              'PROJECT_LEAD',
              'UNASSIGNED',
            ]).annotate({
              description:
                'The nominal user type used to determine the assignee for issues created with this component. See `realAssigneeType` for details on how the type of the user, and hence the user, assigned to issues is determined. Can take the following values:\n\n *  `PROJECT_LEAD` the assignee to any issues created with this component is nominally the lead for the project the component is in.\n *  `COMPONENT_LEAD` the assignee to any issues created with this component is nominally the lead for the component.\n *  `UNASSIGNED` an assignee is not set for issues created with this component.\n *  `PROJECT_DEFAULT` the assignee to any issues created with this component is nominally the default assignee for the project that the component is in.\n\nDefault value: `PROJECT_DEFAULT`.  \nOptional when creating or updating a component.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description for the component. Optional when creating or updating a component.',
            }),
          ),
          isAssigneeTypeValid: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a user is associated with `assigneeType`. For example, if the `assigneeType` is set to `COMPONENT_LEAD` but the component lead is not set, then `false` is returned.',
              readOnly: true,
            }),
          ),
          lead: Schema.optionalKey(
            UserSchema.annotate({
              description: "The user details for the component's lead user.",
              readOnly: true,
            }),
          ),
          leadAccountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                "The accountId of the component's lead user. The accountId uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.",
              writeOnly: true,
            }),
          ),
          leadUserName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String.annotate({ readOnly: true })).annotate({
              description:
                "Compass component's metadata. Can't be updated. Not required for creating a Project Component.",
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique name for the component in the project. Required when creating a component. Optional when updating a component. The maximum length is 255 characters.',
            }),
          ),
          project: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The key of the project the component is assigned to. Required when creating a component. Can't be updated.",
            }),
          ),
          projectId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The ID of the project the component is assigned to.',
                readOnly: true,
              }),
          ),
          realAssignee: Schema.optionalKey(
            UserSchema.annotate({
              description:
                'The user assigned to issues created with this component, when `assigneeType` does not identify a valid assignee.',
              readOnly: true,
            }),
          ),
          realAssigneeType: Schema.optionalKey(
            Schema.Literals([
              'PROJECT_DEFAULT',
              'COMPONENT_LEAD',
              'PROJECT_LEAD',
              'UNASSIGNED',
            ]).annotate({
              description:
                'The type of the assignee that is assigned to issues created with this component, when an assignee cannot be set from the `assigneeType`. For example, `assigneeType` is set to `COMPONENT_LEAD` but no component lead is set. This property is set to one of the following values:\n\n *  `PROJECT_LEAD` when `assigneeType` is `PROJECT_LEAD` and the project lead has permission to be assigned issues in the project that the component is in.\n *  `COMPONENT_LEAD` when `assignee`Type is `COMPONENT_LEAD` and the component lead has permission to be assigned issues in the project that the component is in.\n *  `UNASSIGNED` when `assigneeType` is `UNASSIGNED` and Jira is configured to allow unassigned issues.\n *  `PROJECT_DEFAULT` when none of the preceding cases are true.',
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the component.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectComponentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ComponentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, moveIssuesTo: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ComponentIdRelatedIssueCounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ComponentIssuesCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBean2GetFieldAssociationSchemeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ConfigFieldschemes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFieldAssociationSchemeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFieldAssociationSchemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Array(UpdateFieldAssociationsRequestItemSchema)),
      ),
    )
    .output(Schema.toStandardSchemaV1(FieldSchemeToFieldsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, RemoveFieldAssociationsRequestItemSchema),
      ),
    )
    .output(Schema.toStandardSchemaV1(MinimalFieldSchemeToFieldsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesFieldsParameters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Array(UpdateFieldSchemeParametersRequestSchema)),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFieldSchemeParametersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesFieldsParameters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Array(ParameterRemovalDetailsSchema)),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          projectId: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBean2GetProjectsWithFieldSchemesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, FieldSchemeToProjectsRequestSchema)),
    )
    .output(Schema.toStandardSchemaV1(FieldSchemeToProjectsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFieldAssociationSchemeByIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigFieldschemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description value to update' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name value to update' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFieldAssociationSchemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ConfigFieldschemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteFieldAssociationSchemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ConfigFieldschemesIdClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the scheme to be created' }),
          ),
          name: Schema.String.annotate({ description: 'The name of the scheme to be created' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFieldAssociationSchemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          fieldId: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBean2FieldAssociationSchemeFieldSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdFieldsFieldIdParameters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          fieldId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFieldAssociationParametersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigFieldschemesIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          projectId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filters results to projects whose name, key or id contains the query, ignoring case.',
            }),
          ),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBean2FieldAssociationSchemeProjectSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Configuration: t.procedure
    .output(Schema.toStandardSchemaV1(ConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigurationTimetracking: t.procedure
    .output(Schema.toStandardSchemaV1(TimeTrackingProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigurationTimetracking: t.procedure
    .input(Schema.toStandardSchemaV1(TimeTrackingProviderSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigurationTimetrackingList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TimeTrackingProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ConfigurationTimetrackingOptions: t.procedure
    .output(Schema.toStandardSchemaV1(TimeTrackingConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ConfigurationTimetrackingOptions: t.procedure
    .input(Schema.toStandardSchemaV1(TimeTrackingConfigurationSchema))
    .output(Schema.toStandardSchemaV1(TimeTrackingConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3CustomFieldOptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomFieldOptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Dashboard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Literals(['my', 'favourite'])),
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageOfDashboardsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Dashboard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extendAdminPermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the dashboard.' }),
          ),
          editPermissions: Schema.Array(SharePermissionSchema).annotate({
            description: 'The edit permissions for the dashboard.',
          }),
          name: Schema.String.annotate({ description: 'The name of the dashboard.' }),
          sharePermissions: Schema.Array(SharePermissionSchema).annotate({
            description: 'The share permissions for the dashboard.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardBulkEdit: t.procedure
    .input(Schema.toStandardSchemaV1(BulkEditShareableEntityRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkEditShareableEntityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardGadgets: t.procedure
    .output(Schema.toStandardSchemaV1(AvailableDashboardGadgetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardName: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          owner: Schema.optionalKey(Schema.String),
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          orderBy: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          status: Schema.Literals(['active', 'archived', 'deleted']).pipe(
            Schema.withDecodingDefault(Effect.succeed('active')),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanDashboardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdGadget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          moduleKey: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ),
          uri: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
          gadgetId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardGadgetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3DashboardDashboardIdGadget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
              writeOnly: true,
            }),
          ),
          ignoreUriAndModuleKeyValidation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to ignore the validation of module key and URI. For example, when a gadget is created that is a part of an application that isn't installed.",
              writeOnly: true,
            }),
          ),
          moduleKey: Schema.optionalKey(
            Schema.String.annotate({
              description: "The module key of the gadget type. Can't be provided with `uri`.",
              writeOnly: true,
            }),
          ),
          position: Schema.optionalKey(
            DashboardGadgetPositionSchema.annotate({
              description:
                'The position of the gadget. When the gadget is placed into the position, other gadgets in the same column are moved down to accommodate it.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the gadget.', writeOnly: true }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: "The URI of the gadget type. Can't be provided with `moduleKey`.",
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardGadgetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardDashboardIdGadgetGadgetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          gadgetId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the gadget. Should be one of `blue`, `red`, `yellow`, `green`, `cyan`, `purple`, `gray`, or `white`.',
              writeOnly: true,
            }),
          ),
          position: Schema.optionalKey(
            DashboardGadgetPositionSchema.annotate({ description: 'The position of the gadget.' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the gadget.', writeOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardDashboardIdGadgetGadgetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          gadgetId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdItemsItemIdProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String, itemId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          itemId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          itemId: Schema.String,
          propertyKey: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String,
          itemId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DashboardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DashboardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3DashboardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          extendAdminPermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the dashboard.' }),
          ),
          editPermissions: Schema.Array(SharePermissionSchema).annotate({
            description: 'The edit permissions for the dashboard.',
          }),
          name: Schema.String.annotate({ description: 'The name of the dashboard.' }),
          sharePermissions: Schema.Array(SharePermissionSchema).annotate({
            description: 'The share permissions for the dashboard.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3DashboardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3DashboardIdCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          extendAdminPermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the dashboard.' }),
          ),
          editPermissions: Schema.Array(SharePermissionSchema).annotate({
            description: 'The edit permissions for the dashboard.',
          }),
          name: Schema.String.annotate({ description: 'The name of the dashboard.' }),
          sharePermissions: Schema.Array(SharePermissionSchema).annotate({
            description: 'The share permissions for the dashboard.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DataPolicy: t.procedure
    .output(Schema.toStandardSchemaV1(WorkspaceDataPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3DataPolicyProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A list of up to 50 project identifiers. This parameter accepts a comma-separated list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectDataPoliciesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Events: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ExpressionAnalyse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check: Schema.Literals(['syntax', 'type', 'complexity']).pipe(
            Schema.withDecodingDefault(Effect.succeed('syntax')),
          ),
          contextVariables: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({
                description:
                  'Context variables and their types. The type checker assumes that <a href="https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables">common context variables</a>, such as <code>issue</code> or <code>project</code>, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
              }),
            ).annotate({
              description:
                'Context variables and their types. The type checker assumes that [common context variables](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#context-variables), such as `issue` or `project`, are available in context and sets their type. Use this property to override the default types or provide details of new variables.',
            }),
          ),
          expressions: Schema.Array(
            Schema.String.annotate({
              description: 'The list of Jira expressions to analyse.',
              jsonSchemaExamples: ["issues.map(issue => issue.properties['property_key'])"],
            }),
          ).annotate({
            description: 'The list of Jira expressions to analyse.',
            jsonSchemaExamples: ["issues.map(issue => issue.properties['property_key'])"],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraExpressionsAnalysisSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ExpressionEval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(
            JiraExpressionEvalContextBeanSchema.annotate({
              description: 'The context in which the Jira expression is evaluated.',
            }),
          ),
          expression: Schema.String.annotate({
            description: 'The Jira expression to evaluate.',
            jsonSchemaExamples: [
              '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraExpressionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ExpressionEvaluate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(
            JiraExpressionEvaluateContextBeanSchema.annotate({
              description: 'The context in which the Jira expression is evaluated.',
            }),
          ),
          expression: Schema.String.annotate({
            description: 'The Jira expression to evaluate.',
            jsonSchemaExamples: [
              '{ key: issue.key, type: issue.issueType.name, links: issue.links.map(link => link.linkedIssue.id) }',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JExpEvaluateJiraExpressionResultBeanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Field: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FieldDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Field: t.procedure
    .input(Schema.toStandardSchemaV1(CustomFieldDefinitionJsonBeanSchema))
    .output(Schema.toStandardSchemaV1(FieldDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(FieldAssociationsRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(FieldAssociationsRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          type: Schema.optionalKey(Schema.Array(Schema.Literals(['custom', 'system']))),
          id: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          query: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(
            Schema.Literals([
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
          expand: Schema.optionalKey(Schema.String),
          projectIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldSearchTrashed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          id: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          query: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(
            Schema.Literals([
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
          orderBy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the custom field. The maximum length is 40000 characters.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the custom field. It doesn't have to be unique. The maximum length is 255 characters.",
            }),
          ),
          searcherKey: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The searcher that defines the way the field is searched in Jira. It can be set to `null`, otherwise you must specify the valid searcher for the field type, as listed below (abbreviated values shown):\n\n *  `cascadingselect`: `cascadingselectsearcher`\n *  `datepicker`: `daterange`\n *  `datetime`: `datetimerange`\n *  `float`: `exactnumber` or `numberrange`\n *  `grouppicker`: `grouppickersearcher`\n *  `importid`: `exactnumber` or `numberrange`\n *  `labels`: `labelsearcher`\n *  `multicheckboxes`: `multiselectsearcher`\n *  `multigrouppicker`: `multiselectsearcher`\n *  `multiselect`: `multiselectsearcher`\n *  `multiuserpicker`: `userpickergroupsearcher`\n *  `multiversion`: `versionsearcher`\n *  `project`: `projectsearcher`\n *  `radiobuttons`: `multiselectsearcher`\n *  `readonlyfield`: `textsearcher`\n *  `select`: `multiselectsearcher`\n *  `textarea`: `textsearcher`\n *  `textfield`: `textsearcher`\n *  `url`: `exacttextsearcher`\n *  `userpicker`: `userpickergroupsearcher`\n *  `version`: `versionsearcher`',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdAssociationProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanFieldProjectAssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          isAnyIssueType: Schema.optionalKey(Schema.Boolean),
          isGlobalContext: Schema.optionalKey(Schema.Boolean),
          contextId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanCustomFieldContextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the context.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the context.', readOnly: true }),
          ),
          issueTypeIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of issue types IDs for the context. If the list is empty, the context refers to all issue types.',
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the context.' }),
          projectIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of project IDs associated with the context. If the list is empty, the context is global.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCustomFieldContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextDefaultValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanCustomFieldContextDefaultValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextDefaultValue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          defaultValues: Schema.optionalKey(Schema.Array(CustomFieldContextDefaultValueSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextDefaultValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          issueTypeId: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanContextDefaultValuesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextDefaultValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contexts: Schema.Array(ContextDefaultValueUpdateSchema).annotate({
            description: 'The contexts to update.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextIssuetypemapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueTypeToContextMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          mappings: Schema.Array(ProjectIssueTypeMappingSchema).annotate({
            description: 'The project and issue type mappings.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanContextForProjectAndIssueTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextProjectmapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanCustomFieldContextProjectMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the custom field context. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the custom field context. The name must be unique. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdIssuetype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          isAnyIssueType: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to replace applicability with all issue types. Mutually exclusive with specific issueTypeIds. Defaults to false.',
            }),
          ),
          issueTypeIds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The issue type IDs to add. Optional when isAnyIssueType is true.',
                }),
              ),
            ).annotate({
              description: 'The issue type IDs to add. Optional when isAnyIssueType is true.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdIssuetypeRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueTypeIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
            description: 'The list of issue type IDs.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          optionId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          query: Schema.optionalKey(Schema.String),
          onlyOptions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanCustomFieldContextOptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          options: Schema.optionalKey(
            Schema.Array(CustomFieldOptionUpdateSchema).annotate({
              description: 'Details of the options to update.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldUpdatedContextOptionsListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdOption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          options: Schema.optionalKey(
            Schema.Array(CustomFieldOptionCreateSchema).annotate({
              description: 'Details of options to create.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldCreatedContextOptionsListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdOptionMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the custom field option or cascading option to place the moved options after. Required if `position` isn't provided.",
              writeOnly: true,
            }),
          ),
          customFieldOptionIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
            description:
              'A list of IDs of custom field options to move. The order of the custom field option IDs in the list is the order they are given after the move. The list must contain custom field options or cascading options, but not both.',
            writeOnly: true,
          }),
          position: Schema.optionalKey(
            Schema.Literals(['First', 'Last']).annotate({
              description:
                "The position the custom field options should be moved to. Required if `after` isn't provided.",
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          optionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdIssue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replaceWith: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          jql: Schema.optionalKey(Schema.String),
          fieldId: Schema.String,
          optionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldIdContextContextIdProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          projectIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
            description: 'The IDs of projects.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldIdContextContextIdProjectRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          contextId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          projectIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
            description: 'The IDs of projects.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdContexts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanContextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldIdScreens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldId: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanScreenWithTabSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          fieldKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueFieldOptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldFieldKeyOption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldKey: Schema.String,
          config: Schema.optionalKey(IssueFieldOptionConfigurationSchema),
          properties: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'The properties of the option as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/) are defined in the descriptor for the issue field module.',
            }),
          ),
          value: Schema.String.annotate({
            description: "The option's name, which is displayed in Jira.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueFieldOptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionSuggestionsEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          projectId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          fieldKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueFieldOptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionSuggestionsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          projectId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          fieldKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueFieldOptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldKey: Schema.String,
          optionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueFieldOptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldKey: Schema.String,
          optionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          config: Schema.optionalKey(IssueFieldOptionConfigurationSchema),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                "The unique identifier for the option. This is only unique within the select field's set of options.",
            }),
          properties: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'The properties of the object, as arbitrary key-value pairs. These properties can be searched using JQL, if the extractions (see [Issue Field Option Property Index](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field-option-property-index/)) are defined in the descriptor for the issue field module.',
            }),
          ),
          value: Schema.String.annotate({
            description: "The option's name, which is displayed in Jira.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueFieldOptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldKeyOptionOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldKey: Schema.String,
          optionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldFieldKeyOptionOptionIdIssue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replaceWith: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          jql: Schema.optionalKey(Schema.String),
          overrideScreenSecurity: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          overrideEditableFlag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fieldKey: Schema.String,
          optionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldIdRestore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldIdTrash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Fieldconfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          isDefault: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanFieldConfigurationDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Fieldconfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(FieldConfigurationDetailsSchema))
    .output(Schema.toStandardSchemaV1(FieldConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The description of the field configuration.',
              writeOnly: true,
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'The name of the field configuration. Must be unique.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldconfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanFieldConfigurationItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          fieldConfigurationItems: Schema.Array(FieldConfigurationItemSchema).annotate({
            description: 'Details of fields in a field configuration.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Fieldconfigurationscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanFieldConfigurationSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Fieldconfigurationscheme: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFieldConfigurationSchemeDetailsSchema))
    .output(Schema.toStandardSchemaV1(FieldConfigurationSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationschemeMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          fieldConfigurationSchemeId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ jsonSchemaExamples: [10020] }),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(50), Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanFieldConfigurationIssueTypeItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FieldconfigurationschemeProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          projectId: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanFieldConfigurationSchemeProjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeProject: t.procedure
    .input(Schema.toStandardSchemaV1(FieldConfigurationSchemeProjectAssociationSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'The description of the field configuration scheme.',
              writeOnly: true,
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'The name of the field configuration scheme. The name must be unique.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FieldconfigurationschemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FieldconfigurationschemeIdMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          mappings: Schema.Array(FieldConfigurationToIssueTypeMappingSchema)
            .check(Schema.isUnique())
            .annotate({
              description: 'Field configuration to issue type mappings.',
              writeOnly: true,
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FieldconfigurationschemeIdMappingDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueTypeIds: Schema.Array(Schema.String).annotate({
            description:
              'The list of issue type IDs. Must contain unique values not longer than 255 characters and not be empty. Maximum of 100 IDs.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Filter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          overrideSharePermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          approximateLastUsed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the filter.' }),
          ),
          editPermissions: Schema.optionalKey(
            Schema.Array(SharePermissionSchema).annotate({
              description: 'The groups and projects that can edit the filter.',
            }),
          ),
          favourite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the filter is selected as a favorite.',
            }),
          ),
          favouritedCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The count of how many users have selected this filter as a favorite, including the filter owner.',
                readOnly: true,
              }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier for the filter.',
              readOnly: true,
            }),
          ),
          jql: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the filter. Must be unique.' }),
          owner: Schema.optionalKey(
            UserSchema.annotate({
              description:
                'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
              readOnly: true,
            }),
          ),
          searchUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the filter.',
              readOnly: true,
            }),
          ),
          sharePermissions: Schema.optionalKey(
            Schema.Array(SharePermissionSchema).annotate({
              description: 'The groups and projects that the filter is shared with.',
            }),
          ),
          sharedUsers: Schema.optionalKey(
            UserListSchema.annotate({
              description:
                'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
              readOnly: true,
            }),
          ),
          subscriptions: Schema.optionalKey(
            FilterSubscriptionsListSchema.annotate({
              description: 'A paginated list of the users that are subscribed to the filter.',
              readOnly: true,
            }),
          ),
          viewUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterDefaultShareScope: t.procedure
    .output(Schema.toStandardSchemaV1(DefaultShareScopeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterDefaultShareScope: t.procedure
    .input(Schema.toStandardSchemaV1(DefaultShareScopeSchema))
    .output(Schema.toStandardSchemaV1(DefaultShareScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterFavourite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(FilterSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterMy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          includeFavourites: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FilterSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filterName: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          owner: Schema.optionalKey(Schema.String),
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          orderBy: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          expand: Schema.optionalKey(Schema.String),
          overrideSharePermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          isSubstringMatch: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanFilterDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
          overrideSharePermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
          overrideSharePermissions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          approximateLastUsed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "\\[Experimental\\] Approximate last used time. Returns the date and time when the filter was last used. Returns `null` if the filter hasn't been used after tracking was enabled. For performance reasons, timestamps aren't updated in real time and therefore may not be exactly accurate.",
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the filter.' }),
          ),
          editPermissions: Schema.optionalKey(
            Schema.Array(SharePermissionSchema).annotate({
              description: 'The groups and projects that can edit the filter.',
            }),
          ),
          favourite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the filter is selected as a favorite.',
            }),
          ),
          favouritedCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The count of how many users have selected this filter as a favorite, including the filter owner.',
                readOnly: true,
              }),
          ),
          jql: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The JQL query for the filter. For example, *project = SSP AND issuetype = Bug*.',
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the filter. Must be unique.' }),
          owner: Schema.optionalKey(
            UserSchema.annotate({
              description:
                'The user who owns the filter. This is defaulted to the creator of the filter, however Jira administrators can change the owner of a shared filter in the admin settings.',
              readOnly: true,
            }),
          ),
          searchUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "A URL to view the filter results in Jira, using the [Search for issues using JQL](#api-rest-api-3-filter-search-get) operation with the filter's JQL string to return the filter results. For example, *https://your-domain.atlassian.net/rest/api/3/search?jql=project+%3D+SSP+AND+issuetype+%3D+Bug*.",
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the filter.',
              readOnly: true,
            }),
          ),
          sharePermissions: Schema.optionalKey(
            Schema.Array(SharePermissionSchema).annotate({
              description: 'The groups and projects that the filter is shared with.',
            }),
          ),
          sharedUsers: Schema.optionalKey(
            UserListSchema.annotate({
              description:
                'A paginated list of the users that the filter is shared with. This includes users that are members of the groups or can browse the projects that the filter is shared with.',
              readOnly: true,
            }),
          ),
          subscriptions: Schema.optionalKey(
            FilterSubscriptionsListSchema.annotate({
              description: 'A paginated list of the users that are subscribed to the filter.',
              readOnly: true,
            }),
          ),
          viewUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'A URL to view the filter results in Jira, using the ID of the filter. For example, *https://your-domain.atlassian.net/issues/?filter=10100*.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ColumnItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          columns: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdFavourite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdFavourite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3FilterIdOwner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          accountId: Schema.String.annotate({ description: 'The account ID of the new owner.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SharePermissionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3FilterIdPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user account ID that the filter is shared with. For a request, specify the `accountId` property for the user.',
            }),
          ),
          groupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the group, which uniquely identifies the group across all Atlassian products.For example, *952d12c3-5b5b-4d04-bb32-44d383afc4b2*. Cannot be provided with `groupname`.',
            }),
          ),
          groupname: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the group to share the filter with. Set `type` to `group`. Please note that the name of a group is mutable, to reliably identify a group use `groupId`.',
            }),
          ),
          projectId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the project to share the filter with. Set `type` to `project`.',
            }),
          ),
          projectRoleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the project role to share the filter with. Set `type` to `projectRole` and the `projectId` for the project that the role is in.',
            }),
          ),
          rights: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The rights for the share permission.',
            }),
          ),
          type: Schema.Literals([
            'user',
            'project',
            'group',
            'projectRole',
            'global',
            'authenticated',
          ]).annotate({
            description:
              'The type of the share permission.Specify the type as follows:\n\n *  `user` Share with a user.\n *  `group` Share with a group. Specify `groupname` as well.\n *  `project` Share with a project. Specify `projectId` as well.\n *  `projectRole` Share with a project role in a project. Specify `projectId` and `projectRoleId` as well.\n *  `global` Share globally, including anonymous users. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.\n *  `authenticated` Share with all logged-in users. This shows as `loggedin` in the response. If set, this type overrides all existing share permissions and must be deleted before any non-global share permissions is set.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SharePermissionSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3FilterIdPermissionPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          permissionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharePermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3FilterIdPermissionPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          permissionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ForgePanelActionBulkAsync: t.procedure
    .input(Schema.toStandardSchemaV1(ForgePanelProjectPinRequestSchema))
    .output(Schema.toStandardSchemaV1(ForgePanelProjectPinAsyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ForgePanelActionBulkStatus: t.procedure
    .input(Schema.toStandardSchemaV1(ForgePanelProjectPinStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(ForgePanelProjectPinStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Group: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Group: t.procedure
    .input(Schema.toStandardSchemaV1(AddGroupBeanSchema))
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Group: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          swapGroup: Schema.optionalKey(Schema.String),
          swapGroupId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          groupId: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
              jsonSchemaExamples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'],
            }),
          )
            .check(Schema.isUnique())
            .annotate({ jsonSchemaExamples: ['3571b9a7-348f-414a-9087-8e1ea03a7df8'] }),
          groupName: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          accessType: Schema.optionalKey(Schema.String),
          applicationKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanGroupDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          includeInactiveUsers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanUserDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3GroupUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3GroupUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupname: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3GroupsPicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          excludeId: Schema.optionalKey(Schema.Array(Schema.String)),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          caseInsensitive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          userName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FoundGroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Groupuserpicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          showAvatar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fieldId: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(Schema.Array(Schema.String)),
          issueTypeId: Schema.optionalKey(Schema.Array(Schema.String)),
          avatarSize: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('xsmall'))),
          caseInsensitive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          excludeConnectAddons: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeAiAgents: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FoundUsersAndGroupsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3InstanceLicense: t.procedure
    .output(Schema.toStandardSchemaV1(LicenseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3InvalidJqlsAccessLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userAccountId: Schema.optionalKey(Schema.String),
          nextPageToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updateHistory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          preferFieldAssociatedErrors: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fields: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
            }),
          ),
          historyMetadata: Schema.optionalKey(
            HistoryMetadataSchema.annotate({ description: 'Additional issue history details.' }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(EntityPropertySchema).annotate({
              description: 'Details of issue properties to be add or update.',
            }),
          ),
          transition: Schema.optionalKey(
            IssueTransitionSchema.annotate({
              description:
                'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(FieldUpdateOperationSchema)).annotate({
              description:
                'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatedIssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueArchive: t.procedure
    .input(Schema.toStandardSchemaV1(IssueArchivalSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(IssueArchivalSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueArchive: t.procedure
    .input(Schema.toStandardSchemaV1(ArchiveIssueAsyncRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueBulk: t.procedure
    .input(Schema.toStandardSchemaV1(IssuesUpdateBeanSchema))
    .output(Schema.toStandardSchemaV1(CreatedIssuesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueBulkfetch: t.procedure
    .input(Schema.toStandardSchemaV1(BulkFetchIssueRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(BulkIssueResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIds: Schema.optionalKey(Schema.Array(Schema.String)),
          projectKeys: Schema.optionalKey(Schema.Array(Schema.String)),
          issuetypeIds: Schema.optionalKey(Schema.Array(Schema.String)),
          issuetypeNames: Schema.optionalKey(Schema.Array(Schema.String)),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueCreateMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageOfCreateMetaIssueTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypesIssueTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          issueTypeId: Schema.String,
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageOfCreateMetaIssueTypeWithFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLimitAdfReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isReturningKeys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fieldType: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueLimitReportResponseBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLimitReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isReturningKeys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueLimitReportResponseBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuePicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          currentJQL: Schema.optionalKey(Schema.String),
          currentIssueKey: Schema.optionalKey(Schema.String),
          currentProjectId: Schema.optionalKey(Schema.String),
          showSubTasks: Schema.optionalKey(Schema.Boolean),
          showSubTaskParent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssuePickerSuggestionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueProperties: t.procedure
    .input(Schema.toStandardSchemaV1(IssueEntityPropertiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssuePropertiesMulti: t.procedure
    .input(Schema.toStandardSchemaV1(MultiIssueEntityPropertiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuePropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          propertyKey: Schema.String,
          expression: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'EXPERIMENTAL. The Jira expression to calculate the value of the property. The value of the expression must be an object that can be converted to JSON, such as a number, boolean, string, list, or map. The context variables available to the expression are `issue` and `user`. Issues for which the expression returns a value whose JSON representation is longer than 32768 characters are ignored.',
            }),
          ),
          filter: Schema.optionalKey(
            IssueFilterForBulkPropertySetSchema.annotate({
              description: 'The bulk operation filter.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The value of the property. The value must be a [valid](https://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuePropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          propertyKey: Schema.String,
          currentValue: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The value of properties to perform the bulk operation on.',
            }),
          ),
          entityIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'List of issues to perform the bulk delete operation on.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueUnarchive: t.procedure
    .input(Schema.toStandardSchemaV1(IssueArchivalSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(IssueArchivalSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueWatching: t.procedure
    .input(Schema.toStandardSchemaV1(IssueListSchema))
    .output(Schema.toStandardSchemaV1(BulkIssueIsWatchingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          fields: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*all'))),
          ),
          fieldsByKeys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.optionalKey(Schema.String),
          properties: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('null'))),
          ),
          updateHistory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          failFast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          notifyUsers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          overrideScreenSecurity: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          overrideEditableFlag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          returnIssue: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          fields: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
            }),
          ),
          historyMetadata: Schema.optionalKey(
            HistoryMetadataSchema.annotate({ description: 'Additional issue history details.' }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(EntityPropertySchema).annotate({
              description: 'Details of issue properties to be add or update.',
            }),
          ),
          transition: Schema.optionalKey(
            IssueTransitionSchema.annotate({
              description:
                'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(FieldUpdateOperationSchema)).annotate({
              description:
                'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          deleteSubtasks: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyAssignee: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*. Required in requests.',
            }),
          ),
          accountType: Schema.optionalKey(
            Schema.Literals(['atlassian', 'app', 'customer', 'unknown']).annotate({
              description:
                'The user account type. Can take the following values:\n\n *  `atlassian` regular Atlassian user account\n *  `app` system account used for Connect applications and OAuth to represent external systems\n *  `customer` Jira Service Desk account representing an external service desk',
              readOnly: true,
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the user is active.', readOnly: true }),
          ),
          appType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The app type of the user account when accountType is 'app'. Can take the following values:\n\n *  `service` Service Account\n *  `agent` Rovo Agent Account\n *  `unknown` Unknown app type",
              readOnly: true,
            }),
          ),
          applicationRoles: Schema.optionalKey(
            SimpleListWrapperApplicationRoleSchema.annotate({
              description: 'The application roles the user is assigned to.',
              readOnly: true,
            }),
          ),
          avatarUrls: Schema.optionalKey(
            AvatarUrlsBeanSchema.annotate({
              description: 'The avatars of the user.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The display name of the user. Depending on the user’s privacy setting, this may return an alternative value.',
              readOnly: true,
            }),
          ),
          emailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the user. Depending on the user’s privacy setting, this may be returned as null.',
              readOnly: true,
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Expand options that include additional user details in the response.',
              readOnly: true,
            }),
          ),
          groups: Schema.optionalKey(
            SimpleListWrapperGroupNameSchema.annotate({
              description: 'The groups that the user belongs to.',
              readOnly: true,
            }),
          ),
          guest: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user is a guest.',
              readOnly: true,
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The locale of the user. Depending on the user’s privacy setting, this may be returned as null.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the user.',
              readOnly: true,
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The time zone specified in the user's profile. If the user's time zone is not visible to the current user (due to user's profile setting), or if a time zone has not been set, the instance's default time zone will be returned.",
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyChangelog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanChangelogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyChangelogList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          changelogIds: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          )
            .check(Schema.isUnique())
            .annotate({ description: 'The list of changelog IDs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageOfChangelogsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          orderBy: Schema.optionalKey(Schema.Literals(['created', '-created', '+created'])),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageOfCommentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          expand: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(
            UserDetailsSchema.annotate({
              description: 'The ID of the user who created the comment.',
              readOnly: true,
            }),
          ),
          body: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time at which the comment was created.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the comment.', readOnly: true }),
          ),
          jsdAuthorCanSeeRequest: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
              readOnly: true,
            }),
          ),
          jsdPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
              readOnly: true,
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(EntityPropertySchema).annotate({
              description: 'A list of comment properties. Optional on create and update.',
            }),
          ),
          renderedBody: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The rendered version of the comment.',
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL of the comment.', readOnly: true }),
          ),
          updateAuthor: Schema.optionalKey(
            UserDetailsSchema.annotate({
              description: 'The ID of the user who updated the comment last.',
              readOnly: true,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time at which the comment was updated last.',
              readOnly: true,
            }),
          ),
          visibility: Schema.optionalKey(
            VisibilitySchema.annotate({
              description:
                'The group or role to which this comment is visible. Optional on create and update.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          id: Schema.String,
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          id: Schema.String,
          notifyUsers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          overrideEditableFlag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          expand: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(
            UserDetailsSchema.annotate({
              description: 'The ID of the user who created the comment.',
              readOnly: true,
            }),
          ),
          body: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The comment text in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/).',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time at which the comment was created.',
              readOnly: true,
            }),
          ),
          jsdAuthorCanSeeRequest: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the comment was added from an email sent by a person who is not part of the issue. See [Allow external emails to be added as comments on issues](https://support.atlassian.com/jira-service-management-cloud/docs/allow-external-emails-to-be-added-as-comments-on-issues/)for information on setting up this feature.',
              readOnly: true,
            }),
          ),
          jsdPublic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the comment is visible in Jira Service Desk. Defaults to true when comments are created in the Jira Cloud Platform. This includes when the site doesn't use Jira Service Desk or the project isn't a Jira Service Desk project and, therefore, there is no Jira Service Desk for the issue to be visible on. To create a comment with its visibility in Jira Service Desk set to false, use the Jira Service Desk REST API [Create request comment](https://developer.atlassian.com/cloud/jira/service-desk/rest/#api-rest-servicedeskapi-request-issueIdOrKey-comment-post) operation.",
              readOnly: true,
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(EntityPropertySchema).annotate({
              description: 'A list of comment properties. Optional on create and update.',
            }),
          ),
          renderedBody: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The rendered version of the comment.',
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL of the comment.', readOnly: true }),
          ),
          updateAuthor: Schema.optionalKey(
            UserDetailsSchema.annotate({
              description: 'The ID of the user who updated the comment last.',
              readOnly: true,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time at which the comment was updated last.',
              readOnly: true,
            }),
          ),
          visibility: Schema.optionalKey(
            VisibilitySchema.annotate({
              description:
                'The group or role to which this comment is visible. Optional on create and update.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String, id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyEditmeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          overrideScreenSecurity: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          overrideEditableFlag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueUpdateMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyNotify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          htmlBody: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The HTML body of the email notification for the issue.',
            }),
          ),
          restrict: Schema.optionalKey(
            NotificationRecipientsRestrictionsSchema.annotate({
              description: 'Restricts the notifications to users with the specified permissions.',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subject of the email notification for the issue. If this is not specified, then the subject is set to the issue key and summary.',
            }),
          ),
          textBody: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The plain text body of the email notification for the issue.',
            }),
          ),
          to: Schema.optionalKey(
            NotificationRecipientsSchema.annotate({
              description: 'The recipients of the email notification for the issue.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyProperties: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          propertyKey: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
          globalId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([Schema.Array(RemoteIssueLinkSchema), RemoteIssueLinkSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          application: Schema.optionalKey(
            ApplicationSchema.annotate({
              description:
                'Details of the remote application the linked item is in. For example, trello.',
            }),
          ),
          globalId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
            }),
          ),
          object: RemoteObjectSchema.annotate({ description: 'Details of the item linked to.' }),
          relationship: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoteIssueLinkIdentifiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyRemotelink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
          globalId: Schema.String.annotate({
            jsonSchemaExamples: ['system=http://www.mycompany.com/support&id=1'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, linkId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoteIssueLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
          linkId: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
          application: Schema.optionalKey(
            ApplicationSchema.annotate({
              description:
                'Details of the remote application the linked item is in. For example, trello.',
            }),
          ),
          globalId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An identifier for the remote item in the remote system. For example, the global ID for a remote item in Confluence would consist of the app ID and page ID, like this: `appId=456&pageId=123`.\n\nSetting this field enables the remote issue link details to be updated or deleted using remote system and item details as the record identifier, rather than using the record's Jira ID.\n\nThe maximum length is 255 characters.",
            }),
          ),
          object: RemoteObjectSchema.annotate({ description: 'Details of the item linked to.' }),
          relationship: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of the relationship between the issue and the linked item. If not set, the relationship description "links to" is used in Jira.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
          linkId: Schema.String.annotate({ jsonSchemaExamples: ['10000'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyTransitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          expand: Schema.optionalKey(Schema.String),
          transitionId: Schema.optionalKey(Schema.String),
          skipRemoteOnlyCondition: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          includeUnavailableTransitions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          sortByOpsBarAndStatus: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransitionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyTransitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          preferFieldAssociatedErrors: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fields: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'List of issue screen fields to update, specifying the sub-field to update and its value for each field. This field provides a straightforward option when setting a sub-field. When multiple sub-fields or other operations are required, use `update`. Fields included in here cannot be included in `update`.',
            }),
          ),
          historyMetadata: Schema.optionalKey(
            HistoryMetadataSchema.annotate({ description: 'Additional issue history details.' }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(EntityPropertySchema).annotate({
              description: 'Details of issue properties to be add or update.',
            }),
          ),
          transition: Schema.optionalKey(
            IssueTransitionSchema.annotate({
              description:
                'Details of a transition. Required when performing a transition, optional when creating or editing an issue.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(FieldUpdateOperationSchema)).annotate({
              description:
                'A Map containing the field field name and a list of operations to perform on the issue screen field. Note that fields included in here cannot be included in `fields`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(VotesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyVotes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(WatchersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, body: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWatchers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5000)),
          ),
          startedAfter: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          startedBefore: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageOfWorklogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          notifyUsers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          adjustEstimate: Schema.Literals(['new', 'leave', 'manual', 'auto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('auto')),
          ),
          newEstimate: Schema.optionalKey(Schema.String),
          reduceBy: Schema.optionalKey(Schema.String),
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          overrideEditableFlag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          author: Schema.optionalKey(
            UserDetailsSchema.annotate({
              description: 'Details of the user who created the worklog.',
              readOnly: true,
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The datetime on which the worklog was created.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the worklog record.',
              readOnly: true,
            }),
          ),
          issueId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the issue this worklog is for.',
              readOnly: true,
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(EntityPropertySchema).annotate({
              description:
                'Details of properties for the worklog. Optional when creating or updating a worklog.',
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the worklog item.',
              readOnly: true,
            }),
          ),
          started: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
            }),
          ),
          timeSpent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
            }),
          ),
          timeSpentSeconds: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
              }),
          ),
          updateAuthor: Schema.optionalKey(
            UserDetailsSchema.annotate({
              description: 'Details of the user who last updated the worklog.',
              readOnly: true,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The datetime on which the worklog was last updated.',
              readOnly: true,
            }),
          ),
          visibility: Schema.optionalKey(
            VisibilitySchema.annotate({
              description:
                'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorklogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          adjustEstimate: Schema.Literals(['leave', 'auto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('auto')),
          ),
          overrideEditableFlag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          ids: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          )
            .check(Schema.isUnique())
            .annotate({ description: 'A list of worklog IDs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueIssueIdOrKeyWorklogMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          adjustEstimate: Schema.Literals(['leave', 'auto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('auto')),
          ),
          overrideEditableFlag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          ids: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'A list of worklog IDs.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          id: Schema.String,
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorklogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          id: Schema.String,
          notifyUsers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          adjustEstimate: Schema.Literals(['new', 'leave', 'manual', 'auto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('auto')),
          ),
          newEstimate: Schema.optionalKey(Schema.String),
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          overrideEditableFlag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          author: Schema.optionalKey(
            UserDetailsSchema.annotate({
              description: 'Details of the user who created the worklog.',
              readOnly: true,
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'A comment about the worklog in [Atlassian Document Format](https://developer.atlassian.com/cloud/jira/platform/apis/document/structure/). Optional when creating or updating a worklog.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The datetime on which the worklog was created.',
              readOnly: true,
            }),
          ),
          issueId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the issue this worklog is for.',
              readOnly: true,
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(EntityPropertySchema).annotate({
              description:
                'Details of properties for the worklog. Optional when creating or updating a worklog.',
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the worklog item.',
              readOnly: true,
            }),
          ),
          started: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The datetime on which the worklog effort was started. Required when creating a worklog. Optional when updating a worklog.',
            }),
          ),
          timeSpent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The time spent working on the issue as days (\\#d), hours (\\#h), or minutes (\\#m or \\#). Required when creating a worklog if `timeSpentSeconds` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpentSecond` is provided.",
            }),
          ),
          timeSpentSeconds: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "The time in seconds spent working on the issue. Required when creating a worklog if `timeSpent` isn't provided. Optional when updating a worklog. Cannot be provided if `timeSpent` is provided.",
              }),
          ),
          updateAuthor: Schema.optionalKey(
            UserDetailsSchema.annotate({
              description: 'Details of the user who last updated the worklog.',
              readOnly: true,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The datetime on which the worklog was last updated.',
              readOnly: true,
            }),
          ),
          visibility: Schema.optionalKey(
            VisibilitySchema.annotate({
              description:
                'Details about any restrictions in the visibility of the worklog. Optional when creating or updating a worklog.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorklogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          id: Schema.String,
          notifyUsers: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          adjustEstimate: Schema.Literals(['new', 'leave', 'manual', 'auto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('auto')),
          ),
          newEstimate: Schema.optionalKey(Schema.String),
          increaseBy: Schema.optionalKey(Schema.String),
          overrideEditableFlag: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueIdOrKey: Schema.String, worklogId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          worklogId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          worklogId: Schema.String,
          propertyKey: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueIdOrKey: Schema.String,
          worklogId: Schema.String,
          propertyKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueLink: t.procedure
    .input(Schema.toStandardSchemaV1(LinkIssueRequestJsonBeanSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLinkLinkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String })))
    .output(Schema.toStandardSchemaV1(IssueLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueLinkLinkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ linkId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLinkType: t.procedure
    .output(Schema.toStandardSchemaV1(IssueLinkTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssueLinkType: t.procedure
    .input(Schema.toStandardSchemaV1(IssueLinkTypeSchema))
    .output(Schema.toStandardSchemaV1(IssueLinkTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueLinkTypeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(IssueLinkTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueLinkTypeId: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `name` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is read only.",
            }),
          ),
          inward: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the issue link type inward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the issue link type and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is the type of issue link. Required on create when `id` isn't provided. Otherwise, read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.",
            }),
          ),
          outward: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the issue link type outward link and is used as follows:\n\n *  In the [ issueLink](#api-rest-api-3-issueLink-post) resource it is read only.\n *  In the [ issueLinkType](#api-rest-api-3-issueLinkType-post) resource it is required on create and optional on update. Otherwise, read only.',
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the issue link type. Read only.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueLinkTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssueLinkTypeIssueLinkTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueLinkTypeId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesArchiveExport: t.procedure
    .input(Schema.toStandardSchemaV1(ArchivedIssuesFilterRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportArchivedIssuesTaskProgressResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuesecurityschemes: t.procedure
    .output(Schema.toStandardSchemaV1(SecuritySchemesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issuesecurityschemes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIssueSecuritySchemeDetailsSchema))
    .output(Schema.toStandardSchemaV1(SecuritySchemeIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          schemeId: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          onlyDefault: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanSecurityLevelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesLevelDefault: t.procedure
    .input(Schema.toStandardSchemaV1(SetDefaultLevelsRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesLevelMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          schemeId: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          levelId: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanSecurityLevelMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          issueSecuritySchemeId: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isUnique()),
          ),
          projectId: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueSecuritySchemeToProjectMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesProject: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateSecuritySchemeWithProjectDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          id: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          projectId: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanSecuritySchemeWithProjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecuritySchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The description of the security scheme scheme.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({
              description: 'The name of the security scheme scheme. Must be unique.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueSecuritySchemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          issueSecurityLevelId: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isUnique()),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueSecurityLevelMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schemeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.String,
          levels: Schema.optionalKey(
            Schema.Array(SecuritySchemeLevelBeanSchema).annotate({
              description:
                'The list of scheme levels which should be added to the security scheme.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.String,
          levelId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The description of the issue security scheme level.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({
              description: 'The name of the issue security scheme level. Must be unique.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.String,
          levelId: Schema.String,
          replaceWith: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            schemeId: Schema.String,
            levelId: Schema.String,
            members: Schema.optionalKey(
              Schema.Array(SecuritySchemeLevelMemberBeanSchema).annotate({
                description:
                  'The list of level members which should be added to the issue security scheme level.',
                writeOnly: true,
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => ['securitySchemeLevelMembers'].every((key) => key in input)),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMemberMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ schemeId: Schema.String, levelId: Schema.String, memberId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetype: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueTypeDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issuetype: t.procedure
    .input(Schema.toStandardSchemaV1(IssueTypeCreateBeanSchema))
    .output(Schema.toStandardSchemaV1(IssueTypeDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          level: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueTypeDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(IssueTypeDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          avatarId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID of an issue type avatar. This can be obtained be obtained from the following endpoints:\n\n *  [System issue type avatar IDs only](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-avatar-type-system-get)\n *  [System and custom issue type avatar IDs](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-avatars/#api-rest-api-3-universal-avatar-type-type-owner-entityid-get)',
              }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the issue type.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique name for the issue type. The maximum length is 60 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTypeDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          alternativeIssueTypeId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIdAlternatives: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueTypeDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssuetypeIdAvatar2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          x: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          y: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvatarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIssueTypeIdProperties: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueTypeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueTypeId: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeId: Schema.String,
          propertyKey: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ issueTypeId: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetypescheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          orderBy: Schema.Literals(['name', '-name', '+name', 'id', '-id', '+id']).pipe(
            Schema.withDecodingDefault(Effect.succeed('id')),
          ),
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          queryString: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueTypeSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issuetypescheme: t.procedure
    .input(Schema.toStandardSchemaV1(IssueTypeSchemeDetailsSchema))
    .output(Schema.toStandardSchemaV1(IssueTypeSchemeIDSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeschemeMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          issueTypeSchemeId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueTypeSchemeMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypeschemeProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          projectId: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueTypeSchemeProjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeProject: t.procedure
    .input(Schema.toStandardSchemaV1(IssueTypeSchemeProjectAssociationSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          defaultIssueTypeId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the default issue type of the issue type scheme.',
              writeOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the issue type scheme. The maximum length is 4000 characters.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the issue type scheme. The name must be unique. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetype: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueTypeIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
            description: 'The list of issue type IDs.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the issue type to place the moved issue types after. Required if `position` isn't provided.",
              writeOnly: true,
            }),
          ),
          issueTypeIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
            description:
              'A list of the issue type IDs to move. The order of the issue type IDs in the list is the order they are given after the move.',
            writeOnly: true,
          }),
          position: Schema.optionalKey(
            Schema.Literals(['First', 'Last']).annotate({
              description:
                "The position the issue types should be moved to. Required if `after` isn't provided.",
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeSchemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueTypeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Issuetypescreenscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          queryString: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          orderBy: Schema.Literals(['name', '-name', '+name', 'id', '-id', '+id']).pipe(
            Schema.withDecodingDefault(Effect.succeed('id')),
          ),
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueTypeScreenSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Issuetypescreenscheme: t.procedure
    .input(Schema.toStandardSchemaV1(IssueTypeScreenSchemeDetailsSchema))
    .output(Schema.toStandardSchemaV1(IssueTypeScreenSchemeIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          issueTypeScreenSchemeId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueTypeScreenSchemeItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          projectId: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanIssueTypeScreenSchemesProjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeProject: t.procedure
    .input(Schema.toStandardSchemaV1(IssueTypeScreenSchemeProjectAssociationSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeScreenSchemeId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the issue type screen scheme. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the issue type screen scheme. The name must be unique. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ issueTypeScreenSchemeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeScreenSchemeId: Schema.String,
          issueTypeMappings: Schema.Array(IssueTypeScreenSchemeMappingSchema).annotate({
            description:
              'The list of issue type to screen scheme mappings. A *default* entry cannot be specified because a default entry is added when an issue type screen scheme is created.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeScreenSchemeId: Schema.String,
          screenSchemeId: Schema.String.annotate({
            description: 'The ID of the screen scheme.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeScreenSchemeId: Schema.String,
          issueTypeIds: Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({
            description: 'The list of issue type IDs.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issueTypeScreenSchemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanProjectDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlAutocompletedata: t.procedure
    .output(Schema.toStandardSchemaV1(JQLReferenceDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlAutocompletedata: t.procedure
    .input(Schema.toStandardSchemaV1(SearchAutoCompleteFilterSchema))
    .output(Schema.toStandardSchemaV1(JQLReferenceDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlAutocompletedataSuggestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['reporter'] }),
          ),
          fieldValue: Schema.optionalKey(Schema.String),
          predicateName: Schema.optionalKey(Schema.String),
          predicateValue: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'EXPERIMENTAL. A hint for the maximum number of suggestions to return. Capped at 50 and may be ignored, in which case the default of 15 is used.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutoCompleteSuggestionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3JqlFunctionComputation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          functionKey: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          orderBy: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBean2JqlFunctionPrecomputationBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlFunctionComputation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skipNotFoundPrecomputations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          values: Schema.optionalKey(Schema.Array(JqlFunctionPrecomputationUpdateBeanSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JqlFunctionPrecomputationUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlFunctionComputationSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderBy: Schema.optionalKey(Schema.String),
          precomputationIDs: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ writeOnly: true })).annotate({ writeOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JqlFunctionPrecomputationGetByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlMatch: t.procedure
    .input(Schema.toStandardSchemaV1(IssuesAndJQLQueriesSchema))
    .output(Schema.toStandardSchemaV1(IssueMatchesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlParse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validation: Schema.Literals(['strict', 'warn', 'none']).pipe(
            Schema.withDecodingDefault(Effect.succeed('strict')),
          ),
          queries: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ).annotate({ description: 'A list of queries to parse.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParsedJqlQueriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlPdcleaner: t.procedure
    .input(Schema.toStandardSchemaV1(JQLPersonalDataMigrationRequestSchema))
    .output(Schema.toStandardSchemaV1(ConvertedJQLQueriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3JqlSanitize: t.procedure
    .input(Schema.toStandardSchemaV1(JqlQueriesToSanitizeSchema))
    .output(Schema.toStandardSchemaV1(SanitizedJqlQueriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Label: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
          query: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanStringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3LicenseApproximateLicenseCount: t.procedure
    .output(Schema.toStandardSchemaV1(LicenseMetricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3LicenseApproximateLicenseCountProductApplicationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationKey: Schema.Literals([
            'jira-core',
            'jira-product-discovery',
            'jira-software',
            'jira-servicedesk',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseMetricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Mypermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKey: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(Schema.String),
          issueKey: Schema.optionalKey(Schema.String),
          issueId: Schema.optionalKey(Schema.String),
          permissions: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['BROWSE_PROJECTS,EDIT_ISSUES'] }),
          ),
          projectUuid: Schema.optionalKey(Schema.String),
          projectConfigurationUuid: Schema.optionalKey(Schema.String),
          commentId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Mypreferences: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3Mypreferences: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, body: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Mypreferences: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3MypreferencesLocale: t.procedure
    .output(Schema.toStandardSchemaV1(LocaleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3MypreferencesLocale: t.procedure
    .input(Schema.toStandardSchemaV1(LocaleSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Myself: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Notificationscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          id: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          projectId: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          onlyDefault: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanNotificationSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Notificationscheme: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNotificationSchemeDetailsSchema))
    .output(Schema.toStandardSchemaV1(NotificationSchemeIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3NotificationschemeProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          notificationSchemeId: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          projectId: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3NotificationschemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3NotificationschemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({
              description: 'The description of the notification scheme.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The name of the notification scheme. Must be unique.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3NotificationschemeIdNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          notificationSchemeEvents: Schema.Array(NotificationSchemeEventDetailsSchema).annotate({
            description:
              'The list of notifications which should be added to the notification scheme.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3NotificationschemeNotificationSchemeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ notificationSchemeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ notificationSchemeId: Schema.String, notificationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Permissions: t.procedure
    .output(Schema.toStandardSchemaV1(PermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PermissionsCheck: t.procedure
    .input(Schema.toStandardSchemaV1(BulkPermissionsRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(BulkPermissionGrantsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PermissionsProject: t.procedure
    .input(Schema.toStandardSchemaV1(PermissionsKeysBeanSchema))
    .output(Schema.toStandardSchemaV1(PermittedProjectsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Permissionscheme: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(PermissionSchemesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Permissionscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description for the permission scheme.' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the permission scheme.', readOnly: true }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the permission scheme. Must be unique.',
          }),
          permissions: Schema.optionalKey(
            Schema.Array(PermissionGrantSchema).annotate({
              description:
                'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
            }),
          ),
          scope: Schema.optionalKey(
            ScopeSchema.annotate({ description: 'The scope of the permission scheme.' }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the permission scheme.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description for the permission scheme.' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the permission scheme.', readOnly: true }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the permission scheme. Must be unique.',
          }),
          permissions: Schema.optionalKey(
            Schema.Array(PermissionGrantSchema).annotate({
              description:
                'The permission scheme to create or update. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more information.',
            }),
          ),
          scope: Schema.optionalKey(
            ScopeSchema.annotate({ description: 'The scope of the permission scheme.' }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the permission scheme.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PermissionschemeSchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeIdPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionGrantsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PermissionschemeSchemeIdPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
          holder: Schema.optionalKey(
            PermissionHolderSchema.annotate({
              description:
                'The user or group being granted the permission. It consists of a `type`, a type-dependent `parameter` and a type-dependent `value`. See [Holder object](../api-group-permission-schemes/#holder-object) in *Get all permission schemes* for more information.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The ID of the permission granted details.',
                readOnly: true,
              }),
          ),
          permission: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The permission to grant. This permission can be one of the built-in permissions or a custom permission added by an app. See [Built-in permissions](../api-group-permission-schemes/#built-in-permissions) in *Get all permission schemes* for more information about the built-in permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information about custom permissions.',
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the permission granted details.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionGrantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PermissionschemeSchemeIdPermissionPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          permissionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionGrantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PermissionschemeSchemeIdPermissionPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          permissionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeTrashed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          includeArchived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageWithCursorGetPlanResponseForPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          useGroupId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          crossProjectReleases: Schema.optionalKey(
            Schema.Array(CreateCrossProjectReleaseRequestSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'The cross-project releases to include in the plan.' }),
          ),
          customFields: Schema.optionalKey(
            Schema.Array(CreateCustomFieldRequestSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'The custom fields for the plan.' }),
          ),
          exclusionRules: Schema.optionalKey(
            CreateExclusionRulesRequestSchema.annotate({
              description: 'The exclusion rules for the plan.',
            }),
          ),
          issueSources: Schema.Array(CreateIssueSourceRequestSchema)
            .check(Schema.isUnique())
            .annotate({ description: 'The issue sources to include in the plan.' }),
          leadAccountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The account ID of the plan lead.' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The plan name.' }),
          permissions: Schema.optionalKey(
            Schema.Array(CreatePermissionRequestSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'The permissions for the plan.' }),
          ),
          scheduling: CreateSchedulingRequestSchema.annotate({
            description: 'The scheduling settings for the plan.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          useGroupId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPlanResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          useGroupId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          name: Schema.String.annotate({ description: 'The plan name.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          cursor: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageWithCursorGetTeamResponseForPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdTeamAtlassian: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          capacity: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The capacity for the Atlassian team.' }),
          ),
          id: Schema.String.annotate({ description: 'The Atlassian team ID.' }),
          issueSourceId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the issue source for the Atlassian team.' }),
          ),
          planningStyle: Schema.Literals(['Scrum', 'Kanban']).annotate({
            description:
              'The planning style for the Atlassian team. This must be "Scrum" or "Kanban".',
          }),
          sprintLength: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The sprint length for the Atlassian team.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          atlassianTeamId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAtlassianTeamResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          atlassianTeamId: Schema.String,
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          atlassianTeamId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PlansPlanPlanIdTeamPlanonly: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          capacity: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The capacity for the plan-only team.' }),
          ),
          issueSourceId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the issue source for the plan-only team.' }),
          ),
          memberAccountIds: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({ description: 'The account IDs of the plan-only team members.' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The plan-only team name.' }),
          planningStyle: Schema.Literals(['Scrum', 'Kanban']).annotate({
            description:
              'The planning style for the plan-only team. This must be "Scrum" or "Kanban".',
          }),
          sprintLength: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The sprint length for the plan-only team.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          planOnlyTeamId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPlanOnlyTeamResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          planOnlyTeamId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          planOnlyTeamId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PlansPlanPlanIdTrash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Policies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PoliciesProjectProjectIdOrKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(StatePolicyDocumentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PoliciesProjectProjectIdOrKeyPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          policyIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PoliciesProjectProjectIdOrKeyRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          ruleTypeIds: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(StatePolicyRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesProjectProjectIdOrKeyValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          policyIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesPolicyIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String,
          projectIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkPolicyOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PoliciesPolicyIdRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String,
          projectIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkPolicyOperationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Priority: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PrioritySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Priority: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePriorityDetailsSchema))
    .output(Schema.toStandardSchemaV1(PriorityIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityDefault: t.procedure
    .input(Schema.toStandardSchemaV1(SetDefaultPriorityRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityMove: t.procedure
    .input(Schema.toStandardSchemaV1(ReorderIssuePrioritiesSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PrioritySearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          id: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
          projectId: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ),
          priorityName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          onlyDefault: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanPrioritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PrioritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          avatarId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID for the avatar for the priority. This parameter is nullable and both iconUrl and avatarId cannot be defined.',
                writeOnly: true,
              }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The description of the priority.', writeOnly: true }),
          ),
          iconUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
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
            ).annotate({
              description:
                'The URL of an icon for the priority. Accepted protocols are HTTP and HTTPS. Built in icons can also be used. Both iconUrl and avatarId cannot be defined.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 60, {
                  expected: 'a string of at most 60 characters',
                }),
              ),
            ).annotate({
              description: 'The name of the priority. Must be unique.',
              writeOnly: true,
            }),
          ),
          statusColor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The status color of the priority in 3-digit or 6-digit hexadecimal format.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PriorityId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Priorityscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          priorityId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          schemeId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          schemeName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          onlyDefault: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          orderBy: Schema.Literals(['name', '+name', '-name']).pipe(
            Schema.withDecodingDefault(Effect.succeed('+name')),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Priorityscheme: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePrioritySchemeDetailsSchema))
    .output(Schema.toStandardSchemaV1(PrioritySchemeIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3PriorityschemeMappings: t.procedure
    .input(Schema.toStandardSchemaV1(SuggestedMappingsRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(PageBeanPriorityWithSequenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemePrioritiesAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          schemeId: Schema.String,
          exclude: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanPriorityWithSequenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3PriorityschemeSchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          defaultPriorityId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The default priority of the scheme.', writeOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4000, {
                expected: 'a string of at most 4000 characters',
              }),
            ).annotate({ description: 'The description of the priority scheme.', writeOnly: true }),
          ),
          mappings: Schema.optionalKey(
            PriorityMappingSchema.annotate({
              description:
                "Instructions to migrate the priorities of issues.\n\n`in` mappings are used to migrate the priorities of issues to priorities used within the priority scheme.\n\n`out` mappings are used to migrate the priorities of issues to priorities not used within the priority scheme.\n\n *  When **priorities** are **added** to the priority scheme, no mapping needs to be provided as the new priorities are not used by any issues.\n *  When **priorities** are **removed** from the priority scheme, issues that are using those priorities must be migrated to new priorities used by the priority scheme.\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **added** to the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities used by the priority scheme. This can occur when the current scheme does not use all the priorities in the project(s)' priority scheme(s).\n    \n     *  An `in` mapping must be provided for each of these priorities.\n *  When **projects** are **removed** from the priority scheme, the priorities of issues in those projects might need to be migrated to new priorities within the **Default Priority Scheme** that are not used by the priority scheme. This can occur when the **Default Priority Scheme** does not use all the priorities within the current scheme.\n    \n     *  An `out` mapping must be provided for each of these priorities.\n\nFor more information on `in` and `out` mappings, see the child properties documentation for the `PriorityMapping` object below.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The name of the priority scheme. Must be unique.',
              writeOnly: true,
            }),
          ),
          priorities: Schema.optionalKey(
            UpdatePrioritiesInSchemeRequestBeanSchema.annotate({
              description: 'The priorities in the scheme.',
            }),
          ),
          projects: Schema.optionalKey(
            UpdateProjectsInSchemeRequestBeanSchema.annotate({
              description: 'The projects in the scheme.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePrioritySchemeResponseBeanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3PriorityschemeSchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schemeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemeSchemeIdPriorities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          schemeId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanPriorityWithSequenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3PriorityschemeSchemeIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          projectId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          schemeId: Schema.String,
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Project: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          recent: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          properties: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Project: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProjectDetailsSchema))
    .output(Schema.toStandardSchemaV1(ProjectIdentifiersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectCustomTemplateCreateRequestDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectTemplateEditTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(EditTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTemplateLiveTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(Schema.String),
          templateKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectTemplateModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectTemplateRemoveTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectTemplateSaveTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(SaveTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(SaveTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectRecent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          properties: Schema.optionalKey(Schema.Array(StringListSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          orderBy: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('key'))),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          keys: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          query: Schema.optionalKey(Schema.String),
          typeKey: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          action: Schema.Literals(['view', 'browse', 'edit', 'create']).pipe(
            Schema.withDecodingDefault(Effect.succeed('view')),
          ),
          expand: Schema.optionalKey(Schema.String),
          status: Schema.Array(
            Schema.Literals(['live', 'archived', 'deleted']).pipe(
              Schema.withDecodingDefault(Effect.succeed('live')),
            ),
          ),
          properties: Schema.optionalKey(Schema.Array(StringListSchema)),
          propertyQuery: Schema.optionalKey(Schema.String),
          nullsLast: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'EXPERIMENTAL. Sort projects without a last issue update last when ordering by lastIssueUpdatedTime. Ignored for other orderBy fields. Requires expand=insight.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectType: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTypeAccessible: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTypeProjectTypeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectTypeKey: Schema.Literals([
            'software',
            'service_desk',
            'business',
            'product_discovery',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectTypeProjectTypeKeyAccessible: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectTypeKey: Schema.Literals([
            'software',
            'service_desk',
            'business',
            'product_discovery',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          expand: Schema.optionalKey(Schema.String),
          properties: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10001'] }),
          expand: Schema.optionalKey(Schema.String),
          assigneeType: Schema.optionalKey(
            Schema.Literals(['PROJECT_LEAD', 'UNASSIGNED']).annotate({
              description: 'The default assignee when creating issues for this project.',
            }),
          ),
          avatarId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: "An integer value for the project's avatar." }),
          ),
          categoryId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "The ID of the project's category. A complete list of category IDs is found using the [Get all project categories](#api-rest-api-3-projectCategory-get) operation. To remove the project category from the project, set the value to `-1.`",
              }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A brief description of the project.' }),
          ),
          issueSecurityScheme: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID of the issue security scheme for the project, which enables you to control who can and cannot view issues. Use the [Get issue security schemes](#api-rest-api-3-issuesecurityschemes-get) resource to get all issue security scheme IDs.',
              }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Project keys must be unique and start with an uppercase letter followed by one or more uppercase alphanumeric characters. The maximum length is 10 characters.',
            }),
          ),
          lead: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This parameter is deprecated because of privacy changes. Use `leadAccountId` instead. See the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. The user name of the project lead. Cannot be provided with `leadAccountId`.',
            }),
          ),
          leadAccountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'The account ID of the project lead. Cannot be provided with `lead`.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the project.' }),
          ),
          notificationScheme: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID of the notification scheme for the project. Use the [Get notification schemes](#api-rest-api-3-notificationscheme-get) resource to get a list of notification scheme IDs.',
              }),
          ),
          permissionScheme: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID of the permission scheme for the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to see a list of all permission scheme IDs.',
              }),
          ),
          releasedProjectKeys: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'Previous project keys to be released from the current project. Released keys must belong to the current project and not contain the current project key',
              }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A link to information about this project, such as project documentation',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String.annotate({ jsonSchemaExamples: ['10001'] }),
          enableUndo: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          fileName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The file name of the avatar icon. Returned for system avatars.',
              readOnly: true,
            }),
          ),
          id: Schema.String.annotate({ description: 'The ID of the avatar.' }),
          isDeletable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the avatar can be deleted.',
              readOnly: true,
            }),
          ),
          isSelected: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the avatar is used in Jira. For example, shown as a project's avatar.",
              readOnly: true,
            }),
          ),
          isSystemAvatar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the avatar is a system avatar.',
              readOnly: true,
            }),
          ),
          owner: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The owner of the avatar. For a system avatar the owner is null (and nothing is returned). For non-system avatars this is the appropriate identifier, such as the ID for a project or the account ID for a user.',
              readOnly: true,
            }),
          ),
          urls: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                readOnly: true,
              }),
            ).annotate({ description: 'The list of avatar icon URLs.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyAvatarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyAvatar2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          x: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          y: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvatarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyAvatars: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectAvatarsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyClassificationConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.String.annotate({ description: 'The ID of the project classification.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyComponent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals([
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
          componentSource: Schema.Literals(['jira', 'compass', 'auto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('jira')),
          ),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanComponentWithIssueCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          componentSource: Schema.Literals(['jira', 'compass', 'auto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('jira')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectComponentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyFeatures: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContainerForProjectFeaturesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          featureKey: Schema.String,
          state: Schema.optionalKey(
            Schema.Literals(['ENABLED', 'DISABLED', 'COMING_SOON']).annotate({
              description: 'The feature state.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerForProjectFeaturesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyProperties: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          propertyKey: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectIdOrKey: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyRestore: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRole: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          excludeInactiveUsers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          categorisedActors: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
              description:
                'The actors to add to the project role.\n\nAdd groups using:\n\n *  `atlassian-group-role-actor` and a list of group names.\n *  `atlassian-group-role-actor-id` and a list of group IDs.\n\nAs a group\'s name can change, use of `atlassian-group-role-actor-id` is recommended. For example, `"atlassian-group-role-actor-id":["eef79f81-0b89-4fca-a736-4be531a10869","77f6ab39-e755-4570-a6ae-2d7a8df0bcb8"]`.\n\nAdd users using `atlassian-user-role-actor` and a list of account IDs. For example, `"atlassian-user-role-actor":["12345678-9abc-def1-2345-6789abcdef12", "abcdef12-3456-789a-bcde-f123456789ab"]`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          group: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The name of the group to add. This parameter cannot be used with the `groupId` parameter. As a group's name can change, use of `groupId` is recommended.",
            }),
          ),
          groupId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The ID of the group to add. This parameter cannot be used with the `group` parameter.',
            }),
          ),
          user: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user account ID of the user to add.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectProjectIdOrKeyRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          user: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          group: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyRoledetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          currentMember: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          excludeConnectAddons: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          excludeOtherServiceRoles: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectRoleDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyStatuses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectIdOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueTypeWithStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIdOrKey: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals([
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
          query: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdOrKeyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectIdOrKey: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VersionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectEmailAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectIdEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          emailAddress: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email address.' }),
          ),
          emailAddressStatus: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'When using a custom domain, the status of the email address.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectIdHierarchy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectIssueTypeHierarchySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelscheme: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectKeyOrId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SecuritySchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdNotificationscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKeyOrId: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdPermissionscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectKeyOrId: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectProjectKeyOrIdPermissionscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectKeyOrId: Schema.String,
          expand: Schema.optionalKey(Schema.String),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The ID of the permission scheme to associate with the project. Use the [Get all permission schemes](#api-rest-api-3-permissionscheme-get) resource to get a list of permission scheme IDs.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectProjectKeyOrIdSecuritylevel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectKeyOrId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectIssueSecurityLevelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectCategory: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ProjectCategory: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectCategorySchema))
    .output(Schema.toStandardSchemaV1(ProjectCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ProjectCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the project category.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the project category. Required on create, optional on update.',
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the project category.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatedProjectCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ProjectCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectsFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description:
                'The index of the first item to return in a page of results (page offset).',
            }),
          maxResults: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'The maximum number of items to return per page.' }),
          projectId: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The IDs of projects to return fields for.' }),
          ).annotate({
            description: 'The IDs of projects to return fields for.',
            jsonSchemaExamples: [[10000, 10001]],
          }),
          workTypeId: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The IDs of work types (issue types) to return fields for.',
              }),
          ).annotate({
            description: 'The IDs of work types (issue types) to return fields for.',
            jsonSchemaExamples: [[10000, 10001]],
          }),
          fieldId: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  'The IDs of fields to return. If not provided, all fields are returned.',
                jsonSchemaExamples: ['["summary","description"]'],
              }),
            ).annotate({
              description: 'The IDs of fields to return. If not provided, all fields are returned.',
              jsonSchemaExamples: [['summary', 'description']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBean2ProjectFieldBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HSP'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ErrorCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateValidProjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['HSP'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ProjectvalidateValidProjectName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Redact: t.procedure
    .input(Schema.toStandardSchemaV1(BulkRedactionRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RedactStatusJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(RedactionJobStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Resolution: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ResolutionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Resolution: t.procedure
    .input(Schema.toStandardSchemaV1(CreateResolutionDetailsSchema))
    .output(Schema.toStandardSchemaV1(ResolutionIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionDefault: t.procedure
    .input(Schema.toStandardSchemaV1(SetDefaultResolutionRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionMove: t.procedure
    .input(Schema.toStandardSchemaV1(ReorderIssueResolutionsRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ResolutionSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          maxResults: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('50'))),
          id: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
          onlyDefault: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanResolutionJsonBeanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ResolutionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResolutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ResolutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The description of the resolution.', writeOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ).annotate({
            description: 'The name of the resolution. Must be unique.',
            writeOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ResolutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          replaceWith: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Role: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Role: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUpdateRoleRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3RoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3RoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A description of the project role. Required when fully updating a project role. Optional when creating or partially updating a project role.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the project role. Must be unique. Cannot begin or end with whitespace. The maximum length is 255 characters. Required when creating a project role. Optional when partially updating a project role.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3RoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          swap: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3RoleIdActors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3RoleIdActors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          group: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The name of the group to add as a default actor. This parameter cannot be used with the `groupId` parameter. As a group\'s name can change,use of `groupId` is recommended. This parameter accepts a comma-separated list. For example, `"group":["project-admin", "jira-developers"]`.',
            }),
          ),
          groupId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The ID of the group to add as a default actor. This parameter cannot be used with the `group` parameter This parameter accepts a comma-separated list. For example, `"groupId":["77f6ab39-e755-4570-a6ae-2d7a8df0bcb8", "0c011f85-69ed-49c4-a801-3b18d0f771bc"]`.',
            }),
          ),
          user: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The account IDs of the users to add as default actors. This parameter accepts a comma-separated list. For example, `"user":["5b10a2844c20165700ede21g", "5b109f2e9729b51b54dc274d"]`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3RoleIdActors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          user: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          groupId: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Screens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          queryString: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          scope: Schema.optionalKey(
            Schema.Array(Schema.Literals(['GLOBAL', 'TEMPLATE', 'PROJECT'])).check(
              Schema.isUnique(),
            ),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literals(['name', '-name', '+name', 'id', '-id', '+id']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanScreenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Screens: t.procedure
    .input(Schema.toStandardSchemaV1(ScreenDetailsSchema))
    .output(Schema.toStandardSchemaV1(ScreenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensAddToDefaultFieldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fieldId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensTabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          tabId: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResult: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreensScreenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the screen. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the screen. The name must be unique. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScreenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdAvailableFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScreenableFieldSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdTabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          projectKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScreenableTabSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the screen tab.', readOnly: true }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the screen tab. The maximum length is 255 characters.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScreenableTabSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreensScreenIdTabsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          tabId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The ID of the screen tab.', readOnly: true }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the screen tab. The maximum length is 255 characters.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScreenableTabSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenIdTabsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          tabId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ScreensScreenIdTabsTabIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          tabId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          projectKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScreenableFieldSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          tabId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          skipFieldAssociation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to skip associating the added field with projects linked to this screen. By default, adding a field to a screen tab also updates the field configuration of associated projects, making the field visible in issue experiences. When set to true, the field is added to the screen tab only and will not be visible in experiences such as issue view for associated projects unless the field association is updated separately.',
          }),
          fieldId: Schema.String.annotate({ description: 'The ID of the field to add.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScreenableFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreensScreenIdTabsTabIdFieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          tabId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdFieldsIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          tabId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          id: Schema.String,
          after: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "The ID of the screen tab field after which to place the moved screen tab field. Required if `position` isn't provided.",
            }),
          ),
          position: Schema.optionalKey(
            Schema.Literals(['Earlier', 'Later', 'First', 'Last']).annotate({
              description:
                "The named position to which the screen tab field should be moved. Required if `after` isn't provided.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3ScreensScreenIdTabsTabIdMovePos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          tabId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          pos: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Screenscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          id: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          queryString: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          orderBy: Schema.optionalKey(
            Schema.Literals(['name', '-name', '+name', 'id', '-id', '+id']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanScreenSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Screenscheme: t.procedure
    .input(Schema.toStandardSchemaV1(ScreenSchemeDetailsSchema))
    .output(Schema.toStandardSchemaV1(ScreenSchemeIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3ScreenschemeScreenSchemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          screenSchemeId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the screen scheme. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the screen scheme. The name must be unique. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
          screens: Schema.optionalKey(
            UpdateScreenTypesSchema.annotate({
              description:
                'The IDs of the screens for the screen types of the screen scheme. Only screens used in classic projects are accepted.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3ScreenschemeScreenSchemeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ screenSchemeId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Search: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jql: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['project = HSP'] }),
          ),
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          validateQuery: Schema.Literals(['strict', 'warn', 'none', 'true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('strict')),
          ),
          fields: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*navigable'))),
          ),
          expand: Schema.optionalKey(Schema.String),
          properties: Schema.optionalKey(Schema.Array(Schema.String)),
          fieldsByKeys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          failFast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Search: t.procedure
    .input(Schema.toStandardSchemaV1(SearchRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(SearchResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3SearchApproximateCount: t.procedure
    .input(Schema.toStandardSchemaV1(JQLCountRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(JQLCountResultsBeanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3SearchJql: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jql: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['project = HSP'] }),
          ),
          nextPageToken: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
          ),
          maxResults: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [114] }),
          fields: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id'))),
          ),
          expand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
          properties: Schema.optionalKey(Schema.Array(Schema.String)),
          fieldsByKeys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          failFast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          reconcileIssues: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          includeArchivedProjects: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchAndReconcileResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3SearchJql: t.procedure
    .input(Schema.toStandardSchemaV1(SearchAndReconcileRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(SearchAndReconcileResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3SecuritylevelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SecurityLevelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3ServerInfo: t.procedure
    .output(Schema.toStandardSchemaV1(ServerInformationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3SettingsColumns: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ColumnItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3SettingsColumns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRestApi3Status: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(StatusDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusIdOrName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ idOrName: Schema.String })))
    .output(Schema.toStandardSchemaV1(StatusDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Statuscategory: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(StatusCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatuscategoryIdOrKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ idOrKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(StatusCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Statuses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3Statuses: t.procedure
    .input(Schema.toStandardSchemaV1(StatusUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Statuses: t.procedure
    .input(Schema.toStandardSchemaV1(StatusCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraStatusSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Statuses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesByNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.Array(Schema.String),
          projectId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JiraStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(Schema.String),
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          searchString: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          statusCategory: Schema.optionalKey(Schema.String),
          includeGlobalStatuses: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageOfStatusesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdProjectProjectIdIssueTypeUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statusId: Schema.String,
          projectId: Schema.String,
          nextPageToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatusProjectIssueTypeUsageDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdProjectUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statusId: Schema.String,
          nextPageToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatusProjectUsageDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3StatusesStatusIdWorkflowUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statusId: Schema.String,
          nextPageToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatusWorkflowUsageDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3TaskTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskProgressBeanObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3TaskTaskIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UiModifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanUiModificationDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3UiModifications: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUiModificationDetailsSchema))
    .output(Schema.toStandardSchemaV1(UiModificationIdentifiersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UiModificationsUiModificationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uiModificationId: Schema.String,
          contexts: Schema.optionalKey(
            Schema.Array(UiModificationContextDetailsSchema).annotate({
              description:
                'List of contexts of the UI modification. The maximum number of contexts is 1000. If provided, replaces all existing contexts.',
              writeOnly: true,
            }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The data of the UI modification. The maximum size of the data is 50000 characters.',
              writeOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the UI modification. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the UI modification. The maximum length is 255 characters.',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UiModificationsUiModificationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uiModificationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarTypeTypeOwnerEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['project', 'issuetype', 'priority']),
          entityId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvatarsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3UniversalAvatarTypeTypeOwnerEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['project', 'issuetype', 'priority']),
          entityId: Schema.String,
          x: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          y: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvatarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['project', 'issuetype', 'priority']),
          owningObjectId: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['issuetype', 'project', 'priority']),
          size: Schema.optionalKey(
            Schema.Literals(['xsmall', 'small', 'medium', 'large', 'xlarge']),
          ),
          format: Schema.optionalKey(Schema.Literals(['png', 'svg'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamingResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeTypeAvatarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['issuetype', 'project', 'priority']),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          size: Schema.optionalKey(
            Schema.Literals(['xsmall', 'small', 'medium', 'large', 'xlarge']),
          ),
          format: Schema.optionalKey(Schema.Literals(['png', 'svg'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamingResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UniversalAvatarViewTypeTypeOwnerEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['issuetype', 'project', 'priority']),
          entityId: Schema.String,
          size: Schema.optionalKey(
            Schema.Literals(['xsmall', 'small', 'medium', 'large', 'xlarge']),
          ),
          format: Schema.optionalKey(Schema.Literals(['png', 'svg'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamingResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3User: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3User: t.procedure
    .input(Schema.toStandardSchemaV1(NewUserDetailsSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3User: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          username: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserAssignableMultiProjectSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          projectKeys: Schema.String,
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserAssignableSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          sessionId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          project: Schema.optionalKey(Schema.String),
          issueKey: Schema.optionalKey(Schema.String),
          issueId: Schema.optionalKey(Schema.String),
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          actionDescriptorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          recommend: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          accountType: Schema.optionalKey(Schema.Array(Schema.String)),
          appType: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          username: Schema.optionalKey(Schema.Array(Schema.String)),
          key: Schema.optionalKey(Schema.Array(Schema.String)),
          accountId: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserBulkMigration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          username: Schema.optionalKey(Schema.Array(Schema.String)),
          key: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserMigrationBeanSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ColumnItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UserColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UserColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnrestrictedUserEmailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserEmailBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnrestrictedUserEmailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          username: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupNameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPermissionSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          permissions: Schema.String,
          issueKey: Schema.optionalKey(Schema.String),
          projectKey: Schema.optionalKey(Schema.String),
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPicker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          showAvatar: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          excludeAccountIds: Schema.optionalKey(Schema.Array(Schema.String)),
          avatarSize: Schema.optionalKey(Schema.String),
          excludeConnectUsers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FoundUsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          propertyKey: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          propertyKey: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3UserPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
          userKey: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          propertyKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          property: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearchQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserSearchQueryKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResult: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanUserKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UserViewissueSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['query'] })),
          username: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          issueKey: Schema.optionalKey(Schema.String),
          projectKey: Schema.optionalKey(Schema.String),
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3UsersSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Version: t.procedure
    .input(Schema.toStandardSchemaV1(VersionSchema))
    .output(Schema.toStandardSchemaV1(VersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          approvers: Schema.optionalKey(
            Schema.Array(VersionApproverSchema).annotate({
              description:
                'If the expand option `approvers` is used, returns a list containing the approvers for this version.',
              readOnly: true,
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that the version is archived. Optional when creating or updating a version.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the version. Optional when creating or updating a version. The maximum size is 16,384 bytes.',
            }),
          ),
          driver: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Atlassian account ID of the version driver. Optional when creating or updating a version. If the expand option `driver` is used, returns the Atlassian account ID of the driver.',
            }),
          ),
          expand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Use [expand](em>#expansion) to include additional information about version in the response. This parameter accepts a comma-separated list. Expand options include:\n\n *  `operations` Returns the list of operations available for this version.\n *  `issuesstatus` Returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.\n *  `driver` Returns the Atlassian account ID of the version driver.\n *  `approvers` Returns a list containing approvers for this version.\n\nOptional for create and update.',
            }),
          ),
          issuesStatusForFixVersion: Schema.optionalKey(
            VersionIssuesStatusSchema.annotate({
              description:
                'If the expand option `issuesstatus` is used, returns the count of issues in this version for each of the status categories *to do*, *in progress*, *done*, and *unmapped*. The *unmapped* property contains a count of issues with a status other than *to do*, *in progress*, and *done*.',
              readOnly: true,
            }),
          ),
          moveUnfixedIssuesTo: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The URL of the self link to the version to which all unfixed issues are moved when a version is released. Not applicable when creating a version. Optional when updating a version.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique name of the version. Required when creating a version. Optional when updating a version. The maximum length is 255 characters.',
            }),
          ),
          operations: Schema.optionalKey(
            Schema.Array(SimpleLinkSchema).annotate({
              description:
                'If the expand option `operations` is used, returns the list of operations available for this version.',
              readOnly: true,
            }),
          ),
          overdue: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates that the version is overdue.',
              readOnly: true,
            }),
          ),
          project: Schema.optionalKey(
            Schema.String.annotate({ description: 'Deprecated. Use `projectId`.' }),
          ),
          projectId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID of the project to which this version is attached. Required when creating a version. Not applicable when updating a version.',
              }),
          ),
          releaseDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The release date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
            }),
          ),
          released: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that the version is released. If the version is released a request to release again is ignored. Not applicable when creating a version. Optional when updating a version.',
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the version.',
              readOnly: true,
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The start date of the version. Expressed in ISO 8601 format (yyyy-mm-dd). Optional when creating or updating a version.',
            }),
          ),
          userReleaseDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The date on which work on this version is expected to finish, expressed in the instance's *Day/Month/Year Format* date format.",
              readOnly: true,
            }),
          ),
          userStartDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The date on which work on this version is expected to start, expressed in the instance's *Day/Month/Year Format* date format.",
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3VersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          moveFixIssuesTo: Schema.optionalKey(Schema.String),
          moveAffectedIssuesTo: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionIdMergetoMoveIssuesTo: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, moveIssuesTo: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          after: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The URL (self link) of the version after which to place the moved version. Cannot be used with `position`.',
            }),
          ),
          position: Schema.optionalKey(
            Schema.Literals(['Earlier', 'Later', 'First', 'Last']).annotate({
              description:
                'An absolute position in which to place the moved version. Cannot be used with `after`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdRelatedIssueCounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VersionIssueCountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdRelatedwork: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(VersionRelatedWorkSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3VersionIdRelatedwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          category: Schema.String.annotate({ description: 'The category of the related work' }),
          issueId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
                readOnly: true,
              }),
          ),
          relatedWorkId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
              readOnly: true,
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the related work' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionRelatedWorkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdRelatedwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          category: Schema.String.annotate({ description: 'The category of the related work' }),
          issueId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID of the issue associated with the related work (if there is one). Cannot be updated via the Rest API.',
                readOnly: true,
              }),
          ),
          relatedWorkId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the related work. For the native release note related work item, this will be null, and Rest API does not support updating it.',
              readOnly: true,
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the related work' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The URL of the related work. Will be null for the native release note related work item, but is otherwise required.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VersionRelatedWorkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3VersionIdRemoveAndSwap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          customFieldReplacementList: Schema.optionalKey(
            Schema.Array(CustomFieldReplacementSchema).annotate({
              description:
                'An array of custom field IDs (`customFieldId`) and version IDs (`moveTo`) to update when the fields contain the deleted version.',
            }),
          ),
          moveAffectedIssuesTo: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID of the version to update `affectedVersion` to when the field contains the deleted version.',
              }),
          ),
          moveFixIssuesTo: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The ID of the version to update `fixVersion` to when the field contains the deleted version.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3VersionIdUnresolvedIssueCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VersionUnresolvedIssuesCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3VersionVersionIdRelatedworkRelatedWorkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionId: Schema.String, relatedWorkId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Webhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanWebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Webhook: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookRegistrationDetailsSchema))
    .output(Schema.toStandardSchemaV1(ContainerForRegisteredWebhooksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3Webhook: t.procedure
    .input(Schema.toStandardSchemaV1(ContainerForWebhookIDsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WebhookFailed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FailedWebhooksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WebhookRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(ContainerForWebhookIDsSchema))
    .output(Schema.toStandardSchemaV1(WebhooksExpirationDateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowHistory: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowHistoryReadRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowHistoryReadResponseDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowHistoryList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          workflowId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The id of the workflow to read the history for.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowHistoryListResponseDTOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowRuleConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          types: Schema.Array(Schema.Literals(['postfunction', 'condition', 'validator'])).check(
            Schema.isUnique(),
          ),
          keys: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          workflowNames: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          withTags: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          draft: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanWorkflowTransitionRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowRuleConfig: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowTransitionRulesUpdateSchema))
    .output(Schema.toStandardSchemaV1(WorkflowTransitionRulesUpdateErrorsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowRuleConfigDelete: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowsWithTransitionRulesDetailsSchema))
    .output(Schema.toStandardSchemaV1(WorkflowTransitionRulesUpdateErrorsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          workflowName: Schema.Array(
            Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ).check(Schema.isUnique()),
          expand: Schema.optionalKey(Schema.String),
          queryString: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(
            Schema.Literals([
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
          isActive: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowEntityId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ entityId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdProjectProjectIdIssueTypeUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.String,
          projectId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          nextPageToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowProjectIssueTypeUsageDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdProjectUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.String,
          nextPageToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowProjectUsageDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowWorkflowIdWorkflowSchemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.String,
          nextPageToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeUsageDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Workflows: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowReadRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowReadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowsCapabilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowId: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(Schema.String),
          issueTypeId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowCapabilitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsCopy: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowCopyRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsCreateValidation: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowCreateValidateRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowValidationErrorListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowsDefaultEditor: t.procedure
    .output(Schema.toStandardSchemaV1(DefaultWorkflowEditorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsPreview: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowPreviewRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowPreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          expand: Schema.optionalKey(Schema.String),
          queryString: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          isActive: Schema.optionalKey(Schema.Boolean),
          projectId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowsUpdateValidation: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowUpdateValidateRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(WorkflowValidationErrorListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3Workflowscheme: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageBeanWorkflowSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3Workflowscheme: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [10010] }),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerOfWorkflowSchemeAssociationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeProject: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowSchemeProjectAssociationSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeProjectSwitch: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowSchemeProjectSwitchBeanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeRead: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowSchemeReadRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkflowSchemeReadResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowSchemeUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeUpdateMappings: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowSchemeUpdateRequiredMappingsRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowSchemeUpdateRequiredMappingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          returnDraftIfExists: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          defaultWorkflow: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the workflow scheme.' }),
          ),
          draft: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the workflow scheme is a draft or not.',
              readOnly: true,
            }),
          ),
          issueTypeMappings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
            }),
          ),
          issueTypes: Schema.optionalKey(
            Schema.Record(Schema.String, IssueTypeDetailsSchema).annotate({
              description: 'The issue types available in Jira.',
              readOnly: true,
            }),
          ),
          lastModified: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
              readOnly: true,
            }),
          ),
          lastModifiedUser: Schema.optionalKey(
            UserSchema.annotate({
              description:
                'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
            }),
          ),
          originalDefaultWorkflow: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
              readOnly: true,
            }),
          ),
          originalIssueTypeMappings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String.annotate({ readOnly: true })).annotate({
              description:
                'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeIdCreatedraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          returnDraftIfExists: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
            }),
          ),
          workflow: Schema.String.annotate({
            description: 'The name of the workflow to set as the default workflow.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          updateDraftIfNeeded: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          defaultWorkflow: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the default workflow for the workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira. If `defaultWorkflow` is not specified when creating a workflow scheme, it is set to *Jira Workflow (jira)*.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the workflow scheme.' }),
          ),
          draft: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the workflow scheme is a draft or not.',
              readOnly: true,
            }),
          ),
          issueTypeMappings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'The issue type to workflow mappings, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
            }),
          ),
          issueTypes: Schema.optionalKey(
            Schema.Record(Schema.String, IssueTypeDetailsSchema).annotate({
              description: 'The issue types available in Jira.',
              readOnly: true,
            }),
          ),
          lastModified: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date-time that the draft workflow scheme was last modified. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
              readOnly: true,
            }),
          ),
          lastModifiedUser: Schema.optionalKey(
            UserSchema.annotate({
              description:
                'The user that last modified the draft workflow scheme. A modification is a change to the issue type-project mappings only. This property does not apply to non-draft workflows.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the workflow scheme. The name must be unique. The maximum length is 255 characters. Required when creating a workflow scheme.',
            }),
          ),
          originalDefaultWorkflow: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For draft workflow schemes, this property is the name of the default workflow for the original workflow scheme. The default workflow has *All Unassigned Issue Types* assigned to it in Jira.',
              readOnly: true,
            }),
          ),
          originalIssueTypeMappings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String.annotate({ readOnly: true })).annotate({
              description:
                'For draft workflow schemes, this property is the issue type to workflow mappings for the original workflow scheme, where each mapping is an issue type ID and workflow name pair. Note that an issue type can only be mapped to one workflow in a workflow scheme.',
              readOnly: true,
            }),
          ),
          self: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to create or update a draft workflow scheme when updating an active workflow scheme. An active workflow scheme is a workflow scheme that is used by at least one project. The following examples show how this property works:\n\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `true`: If a draft workflow scheme exists, it is updated. Otherwise, a draft workflow scheme is created.\n *  Update an active workflow scheme with `updateDraftIfNeeded` set to `false`: An error is returned, as active workflow schemes cannot be updated.\n *  Update an inactive workflow scheme with `updateDraftIfNeeded` set to `true`: The workflow scheme is updated, as inactive workflow schemes do not require drafts to update.\n\nDefaults to `false`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefaultWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new default workflow. Defaults to `false`.',
            }),
          ),
          workflow: Schema.String.annotate({
            description: 'The name of the workflow to set as the default workflow.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueType: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTypeWorkflowMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueType: Schema.String,
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
            }),
          ),
          workflow: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the workflow.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueType: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorkflowschemeIdDraftPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          validateOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          statusMappings: Schema.optionalKey(
            Schema.Array(StatusMappingSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Mappings of statuses to new statuses for issue types.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          workflowName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTypesWorkflowMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          workflowName: Schema.String,
          defaultMapping: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the workflow is the default workflow for the workflow scheme.',
            }),
          ),
          issueTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The list of issue type IDs.' }),
          ),
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
            }),
          ),
          workflow: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the workflow. Optional if updating the workflow-issue types mapping.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdDraftWorkflow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          workflowName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueType: Schema.String,
          returnDraftIfExists: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTypeWorkflowMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueType: Schema.String,
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to create or update the draft of a workflow scheme and update the mapping in the draft, when the workflow scheme cannot be edited. Defaults to `false`. Only applicable when updating the workflow-issue types mapping.',
            }),
          ),
          workflow: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the workflow.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdIssuetypeIssueType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          issueType: Schema.String,
          updateDraftIfNeeded: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeIdWorkflow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          workflowName: Schema.optionalKey(Schema.String),
          returnDraftIfExists: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueTypesWorkflowMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestApi3WorkflowschemeIdWorkflow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          workflowName: Schema.String,
          defaultMapping: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the workflow is the default workflow for the workflow scheme.',
            }),
          ),
          issueTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The list of issue type IDs.' }),
          ),
          updateDraftIfNeeded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a draft workflow scheme is created or updated when updating an active workflow scheme. The draft is updated with the new workflow-issue types mapping. Defaults to `false`.',
            }),
          ),
          workflow: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the workflow. Optional if updating the workflow-issue types mapping.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestApi3WorkflowschemeIdWorkflow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          workflowName: Schema.String,
          updateDraftIfNeeded: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorkflowschemeWorkflowSchemeIdProjectUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowSchemeId: Schema.String,
          nextPageToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowSchemeProjectUsageDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorklogDeleted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChangedWorklogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestApi3WorklogList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          ids: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          )
            .check(Schema.isUnique())
            .annotate({ description: 'A list of worklog IDs.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WorklogSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestApi3WorklogUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          expand: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChangedWorklogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AddonsAddonKeyProperties: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ addonKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(PropertyKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ addonKey: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityPropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addonKey: Schema.String,
          propertyKey: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ addonKey: Schema.String, propertyKey: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1AppModuleDynamic: t.procedure
    .output(Schema.toStandardSchemaV1(ConnectModulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestAtlassianConnect1AppModuleDynamic: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectModulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestAtlassianConnect1AppModuleDynamic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ moduleKey: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1MigrationField: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectCustomFieldValuesSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestAtlassianConnect1MigrationPropertiesEntityType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityType: Schema.Literals([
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
          body: Schema.Array(EntityPropertyDetailsSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(50),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestAtlassianConnect1MigrationWorkflowRuleSearch: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowRulesSearchSchema))
    .output(Schema.toStandardSchemaV1(WorkflowRulesSearchDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectKey: Schema.String, jiraIssueFieldsKey: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskProgressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectKey: Schema.String,
          jiraIssueFieldsKey: Schema.String,
          retriggerCompletedMigration: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestAtlassianConnect1ServiceRegistry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceIds: Schema.Array(Schema.String).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(20),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceRegistrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestForge1AppProperties: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keys: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(Schema.String),
                self: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestForge1AppPropertiesPropertyKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ propertyKey: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRestForge1AppPropertiesPropertyKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ propertyKey: Schema.String, body: Schema.Unknown }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRestForge1AppPropertiesPropertyKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ propertyKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestInternalApiLatestWorklogBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BulkWorklogKeyRequestBeanSchema))
    .output(Schema.toStandardSchemaV1(BulkWorklogKeyResponseBeanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
