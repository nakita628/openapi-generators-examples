import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postRestApi3AgentsBulkInvokeBatch: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/agents/bulk/invoke/batch',
      tags: ['Agents'],
      summary: 'Bulk start agent sessions (batch)',
      description:
        "Starts agent sessions for a batch of issues, with an agent and optional prompt specified per invocation. You can submit between 1 and 50 invocations in one request, including multiple invocations for the same issue. Supply numeric issue-ID strings and Rovo agent IDs. Session-start outcomes are returned inline; the agent's work continues asynchronously.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(BulkStartAgentSessionsBatchRequestSchema)
    .output(BulkAgentSessionsResponseSchema),
  postRestApi3AgentsBulkInvokeUniform: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/agents/bulk/invoke/uniform',
      tags: ['Agents'],
      summary: 'Bulk start agent sessions (uniform)',
      description:
        "Starts the same agent on between 1 and 50 issues, with an optional prompt shared by every invocation. Supply numeric issue-ID strings, and a Rovo agent ID. Session-start outcomes are returned inline; the agent's work continues asynchronously.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(BulkStartUniformAgentSessionsRequestSchema)
    .output(BulkAgentSessionsResponseSchema),
  getRestApi3AnnouncementBanner: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/announcementBanner',
      tags: ['Announcement banner'],
      summary: 'Get announcement banner configuration',
      description:
        'Returns the current announcement banner configuration.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .output(AnnouncementBannerConfigurationSchema),
  putRestApi3AnnouncementBanner: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/announcementBanner',
      tags: ['Announcement banner'],
      summary: 'Update announcement banner configuration',
      description:
        'Updates the announcement banner configuration.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(AnnouncementBannerConfigurationUpdateSchema)
    .output(v.any()),
  postRestApi3AppFieldContextConfigurationList: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/app/field/context/configuration/list',
      tags: ['Issue custom field configuration (apps)'],
      summary: 'Bulk get custom field configurations',
      description:
        'Returns a [paginated](#pagination) list of configurations for list of custom fields of a [type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) created by a [Forge app](https://developer.atlassian.com/platform/forge/).\n\nThe result can be filtered by one of these criteria:\n\n *  `id`.\n *  `fieldContextId`.\n *  `issueId`.\n *  `projectKeyOrId` and `issueTypeId`.\n\nOtherwise, all configurations for the provided list of custom fields are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the Forge app that provided the custom field type.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        projectKeyOrId: v.optional(v.string()),
        issueTypeId: v.optional(v.string()),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        fieldIdsOrKeys: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description(
            'List of IDs or keys of the custom fields. It can be a mix of IDs and keys in the same query.',
          ),
        ),
      }),
    )
    .output(PageBeanBulkContextualConfigurationSchema),
  postRestApi3AppFieldValue: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/app/field/value',
      tags: ['Issue custom field values (apps)'],
      summary: 'Update custom fields',
      description:
        "Updates the value of one or more custom fields on one or more issues. Combinations of custom field and issue should be unique within the request.\n\nApps can only perform this operation on [custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/) and [custom field types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) declared in their own manifests.\n\n**[Permissions](#permissions) required:** Only the app that owns the custom field or custom field type can update its values with this operation.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        generateChangelog: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        generateAppEvents: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        updates: v.optional(v.array(MultipleCustomFieldValuesUpdateSchema)),
      }),
    )
    .output(v.any()),
  getRestApi3AppFieldFieldIdOrKeyContextConfiguration: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/app/field/{fieldIdOrKey}/context/configuration',
      tags: ['Issue custom field configuration (apps)'],
      summary: 'Get custom field configurations',
      description:
        'Returns a [paginated](#pagination) list of configurations for a custom field of a [type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) created by a [Forge app](https://developer.atlassian.com/platform/forge/).\n\nThe result can be filtered by one of these criteria:\n\n *  `id`.\n *  `fieldContextId`.\n *  `issueId`.\n *  `projectKeyOrId` and `issueTypeId`.\n\nOtherwise, all configurations are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the Forge app that provided the custom field type.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldIdOrKey: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        projectKeyOrId: v.optional(v.string()),
        issueTypeId: v.optional(v.string()),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(PageBeanContextualConfigurationSchema),
  putRestApi3AppFieldFieldIdOrKeyContextConfiguration: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/app/field/{fieldIdOrKey}/context/configuration',
      tags: ['Issue custom field configuration (apps)'],
      summary: 'Update custom field configurations',
      description:
        'Update the configuration for contexts of a custom field of a [type](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) created by a [Forge app](https://developer.atlassian.com/platform/forge/).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the Forge app that created the custom field type.',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  putRestApi3AppFieldFieldIdOrKeyValue: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/app/field/{fieldIdOrKey}/value',
      tags: ['Issue custom field values (apps)'],
      summary: 'Update custom field value',
      description:
        "Updates the value of a custom field on one or more issues.\n\nApps can only perform this operation on [custom fields](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/) and [custom field types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/) declared in their own manifests.\n\n**[Permissions](#permissions) required:** Only the app that owns the custom field or custom field type can update its values with this operation.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldIdOrKey: v.string(),
        generateChangelog: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        generateAppEvents: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        updates: v.optional(
          v.pipe(
            v.array(CustomFieldValueUpdateSchema),
            v.description('The list of custom field update details.'),
          ),
        ),
      }),
    )
    .output(v.any()),
  getRestApi3ApplicationProperties: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/application-properties',
      tags: ['Jira settings'],
      summary: 'Get application property',
      description:
        'Returns all application properties or an application property.\n\nIf you specify a value for the `key` parameter, then an application property is returned as an object (not in an array). Otherwise, an array of all editable application properties is returned. See [Set application property](#api-rest-api-3-application-properties-id-put) for descriptions of editable properties.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        key: v.optional(v.string()),
        permissionLevel: v.optional(v.string()),
        keyFilter: v.optional(v.string()),
      }),
    )
    .output(v.array(ApplicationPropertySchema)),
  getRestApi3ApplicationPropertiesAdvancedSettings: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/application-properties/advanced-settings',
      tags: ['Jira settings'],
      summary: 'Get advanced settings',
      description:
        'Returns the application properties that are accessible on the *Advanced Settings* page. To navigate to the *Advanced Settings* page in Jira, choose the Jira icon > **Jira settings** > **System**, **General Configuration** and then click **Advanced Settings** (in the upper right).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(ApplicationPropertySchema)),
  putRestApi3ApplicationPropertiesId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/application-properties/{id}',
      tags: ['Jira settings'],
      summary: 'Set application property',
      description:
        'Changes the value of an application property. For example, you can change the value of the `jira.clone.prefix` from its default value of *CLONE -* to *Clone -* if you prefer sentence case capitalization. Editable properties are described below along with their default values.\n\n#### Advanced settings ####\n\nThe advanced settings below are also accessible in [Jira](https://confluence.atlassian.com/x/vYXKM).\n\n| Key | Description | Default value |  \n| -- | -- | -- |  \n| `jira.clone.prefix` | The string of text prefixed to the title of a cloned issue. | `CLONE -` |  \n| `jira.date.picker.java.format` | The date format for the Java (server-side) generated dates. This must be the same as the `jira.date.picker.javascript.format` format setting. | `d/MMM/yy` |  \n| `jira.date.picker.javascript.format` | The date format for the JavaScript (client-side) generated dates. This must be the same as the `jira.date.picker.java.format` format setting. | `%e/%b/%y` |  \n| `jira.date.time.picker.java.format` | The date format for the Java (server-side) generated date times. This must be the same as the `jira.date.time.picker.javascript.format` format setting. | `dd/MMM/yy h:mm a` |  \n| `jira.date.time.picker.javascript.format` | The date format for the JavaScript (client-side) generated date times. This must be the same as the `jira.date.time.picker.java.format` format setting. | `%e/%b/%y %I:%M %p` |  \n| `jira.issue.actions.order` | The default order of actions (such as *Comments* or *Change history*) displayed on the issue view. | `asc` |  \n| `jira.view.issue.links.sort.order` | The sort order of the list of issue links on the issue view. | `type, status, priority` |  \n| `jira.comment.collapsing.minimum.hidden` | The minimum number of comments required for comment collapsing to occur. A value of `0` disables comment collapsing. | `4` |  \n| `jira.newsletter.tip.delay.days` | The number of days before a prompt to sign up to the Jira Insiders newsletter is shown. A value of `-1` disables this feature. | `7` |  \n\n\n#### Look and feel ####\n\nThe settings listed below adjust the [look and feel](https://confluence.atlassian.com/x/VwCLLg).\n\n| Key | Description | Default value |  \n| -- | -- | -- |  \n| `jira.lf.date.time` | The [ time format](https://docs.oracle.com/javase/6/docs/api/index.html?java/text/SimpleDateFormat.html). | `h:mm a` |  \n| `jira.lf.date.day` | The [ day format](https://docs.oracle.com/javase/6/docs/api/index.html?java/text/SimpleDateFormat.html). | `EEEE h:mm a` |  \n| `jira.lf.date.complete` | The [ date and time format](https://docs.oracle.com/javase/6/docs/api/index.html?java/text/SimpleDateFormat.html). | `dd/MMM/yy h:mm a` |  \n| `jira.lf.date.dmy` | The [ date format](https://docs.oracle.com/javase/6/docs/api/index.html?java/text/SimpleDateFormat.html). | `dd/MMM/yy` |  \n| `jira.date.time.picker.use.iso8061` | When enabled, sets Monday as the first day of the week in the date picker, as specified by the ISO8601 standard. | `false` |  \n| `jira.lf.logo.url` | The URL of the logo image file. | `/images/icon-jira-logo.png` |  \n| `jira.lf.logo.show.application.title` | Controls the visibility of the application title on the sidebar. | `false` |  \n| `jira.lf.favicon.url` | The URL of the favicon. | `/favicon.ico` |  \n| `jira.lf.favicon.hires.url` | The URL of the high-resolution favicon. | `/images/64jira.png` |  \n| `jira.lf.navigation.bgcolour` | The background color of the sidebar. | `#0747A6` |  \n| `jira.lf.navigation.highlightcolour` | The color of the text and logo of the sidebar. | `#DEEBFF` |  \n| `jira.lf.hero.button.base.bg.colour` | The background color of the hero button. | `#3b7fc4` |  \n| `jira.title` | The text for the application title. The application title can also be set in *General settings*. | `Jira` |  \n| `jira.option.globalsharing` | Whether filters and dashboards can be shared with anyone signed into Jira. | `true` |  \n| `xflow.product.suggestions.enabled` | Whether to expose product suggestions for other Atlassian products within Jira. | `true` |  \n\n\n#### Other settings ####\n\n| Key | Description | Default value |  \n| -- | -- | -- |  \n| `jira.issuenav.criteria.autoupdate` | Whether instant updates to search criteria is active. | `true` |  \n\n\n*Note: Be careful when changing [application properties and advanced settings](https://confluence.atlassian.com/x/vYXKM).*\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('The new value.'))),
      }),
    )
    .output(ApplicationPropertySchema),
  getRestApi3Applicationrole: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/applicationrole',
      tags: ['Application roles'],
      summary: 'Get all application roles',
      description:
        'Returns all application roles. In Jira, application roles are managed using the [Application access configuration](https://confluence.atlassian.com/x/3YxjL) page.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(ApplicationRoleSchema)),
  getRestApi3ApplicationroleKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/applicationrole/{key}',
      tags: ['Application roles'],
      summary: 'Get application role',
      description:
        'Returns an application role.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['jira-software'] })) }))
    .output(ApplicationRoleSchema),
  getRestApi3AttachmentContentId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/attachment/content/{id}',
      tags: ['Issue attachments'],
      summary: 'Get attachment content',
      description:
        'Returns the contents of an attachment. A `Range` header can be set to define a range of bytes within the attachment to download. See the [HTTP Range header standard](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Range) for details.\n\nTo return a thumbnail of the attachment, use [Get attachment thumbnail](#api-rest-api-3-attachment-thumbnail-id-get).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.',
      successDescription:
        'Returned if the request is successful when `redirect` is set to `false`.',
    })
    .input(
      v.object({
        id: v.string(),
        redirect: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  getRestApi3AttachmentMeta: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/attachment/meta',
      tags: ['Issue attachments'],
      summary: 'Get Jira attachment settings',
      description:
        'Returns the attachment settings, that is, whether attachments are enabled and the maximum attachment size allowed.\n\nNote that there are also [project permissions](https://confluence.atlassian.com/x/yodKLg) that restrict whether users can create and delete attachments.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(AttachmentSettingsSchema),
  getRestApi3AttachmentThumbnailId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/attachment/thumbnail/{id}',
      tags: ['Issue attachments'],
      summary: 'Get attachment thumbnail',
      description:
        'Returns the thumbnail of an attachment.\n\nTo return the attachment contents, use [Get attachment content](#api-rest-api-3-attachment-content-id-get).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.',
      successDescription:
        'Returned if the request is successful when `redirect` is set to `false`.',
    })
    .input(
      v.object({
        id: v.string(),
        redirect: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        fallbackToDefault: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
  getRestApi3AttachmentId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/attachment/{id}',
      tags: ['Issue attachments'],
      summary: 'Get attachment metadata',
      description:
        'Returns the metadata for an attachment. Note that the attachment itself is not returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(AttachmentMetadataSchema),
  deleteRestApi3AttachmentId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/attachment/{id}',
      tags: ['Issue attachments'],
      summary: 'Delete attachment',
      description:
        'Deletes an attachment from an issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the project holding the issue containing the attachment:\n\n *  *Delete own attachments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete an attachment created by the calling user.\n *  *Delete all attachments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete an attachment created by any user.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() })),
  getRestApi3AttachmentIdExpandHuman: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/attachment/{id}/expand/human',
      tags: ['Issue attachments'],
      summary: 'Get all metadata for an expanded attachment',
      description:
        "Returns the metadata for the contents of an attachment, if it is an archive, and metadata for the attachment itself. For example, if the attachment is a ZIP archive, then information about the files in the archive is returned and metadata for the ZIP archive. Currently, only the ZIP archive format is supported.\n\nUse this operation to retrieve data that is presented to the user, as this operation returns the metadata for the attachment itself, such as the attachment's ID and name. Otherwise, use [ Get contents metadata for an expanded attachment](#api-rest-api-3-attachment-id-expand-raw-get), which only returns the metadata for the attachment's contents.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.",
      successDescription:
        'Returned if the request is successful. If an empty list is returned in the response, the attachment is empty, corrupt, or not an archive.',
    })
    .input(v.object({ id: v.string() }))
    .output(AttachmentArchiveMetadataReadableSchema),
  getRestApi3AttachmentIdExpandRaw: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/attachment/{id}/expand/raw',
      tags: ['Issue attachments'],
      summary: 'Get contents metadata for an expanded attachment',
      description:
        "Returns the metadata for the contents of an attachment, if it is an archive. For example, if the attachment is a ZIP archive, then information about the files in the archive is returned. Currently, only the ZIP archive format is supported.\n\nUse this operation if you are processing the data without presenting it to the user, as this operation only returns the metadata for the contents of the attachment. Otherwise, to retrieve data to present to the user, use [ Get all metadata for an expanded attachment](#api-rest-api-3-attachment-id-expand-human-get) which also returns the metadata for the attachment itself, such as the attachment's ID and name.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If attachments are added in private comments, the comment-level restriction will be applied.",
      successDescription:
        'Returned if the request is successful. If an empty list is returned in the response, the attachment is empty, corrupt, or not an archive.',
    })
    .input(v.object({ id: v.string() }))
    .output(AttachmentArchiveImplSchema),
  getRestApi3AuditingRecord: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/auditing/record',
      tags: ['Audit records'],
      summary: 'Get audit records',
      description:
        'Returns a list of audit records. The list can be filtered to include items:\n\n *  where each item in `filter` has at least one match in any of these fields:\n    \n     *  `summary`\n     *  `category`\n     *  `eventSource`\n     *  `objectItem.name` If the object is a user, account ID is available to filter.\n     *  `objectItem.parentName`\n     *  `objectItem.typeName`\n     *  `changedValues.changedFrom`\n     *  `changedValues.changedTo`\n     *  `remoteAddress`\n    \n    For example, if `filter` contains *man ed*, an audit record containing `summary": "User added to group"` and `"category": "group management"` is returned.\n *  created on or after a date and time.\n *  created or or before a date and time.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        filter: v.optional(v.string()),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(AuditRecordsSchema),
  getRestApi3AvatarTypeSystem: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/avatar/{type}/system',
      tags: ['Avatars'],
      summary: 'Get system avatars by type',
      description:
        'Returns a list of system avatar details by owner type, where the owner types are issue type, project, user or priority.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        type: v.pipe(
          v.picklist(['issuetype', 'project', 'user', 'priority']),
          v.metadata({ examples: ['project'] }),
        ),
      }),
    )
    .output(SystemAvatarsSchema),
  postRestApi3BulkIssuesDelete: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/bulk/issues/delete',
      tags: ['Issue bulk operations'],
      summary: 'Bulk delete issues',
      description:
        'Use this API to submit a bulk delete request. You can delete up to 1,000 issues in a single operation.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Delete [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Delete-issues/) in all projects that contain the selected issues.\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueBulkDeletePayloadSchema)
    .output(SubmittedBulkOperationSchema),
  getRestApi3BulkIssuesFields: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/bulk/issues/fields',
      tags: ['Issue bulk operations'],
      summary: 'Get bulk editable fields',
      description:
        'Use this API to get a list of fields visible to the user to perform bulk edit operations. You can pass single or multiple issues in the query to get eligible editable fields. This API uses pagination to return responses, delivering 50 fields at a time.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  Depending on the field, any field-specific permissions required to edit it.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdsOrKeys: v.string(),
        searchText: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        startingAfter: v.optional(v.string()),
      }),
    )
    .output(BulkEditGetFieldsSchema),
  postRestApi3BulkIssuesFields: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/bulk/issues/fields',
      tags: ['Issue bulk operations'],
      summary: 'Bulk edit issues',
      description:
        'Use this API to submit a bulk edit request and simultaneously edit multiple issues. There are limits applied to the number of issues and fields that can be edited. A single request can accommodate a maximum of 1000 issues (including subtasks) and 200 fields.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  Edit [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueBulkEditPayloadSchema)
    .output(SubmittedBulkOperationSchema),
  postRestApi3BulkIssuesMove: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/bulk/issues/move',
      tags: ['Issue bulk operations'],
      summary: 'Bulk move issues',
      description:
        "Use this API to submit a bulk issue move request. You can move multiple issues from multiple projects in a single request, but they must all be moved to a single project, issue type, and parent. You can't move more than 1000 issues (including subtasks) at once.\n\n#### Scenarios: ####\n\nThis is an early version of the API and it doesn't have full feature parity with the Bulk Move UI experience.\n\n *  Moving issue of type A to issue of type B in the same project or a different project: `SUPPORTED`\n *  Moving multiple issues of type A in one or more projects to multiple issues of type B in one of the source projects or a different project: `SUPPORTED`\n *  Moving issues of multiple issue types in one or more projects to issues of a single issue type in one of the source project or a different project: **`SUPPORTED`**  \n    E.g. Moving issues of story and task issue types in project 1 and project 2 to issues of task issue type in project 3\n *  Moving a standard parent issue of type A with its multiple subtask issue types in one project to standard issue of type B and multiple subtask issue types in the same project or a different project: `SUPPORTED`\n *  Moving standard issues with their subtasks to a parent issue in the same project or a different project without losing their relation: `SUPPORTED`\n *  Moving an epic issue with its child issues to a different project without losing their relation: `SUPPORTED`  \n    This usecase is **supported using multiple requests**. Move the epic in one request and then move the children in a separate request with target parent set to the epic issue id  \n      \n    (Alternatively, move them individually and stitch the relationship back with the Bulk Edit API)\n\n#### Limits applied to bulk issue moves: ####\n\nWhen using the bulk move, keep in mind that there are limits on the number of issues and fields you can include.\n\n *  You can move up to 1,000 issues in a single operation, including any subtasks.\n *  The total combined number of fields across all issues must not exceed 1,500,000. For example, if each issue includes 15,000 fields, then the maximum number of issues that can be moved is 100.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Move [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in source projects.\n *  Create [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in destination projects.\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in destination projects, if moving subtasks only.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueBulkMovePayloadSchema)
    .output(SubmittedBulkOperationSchema),
  getRestApi3BulkIssuesTransition: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/bulk/issues/transition',
      tags: ['Issue bulk operations'],
      summary: 'Get available transitions',
      description:
        'Use this API to retrieve a list of transitions available for the specified issues that can be used or bulk transition operations. You can submit either single or multiple issues in the query to obtain the available transitions.\n\nThe response will provide the available transitions for issues, organized by their respective workflows. **Only the transitions that are common among the issues within that workflow and do not involve any additional field updates will be included.** For bulk transitions that require additional field updates, please utilise the Jira Cloud UI.\n\nYou can request available transitions for up to 1,000 issues in a single operation. This API uses pagination to return responses, delivering 50 workflows at a time.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Transition [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Transition-issues/) in all projects that contain the selected issues.\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdsOrKeys: v.string(),
        endingBefore: v.optional(v.string()),
        startingAfter: v.optional(v.string()),
      }),
    )
    .output(BulkTransitionGetAvailableTransitionsSchema),
  postRestApi3BulkIssuesTransition: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/bulk/issues/transition',
      tags: ['Issue bulk operations'],
      summary: 'Bulk transition issue statuses',
      description:
        'Use this API to submit a bulk issue status transition request. You can transition multiple issues, alongside with their valid transition Ids. You can transition up to 1,000 issues in a single operation.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Transition [issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Transition-issues/) in all projects that contain the selected issues.\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueBulkTransitionPayloadSchema)
    .output(SubmittedBulkOperationSchema),
  postRestApi3BulkIssuesUnwatch: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/bulk/issues/unwatch',
      tags: ['Issue bulk operations'],
      summary: 'Bulk unwatch issues',
      description:
        'Use this API to submit a bulk unwatch request. You can unwatch up to 1,000 issues in a single operation.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueBulkWatchOrUnwatchPayloadSchema)
    .output(SubmittedBulkOperationSchema),
  postRestApi3BulkIssuesWatch: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/bulk/issues/watch',
      tags: ['Issue bulk operations'],
      summary: 'Bulk watch issues',
      description:
        'Use this API to submit a bulk watch request. You can watch up to 1,000 issues in a single operation.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n *  Browse [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) in all projects that contain the selected issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueBulkWatchOrUnwatchPayloadSchema)
    .output(SubmittedBulkOperationSchema),
  getRestApi3BulkQueueTaskId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/bulk/queue/{taskId}',
      tags: ['Issue bulk operations'],
      summary: 'Get bulk issue operation progress',
      description:
        'Use this to get the progress state for the specified bulk operation `taskId`.\n\n**[Permissions](#permissions) required:**\n\n *  Global bulk change [permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-global-permissions/).\n\nIf the task is running, this resource will return:\n\n    {"taskId":"10779","status":"RUNNING","progressPercent":65,"submittedBy":{"accountId":"5b10a2844c20165700ede21g"},"created":1690180055963,"started":1690180056206,"updated":169018005829}\n\nIf the task has completed, then this resource will return:\n\n    {"processedAccessibleIssues":[10001,10002],"created":1709189449954,"progressPercent":100,"started":1709189450154,"status":"COMPLETE","submittedBy":{"accountId":"5b10a2844c20165700ede21g"},"invalidOrInaccessibleIssueCount":0,"taskId":"10000","totalIssueCount":2,"updated":1709189450354}\n\n**Note:** You can view task progress for up to 14 days from creation.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ taskId: v.string() }))
    .output(BulkOperationProgressSchema),
  postRestApi3ChangelogBulkfetch: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/changelog/bulkfetch',
      tags: ['Issues'],
      summary: 'Bulk fetch changelogs',
      description:
        'Bulk fetch changelogs for multiple issues and filter by fields\n\nReturns a paginated list of all changelogs for given issues sorted by changelog date and issue IDs, starting from the oldest changelog and smallest issue ID.\n\nIssues are identified by their ID or key, and optionally changelogs can be filtered by their field IDs. You can request the changelogs of up to 1000 issues and can filter them by up to 10 field IDs.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the projects that the issues are in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issues.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(BulkChangelogRequestBeanSchema)
    .output(BulkChangelogResponseBeanSchema),
  getRestApi3ClassificationLevels: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/classification-levels',
      tags: ['Classification levels'],
      summary: 'Get all classification levels',
      description:
        'Returns all classification levels.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist(['PUBLISHED', 'ARCHIVED', 'DRAFT']),
                v.description('The status of the project classification.'),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(v.picklist(['rank', '-rank', '+rank'])),
      }),
    )
    .output(DataClassificationLevelsBeanSchema),
  postRestApi3CommentList: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/comment/list',
      tags: ['Issue comments'],
      summary: 'Get comments by IDs',
      description:
        'Returns a [paginated](#pagination) list of comments specified by a list of comment IDs.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Comments are returned where the user:\n\n *  has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the comment.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(PageBeanCommentSchema),
  getRestApi3CommentCommentIdProperties: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/comment/{commentId}/properties',
      tags: ['Issue comment properties'],
      summary: 'Get comment property keys',
      description:
        'Returns the keys of all the properties of a comment.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ commentId: v.string() }))
    .output(PropertyKeysSchema),
  getRestApi3CommentCommentIdPropertiesPropertyKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/comment/{commentId}/properties/{propertyKey}',
      tags: ['Issue comment properties'],
      summary: 'Get comment property',
      description:
        'Returns the value of a comment property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ commentId: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema),
  putRestApi3CommentCommentIdPropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/comment/{commentId}/properties/{propertyKey}',
      tags: ['Issue comment properties'],
      summary: 'Set comment property',
      description:
        'Creates or updates the value of a property for a comment. Use this resource to store custom data against a comment.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Edit All Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to create or update the value of a property on any comment.\n *  *Edit Own Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to create or update the value of a property on a comment created by the user.',
      successDescription: 'Returned if the comment property is updated.',
    })
    .input(v.object({ commentId: v.string(), propertyKey: v.string() }))
    .output(v.any()),
  deleteRestApi3CommentCommentIdPropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/comment/{commentId}/properties/{propertyKey}',
      tags: ['Issue comment properties'],
      summary: 'Delete comment property',
      description:
        'Deletes a comment property.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Edit All Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete a property from any comment.\n *  *Edit Own Comments* [project permission](https://confluence.atlassian.com/x/yodKLg) to delete a property from a comment created by the user.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ commentId: v.string(), propertyKey: v.string() })),
  getRestApi3Component: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/component',
      tags: ['Project components'],
      summary: 'Find components for projects',
      description:
        'Returns a [paginated](#pagination) list of all components in a project, including global (Compass) components when applicable.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdsOrKeys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        orderBy: v.optional(
          v.picklist(['description', '-description', '+description', 'name', '-name', '+name']),
        ),
        query: v.optional(v.string()),
      }),
    )
    .output(PageBean2ComponentJsonBeanSchema),
  postRestApi3Component: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/component',
      tags: ['Project components'],
      summary: 'Create component',
      description:
        'Creates a component. Use components to provide containers for issues within a project. Use components to provide containers for issues within a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project in which the component is created or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(ProjectComponentSchema)
    .output(ProjectComponentSchema),
  getRestApi3ComponentId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/component/{id}',
      tags: ['Project components'],
      summary: 'Get component',
      description:
        'Returns a component.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for project containing the component.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(ProjectComponentSchema),
  putRestApi3ComponentId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/component/{id}',
      tags: ['Project components'],
      summary: 'Update component',
      description:
        'Updates a component. Any fields included in the request are overwritten. If `leadAccountId` is an empty string ("") the component lead is removed.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the component or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(ProjectComponentSchema),
  deleteRestApi3ComponentId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/component/{id}',
      tags: ['Project components'],
      summary: 'Delete component',
      description:
        'Deletes a component.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the component or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string(), moveIssuesTo: v.optional(v.string()) })),
  getRestApi3ComponentIdRelatedIssueCounts: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/component/{id}/relatedIssueCounts',
      tags: ['Project components'],
      summary: 'Get component issues count',
      description:
        'Returns the counts of issues assigned to the component.\n\nThis operation can be accessed anonymously.\n\n**Deprecation notice:** The required OAuth 2.0 scopes will be updated on June 15, 2024.\n\n *  **Classic**: `read:jira-work`\n *  **Granular**: `read:field:jira`, `read:project.component:jira`\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(ComponentIssuesCountSchema),
  getRestApi3ConfigFieldschemes: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/config/fieldschemes',
      tags: ['Field schemes'],
      summary: 'Get field schemes',
      description:
        'REST endpoint for retrieving a paginated list of field association schemes with optional filtering.\n\nThis endpoint allows clients to fetch field association schemes with optional filtering by project IDs and text queries. The response includes scheme details with navigation links and filter metadata when applicable.\n\nFiltering Behavior:\n\n *  When projectId or query parameters are provided, the response includes matchedFilters metadata showing which filters were applied.\n *  When no filters are applied, matchedFilters is omitted from individual scheme objects\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Pagianted list of field association schemes',
    })
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        query: v.optional(v.string()),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBean2GetFieldAssociationSchemeResponseSchema),
  postRestApi3ConfigFieldschemes: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/config/fieldschemes',
      tags: ['Field schemes'],
      summary: 'Create field scheme',
      description:
        "Endpoint for creating a new field association scheme.\n\nA new scheme is **not** copied from, or based on, any existing field association scheme. Instead, it is initialised with a minimal default set of critical fields sourced from the instance's own *system* and *product* fields (the fields returned by the product's field API), rather than from a scheme you specify.\n\nTo create a scheme that is based on an existing one, use the *Clone field scheme* endpoint instead.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the creation was successful.',
    })
    .input(CreateFieldAssociationSchemeRequestSchema)
    .output(CreateFieldAssociationSchemeResponseSchema),
  putRestApi3ConfigFieldschemesFields: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/config/fieldschemes/fields',
      tags: ['Field schemes'],
      summary: 'Update fields associated with field schemes',
      description:
        'Update fields associated with field association schemes.\n\n**Request body limits:** a single request can update associations for at most **100 fields** (the top-level field ID keys of the request body), and each field association item may reference at most 50 field schemes. Exceeding a limit returns a 400 response with an error such as "The fieldIds must contain no more than 100 items."\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the field association update was successful.',
    })
    .input(v.record(v.string(), v.array(UpdateFieldAssociationsRequestItemSchema)))
    .output(FieldSchemeToFieldsResponseSchema),
  deleteRestApi3ConfigFieldschemesFields: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/config/fieldschemes/fields',
      tags: ['Field schemes'],
      summary: 'Remove fields associated with field schemes',
      description:
        'Remove fields associated with field association schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the field association update was successful.',
    })
    .input(v.record(v.string(), RemoveFieldAssociationsRequestItemSchema))
    .output(MinimalFieldSchemeToFieldsResponseSchema),
  putRestApi3ConfigFieldschemesFieldsParameters: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/config/fieldschemes/fields/parameters',
      tags: ['Field schemes'],
      summary: 'Update field parameters',
      description:
        'Update field association item parameters in field association schemes.\n\n**Request body limits:** a single request can update parameters for at most **100 fields** (the top-level field ID keys of the request body). In addition, each field may include at most 50 update items, and each update item may reference at most 50 field schemes. Exceeding any of these limits returns a 400 response with an error such as "The fieldIds must contain no more than 100 items."\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the field parameter update was successful.',
    })
    .input(v.record(v.string(), v.array(UpdateFieldSchemeParametersRequestSchema)))
    .output(UpdateFieldSchemeParametersResponseSchema),
  deleteRestApi3ConfigFieldschemesFieldsParameters: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/config/fieldschemes/fields/parameters',
      tags: ['Field schemes'],
      summary: 'Remove field parameters',
      description:
        'Remove field association parameters overrides for work types.\n\n**Request body limits:** a single request can remove at most **100 parameters**. The number of removals is counted as the sum, across every removal entry, of the number of work types multiplied by the number of parameter names in that entry. Exceeding this limit returns a 400 response with the error "Request exceeds maximum number of parameters that can be removed 100".\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the removal was successful.',
    })
    .input(v.record(v.string(), v.array(ParameterRemovalDetailsSchema))),
  getRestApi3ConfigFieldschemesProjects: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/config/fieldschemes/projects',
      tags: ['Field schemes'],
      summary: 'Get projects with field schemes',
      description:
        'Get projects with field association schemes. This will be a temporary API but useful when transitioning from the legacy field configuration APIs to the new ones.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returns the list of project with field association schemes.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      }),
    )
    .output(PageBean2GetProjectsWithFieldSchemesResponseSchema),
  putRestApi3ConfigFieldschemesProjects: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/config/fieldschemes/projects',
      tags: ['Field schemes'],
      summary: 'Associate projects to field schemes',
      description:
        'Associate projects to field association schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the association was successful.',
    })
    .input(v.record(v.string(), FieldSchemeToProjectsRequestSchema))
    .output(FieldSchemeToProjectsResponseSchema),
  getRestApi3ConfigFieldschemesId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/config/fieldschemes/{id}',
      tags: ['Field schemes'],
      summary: 'Get field scheme',
      description:
        'Endpoint for fetching a field association scheme by its ID\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if a field association scheme matches the given scheme ID',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(GetFieldAssociationSchemeByIdResponseSchema),
  putRestApi3ConfigFieldschemesId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/config/fieldschemes/{id}',
      tags: ['Field schemes'],
      summary: 'Update field scheme',
      description:
        'Endpoint for updating an existing field association scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the update was successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(UpdateFieldAssociationSchemeResponseSchema),
  deleteRestApi3ConfigFieldschemesId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/config/fieldschemes/{id}',
      tags: ['Field schemes'],
      summary: 'Delete a field scheme',
      description:
        'Delete a specified field association scheme\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the field association scheme deletion was successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(DeleteFieldAssociationSchemeResponseSchema),
  postRestApi3ConfigFieldschemesIdClone: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/config/fieldschemes/{id}/clone',
      tags: ['Field schemes'],
      summary: 'Clone field scheme',
      description:
        'Endpoint for cloning an existing field association scheme into a new one.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the clone was successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(CreateFieldAssociationSchemeResponseSchema),
  getRestApi3ConfigFieldschemesIdFields: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/config/fieldschemes/{id}/fields',
      tags: ['Field schemes'],
      summary: 'Search field scheme fields',
      description:
        'Search for fields belonging to a given field association scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returns the matching fields, at the specified page of the results.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        fieldId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBean2FieldAssociationSchemeFieldSearchResultSchema),
  getRestApi3ConfigFieldschemesIdFieldsFieldIdParameters: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/config/fieldschemes/{id}/fields/{fieldId}/parameters',
      tags: ['Field schemes'],
      summary: 'Get field parameters',
      description:
        'Retrieve field association parameters on a field association scheme\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the parameters fetched were successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        fieldId: v.string(),
      }),
    )
    .output(GetFieldAssociationParametersResponseSchema),
  getRestApi3ConfigFieldschemesIdProjects: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/config/fieldschemes/{id}/projects',
      tags: ['Field schemes'],
      summary: 'Search field scheme projects',
      description:
        'REST Endpoint for searching for projects belonging to a given field association scheme\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription:
        'Returns a paginated list of projects associated with the field association scheme, matching the specified filter criteria.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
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
      }),
    )
    .output(PageBean2FieldAssociationSchemeProjectSearchResultSchema),
  getRestApi3Configuration: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/configuration',
      tags: ['Jira settings'],
      summary: 'Get global settings',
      description:
        'Returns the [global settings](https://confluence.atlassian.com/x/qYXKM) in Jira. These settings determine whether optional features (for example, subtasks, time tracking, and others) are enabled. If time tracking is enabled, this operation also returns the time tracking configuration.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(ConfigurationSchema),
  getRestApi3ConfigurationTimetracking: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/configuration/timetracking',
      tags: ['Time tracking'],
      summary: 'Get selected time tracking provider',
      description:
        'Returns the time tracking provider that is currently selected. Note that if time tracking is disabled, then a successful but empty response is returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful and time tracking is enabled.',
    })
    .output(TimeTrackingProviderSchema),
  putRestApi3ConfigurationTimetracking: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/configuration/timetracking',
      tags: ['Time tracking'],
      summary: 'Select time tracking provider',
      description:
        'Selects a time tracking provider.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(TimeTrackingProviderSchema)
    .output(v.any()),
  getRestApi3ConfigurationTimetrackingList: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/configuration/timetracking/list',
      tags: ['Time tracking'],
      summary: 'Get all time tracking providers',
      description:
        'Returns all time tracking providers. By default, Jira only has one time tracking provider: *JIRA provided time tracking*. However, you can install other time tracking providers via apps from the Atlassian Marketplace. For more information on time tracking providers, see the documentation for the [ Time Tracking Provider](https://developer.atlassian.com/cloud/jira/platform/modules/time-tracking-provider/) module.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(TimeTrackingProviderSchema)),
  getRestApi3ConfigurationTimetrackingOptions: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/configuration/timetracking/options',
      tags: ['Time tracking'],
      summary: 'Get time tracking settings',
      description:
        'Returns the time tracking settings. This includes settings such as the time format, default time unit, and others. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .output(TimeTrackingConfigurationSchema),
  putRestApi3ConfigurationTimetrackingOptions: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/configuration/timetracking/options',
      tags: ['Time tracking'],
      summary: 'Set time tracking settings',
      description:
        'Sets the time tracking settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(TimeTrackingConfigurationSchema)
    .output(TimeTrackingConfigurationSchema),
  getRestApi3CustomFieldOptionId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/customFieldOption/{id}',
      tags: ['Issue custom field options'],
      summary: 'Get custom field option',
      description:
        'Returns a custom field option. For example, an option in a select list.\n\nNote that this operation **only works for issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource**, it cannot be used with issue field select list options created by Connect apps.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The custom field option is returned as follows:\n\n *  if the user has the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  if the user has the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the custom field is used in, and the field is visible in at least one layout the user has permission to view.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(CustomFieldOptionSchema),
  getRestApi3Dashboard: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/dashboard',
      tags: ['Dashboards'],
      summary: 'Get all dashboards',
      description:
        'Returns a list of dashboards owned by or shared with the user. The list may be filtered to include only favorite or owned dashboards.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        filter: v.optional(v.picklist(['my', 'favourite'])),
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(PageOfDashboardsSchema),
  postRestApi3Dashboard: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/dashboard',
      tags: ['Dashboards'],
      summary: 'Create dashboard',
      description: 'Creates a dashboard.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        extendAdminPermissions: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(DashboardSchema),
  putRestApi3DashboardBulkEdit: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/dashboard/bulk/edit',
      tags: ['Dashboards'],
      summary: 'Bulk edit dashboards',
      description:
        'Bulk edit dashboards. Maximum number of dashboards to be edited at the same time is 100.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboards to be updated must be owned by the user, or the user must be an administrator.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(BulkEditShareableEntityRequestSchema)
    .output(BulkEditShareableEntityResponseSchema),
  getRestApi3DashboardGadgets: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/dashboard/gadgets',
      tags: ['Dashboards'],
      summary: 'Get available gadgets',
      description:
        'Gets a list of all available gadgets that can be added to all dashboards.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(AvailableDashboardGadgetsResponseSchema),
  getRestApi3DashboardSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/dashboard/search',
      tags: ['Dashboards'],
      summary: 'Search for dashboards',
      description:
        'Returns a [paginated](#pagination) list of dashboards. This operation is similar to [Get dashboards](#api-rest-api-3-dashboard-get) except that the results can be refined to include dashboards that have specific attributes. For example, dashboards with a particular name. When multiple attributes are specified only filters matching all attributes are returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The following dashboards that match the query parameters are returned:\n\n *  Dashboards owned by the user. Not returned for anonymous users.\n *  Dashboards shared with a group that the user is a member of. Not returned for anonymous users.\n *  Dashboards shared with a private project that the user can browse. Not returned for anonymous users.\n *  Dashboards shared with a public project.\n *  Dashboards shared with the public.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        dashboardName: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        owner: v.optional(v.string()),
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        orderBy: v.optional(
          v.optional(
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
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        status: v.optional(v.optional(v.picklist(['active', 'archived', 'deleted']), 'active')),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanDashboardSchema),
  getRestApi3DashboardDashboardIdGadget: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/dashboard/{dashboardId}/gadget',
      tags: ['Dashboards'],
      summary: 'Get gadgets',
      description:
        'Returns a list of dashboard gadgets on a dashboard.\n\nThis operation returns:\n\n *  Gadgets from a list of IDs, when `id` is set.\n *  Gadgets with a module key, when `moduleKey` is set.\n *  Gadgets from a list of URIs, when `uri` is set.\n *  All gadgets, when no other parameters are set.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        moduleKey: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        gadgetId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
      }),
    )
    .output(DashboardGadgetResponseSchema),
  postRestApi3DashboardDashboardIdGadget: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/dashboard/{dashboardId}/gadget',
      tags: ['Dashboards'],
      summary: 'Add gadget to dashboard',
      description:
        'Adds a gadget to a dashboard.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(DashboardGadgetSchema),
  putRestApi3DashboardDashboardIdGadgetGadgetId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/dashboard/{dashboardId}/gadget/{gadgetId}',
      tags: ['Dashboards'],
      summary: 'Update gadget on dashboard',
      description:
        'Changes the title, position, and color of the gadget on a dashboard.\n\n**[Permissions](#permissions) required:** None.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        gadgetId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  deleteRestApi3DashboardDashboardIdGadgetGadgetId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/dashboard/{dashboardId}/gadget/{gadgetId}',
      tags: ['Dashboards'],
      summary: 'Remove gadget from dashboard',
      description:
        'Removes a dashboard gadget from a dashboard.\n\nWhen a gadget is removed from a dashboard, other gadgets in the same column are moved up to fill the emptied position.\n\n**[Permissions](#permissions) required:** None.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        gadgetId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  getRestApi3DashboardDashboardIdItemsItemIdProperties: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/dashboard/{dashboardId}/items/{itemId}/properties',
      tags: ['Dashboards'],
      summary: 'Get dashboard item property keys',
      description:
        'Returns the keys of all properties for a dashboard item.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must have read permission of the dashboard or have the dashboard shared with them.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ dashboardId: v.string(), itemId: v.string() }))
    .output(PropertyKeysSchema),
  getRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/dashboard/{dashboardId}/items/{itemId}/properties/{propertyKey}',
      tags: ['Dashboards'],
      summary: 'Get dashboard item property',
      description:
        "Returns the key and value of a dashboard item property.\n\nA dashboard item enables an app to add user-specific information to a user dashboard. Dashboard items are exposed to users as gadgets that users can add to their dashboards. For more information on how users do this, see [Adding and customizing gadgets](https://confluence.atlassian.com/x/7AeiLQ).\n\nWhen an app creates a dashboard item it registers a callback to receive the dashboard item ID. The callback fires whenever the item is rendered or, where the item is configurable, the user edits the item. The app then uses this resource to store the item's content or configuration details. For more information on working with dashboard items, see [ Building a dashboard item for a JIRA Connect add-on](https://developer.atlassian.com/server/jira/platform/guide-building-a-dashboard-item-for-a-jira-connect-add-on-33746254/) and the [Dashboard Item](https://developer.atlassian.com/cloud/jira/platform/modules/dashboard-item/) documentation.\n\nThere is no resource to set or get dashboard items.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must have read permission of the dashboard or have the dashboard shared with them.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema),
  putRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/dashboard/{dashboardId}/items/{itemId}/properties/{propertyKey}',
      tags: ['Dashboards'],
      summary: 'Set dashboard item property',
      description:
        "Sets the value of a dashboard item property. Use this resource in apps to store custom data against a dashboard item.\n\nA dashboard item enables an app to add user-specific information to a user dashboard. Dashboard items are exposed to users as gadgets that users can add to their dashboards. For more information on how users do this, see [Adding and customizing gadgets](https://confluence.atlassian.com/x/7AeiLQ).\n\nWhen an app creates a dashboard item it registers a callback to receive the dashboard item ID. The callback fires whenever the item is rendered or, where the item is configurable, the user edits the item. The app then uses this resource to store the item's content or configuration details. For more information on working with dashboard items, see [ Building a dashboard item for a JIRA Connect add-on](https://developer.atlassian.com/server/jira/platform/guide-building-a-dashboard-item-for-a-jira-connect-add-on-33746254/) and the [Dashboard Item](https://developer.atlassian.com/cloud/jira/platform/modules/dashboard-item/) documentation.\n\nThere is no resource to set or get dashboard items.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must have edit permisson of the dashboard.",
      successDescription: 'Returned if the dashboard item property is updated.',
    })
    .input(v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }))
    .output(v.any()),
  deleteRestApi3DashboardDashboardIdItemsItemIdPropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/dashboard/{dashboardId}/items/{itemId}/properties/{propertyKey}',
      tags: ['Dashboards'],
      summary: 'Delete dashboard item property',
      description:
        'Deletes a dashboard item property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** The user must have edit permission of the dashboard.',
      successStatus: 204,
      successDescription: 'Returned if the dashboard item property is deleted.',
    })
    .input(v.object({ dashboardId: v.string(), itemId: v.string(), propertyKey: v.string() }))
    .output(v.any()),
  getRestApi3DashboardId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/dashboard/{id}',
      tags: ['Dashboards'],
      summary: 'Get dashboard',
      description:
        'Returns a dashboard.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.\n\nHowever, to get a dashboard, the dashboard must be shared with the user or the user must own it. Note, users with the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) are considered owners of the System dashboard. The System dashboard is considered to be shared with all other users.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(DashboardSchema),
  putRestApi3DashboardId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/dashboard/{id}',
      tags: ['Dashboards'],
      summary: 'Update dashboard',
      description:
        'Updates a dashboard, replacing all the dashboard details with those provided.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboard to be updated must be owned by the user.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.string(),
        extendAdminPermissions: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(DashboardSchema),
  deleteRestApi3DashboardId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/dashboard/{id}',
      tags: ['Dashboards'],
      summary: 'Delete dashboard',
      description:
        'Deletes a dashboard.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboard to be deleted must be owned by the user.',
      successStatus: 204,
      successDescription: 'Returned if the dashboard is deleted.',
    })
    .input(v.object({ id: v.string() })),
  postRestApi3DashboardIdCopy: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/dashboard/{id}/copy',
      tags: ['Dashboards'],
      summary: 'Copy dashboard',
      description:
        'Copies a dashboard. Any values provided in the `dashboard` parameter replace those in the copied dashboard.\n\n**[Permissions](#permissions) required:** None\n\nThe dashboard to be copied must be owned by or shared with the user.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.string(),
        extendAdminPermissions: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(DashboardSchema),
  getRestApi3DataPolicy: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/data-policy',
      tags: ['App data policies'],
      summary: 'Get data policy for the workspace',
      description: 'Returns data policy for the workspace.',
      successDescription: 'Returned if the request is successful',
    })
    .output(WorkspaceDataPolicySchema),
  getRestApi3DataPolicyProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/data-policy/project',
      tags: ['App data policies'],
      summary: 'Get data policy for projects',
      description: 'Returns data policies for the projects specified in the request.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A list of up to 50 project identifiers. This parameter accepts a comma-separated list.',
            ),
          ),
        ),
      }),
    )
    .output(ProjectDataPoliciesSchema),
  getRestApi3Events: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/events',
      tags: ['Issues'],
      summary: 'Get events',
      description:
        'Returns all issue events.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(IssueEventSchema)),
  postRestApi3ExpressionAnalyse: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/expression/analyse',
      tags: ['Jira expressions'],
      summary: 'Analyse Jira expression',
      description:
        'Analyses and validates Jira expressions.\n\nAs an experimental feature, this operation can also attempt to type-check the expressions.\n\nLearn more about Jira expressions in the [documentation](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/).\n\n**[Permissions](#permissions) required**: None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        check: v.optional(v.optional(v.picklist(['syntax', 'type', 'complexity']), 'syntax')),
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
    .output(JiraExpressionsAnalysisSchema),
  postRestApi3ExpressionEval: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/expression/eval',
      tags: ['Jira expressions'],
      summary: 'Currently being removed. Evaluate Jira expression',
      description:
        'Endpoint is currently being removed. [More details](https://developer.atlassian.com/changelog/#CHANGE-2046)\n\nEvaluates a Jira expression and returns its value.\n\nThis resource can be used to test Jira expressions that you plan to use elsewhere, or to fetch data in a flexible way. Consult the [Jira expressions documentation](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/) for more details.\n\n#### Context variables ####\n\nThe following context variables are available to Jira expressions evaluated by this resource. Their presence depends on various factors; usually you need to manually request them in the context object sent in the payload, but some of them are added automatically under certain conditions.\n\n *  `user` ([User](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user)): The current user. Always available and equal to `null` if the request is anonymous.\n *  `app` ([App](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#app)): The [Connect app](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) that made the request. Available only for authenticated requests made by Connect Apps (read more here: [Authentication for Connect apps](https://developer.atlassian.com/cloud/jira/platform/security-for-connect-apps/)).\n *  `issue` ([Issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): The current issue. Available only when the issue is provided in the request context object.\n *  `issues` ([List](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#list) of [Issues](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): A collection of issues matching a JQL query. Available only when JQL is provided in the request context object.\n *  `project` ([Project](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#project)): The current project. Available only when the project is provided in the request context object.\n *  `sprint` ([Sprint](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#sprint)): The current sprint. Available only when the sprint is provided in the request context object.\n *  `board` ([Board](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#board)): The current board. Available only when the board is provided in the request context object.\n *  `serviceDesk` ([ServiceDesk](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#servicedesk)): The current service desk. Available only when the service desk is provided in the request context object.\n *  `customerRequest` ([CustomerRequest](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#customerrequest)): The current customer request. Available only when the customer request is provided in the request context object.\n\nAlso, custom context variables can be passed in the request with their types. Those variables can be accessed by key in the Jira expression. These variable types are available for use in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required**: None. However, an expression may return different results for different users depending on their permissions. For example, different users may see different comments on the same issue.  \nPermission to access Jira Software is required to access Jira Software context variables (`board` and `sprint`) or fields (for example, `issue.sprint`).',
      deprecated: true,
      successDescription:
        'Returned if the evaluation results in a value. The result is a JSON primitive value, list, or object.',
    })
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
    .output(JiraExpressionResultSchema),
  postRestApi3ExpressionEvaluate: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/expression/evaluate',
      tags: ['Jira expressions'],
      summary: 'Evaluate Jira expression using enhanced search API',
      description:
        "Evaluates a Jira expression and returns its value. The difference between this and `eval` is that this endpoint uses the enhanced search API when evaluating JQL queries. This API is eventually consistent, unlike the strongly consistent `eval` API. This allows for better performance and scalability. In addition, this API's response for JQL evaluation is based on a scrolling view (backed by a `nextPageToken`) instead of a paginated view (backed by `startAt` and `totalCount`).\n\nThis resource can be used to test Jira expressions that you plan to use elsewhere, or to fetch data in a flexible way. Consult the [Jira expressions documentation](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/) for more details.\n\n#### Context variables ####\n\nThe following context variables are available to Jira expressions evaluated by this resource. Their presence depends on various factors; usually you need to manually request them in the context object sent in the payload, but some of them are added automatically under certain conditions.\n\n *  `user` ([User](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user)): The current user. Always available and equal to `null` if the request is anonymous.\n *  `app` ([App](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#app)): The [Connect app](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) that made the request. Available only for authenticated requests made by Connect apps (read more here: [Authentication for Connect apps](https://developer.atlassian.com/cloud/jira/platform/security-for-connect-apps/)).\n *  `issue` ([Issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): The current issue. Available only when the issue is provided in the request context object.\n *  `issues` ([List](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#list) of [Issues](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue)): A collection of issues matching a JQL query. Available only when JQL is provided in the request context object.\n *  `project` ([Project](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#project)): The current project. Available only when the project is provided in the request context object.\n *  `sprint` ([Sprint](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#sprint)): The current sprint. Available only when the sprint is provided in the request context object.\n *  `board` ([Board](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#board)): The current board. Available only when the board is provided in the request context object.\n *  `serviceDesk` ([ServiceDesk](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#servicedesk)): The current service desk. Available only when the service desk is provided in the request context object.\n *  `customerRequest` ([CustomerRequest](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#customerrequest)): The current customer request. Available only when the customer request is provided in the request context object.\n\nIn addition, you can pass custom context variables along with their types. You can then access them from the Jira expression by key. You can use the following variables in a custom context:\n\n *  `user`: A [user](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#user) specified as an Atlassian account ID.\n *  `issue`: An [issue](https://developer.atlassian.com/cloud/jira/platform/jira-expressions-type-reference#issue) specified by ID or key. All the fields of the issue object are available in the Jira expression.\n *  `json`: A JSON object containing custom content.\n *  `list`: A JSON list of `user`, `issue`, or `json` variable types.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required**: None. However, an expression may return different results for different users depending on their permissions. For example, different users may see different comments on the same issue.  \nPermission to access Jira Software is required to access Jira Software context variables (`board` and `sprint`) or fields (for example, `issue.sprint`).",
      successDescription:
        'Returned if the evaluation results in a value. The result is a JSON primitive value, list, or object.',
    })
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
    .output(JExpEvaluateJiraExpressionResultBeanSchema),
  getRestApi3Field: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field',
      tags: ['Issue fields'],
      summary: 'Get fields',
      description:
        'Returns system and custom issue fields according to the following rules:\n\n *  Fields that cannot be added to the issue navigator are always returned.\n *  Fields that cannot be placed on an issue screen are always returned.\n *  Fields that depend on global Jira settings are only returned if the setting is enabled. That is, timetracking fields, subtasks, votes, and watches.\n *  Fields that are not associated to any used field configurations or screens are not returned.\n *  For all other fields, this operation only returns the fields that the user has permission to view (that is, the field is used in at least one project that the user has *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.)\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(FieldDetailsSchema)),
  postRestApi3Field: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/field',
      tags: ['Issue fields'],
      summary: 'Create custom field',
      description:
        'Creates a custom field.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the custom field is created.',
    })
    .input(CustomFieldDefinitionJsonBeanSchema)
    .output(FieldDetailsSchema),
  putRestApi3FieldAssociation: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/association',
      tags: ['Issue custom field associations'],
      summary: 'Create associations',
      description:
        "Associates fields with projects.\n\nFields will be associated with each issue type on the requested projects.\n\nFields will be associated with all projects that share the same field configuration which the provided projects are using. This means that while the field will be associated with the requested projects, it will also be associated with any other projects that share the same field configuration.\n\nIf a success response is returned it means that the field association has been created in any applicable contexts where it wasn't already present.\n\nUp to 50 fields and up to 100 projects can be associated in a single request. If more fields or projects are provided a 400 response will be returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successStatus: 204,
      successDescription: 'Returned if the field association validation passes.',
    })
    .input(FieldAssociationsRequestSchema)
    .output(v.any()),
  deleteRestApi3FieldAssociation: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/field/association',
      tags: ['Issue custom field associations'],
      summary: 'Remove associations',
      description:
        'Unassociates a set of fields with a project and issue type context.\n\nFields will be unassociated with all projects/issue types that share the same field configuration which the provided project and issue types are using. This means that while the field will be unassociated with the provided project and issue types, it will also be unassociated with any other projects and issue types that share the same field configuration.\n\nIf a success response is returned it means that the field association has been removed in any applicable contexts where it was present.\n\nUp to 50 fields and up to 100 projects and issue types can be unassociated in a single request. If more fields or projects are provided a 400 response will be returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the field association validation passes.',
    })
    .input(FieldAssociationsRequestSchema)
    .output(v.any()),
  getRestApi3FieldSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/search',
      tags: ['Issue fields'],
      summary: 'Get fields paginated',
      description:
        'Returns a [paginated](#pagination) list of fields for Classic Jira projects. The list can include:\n\n *  all fields\n *  specific fields, by defining `id`\n *  fields that contain a string in the field name or description, by defining `query`\n *  specific fields that contain a string in the field name or description, by defining `id` and `query`\n\nUse `type` must be set to `custom` to show custom fields only.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['custom', 'system'])),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
    .output(PageBeanFieldSchema),
  getRestApi3FieldSearchTrashed: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/search/trashed',
      tags: ['Issue fields'],
      summary: 'Get fields in trash paginated',
      description:
        'Returns a [paginated](#pagination) list of fields in the trash. The list may be restricted to fields whose field name or description partially match a string.\n\nOnly custom fields can be queried, `type` must be set to `custom`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
    .output(PageBeanFieldSchema),
  putRestApi3FieldFieldId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/{fieldId}',
      tags: ['Issue fields'],
      summary: 'Update custom field',
      description:
        'Updates a custom field.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  getRestApi3FieldFieldIdAssociationProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldId}/association/project',
      tags: ['Issue fields'],
      summary: 'Get field project associations',
      description:
        'Returns a [paginated](#pagination) list of project associations for the given custom field. Each association contains the ID of a project the field is associated with.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanFieldProjectAssociationSchema),
  getRestApi3FieldFieldIdContext: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldId}/context',
      tags: ['Issue custom field contexts'],
      summary: 'Get custom field contexts',
      description:
        'Returns a [paginated](#pagination) list of [ contexts](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html) for a custom field. Contexts can be returned as follows:\n\n *  With no other parameters set, all contexts.\n *  By defining `id` only, all contexts from the list of IDs.\n *  By defining `isAnyIssueType`, limit the list of contexts returned to either those that apply to all issue types (true) or those that apply to only a subset of issue types (false)\n *  By defining `isGlobalContext`, limit the list of contexts return to either those that apply to all projects (global contexts) (true) or those that apply to only a subset of projects (false).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). *Edit Workflow* [edit workflow permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Edit-Workflows)',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        isAnyIssueType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isGlobalContext: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanCustomFieldContextSchema),
  postRestApi3FieldFieldIdContext: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/field/{fieldId}/context',
      tags: ['Issue custom field contexts'],
      summary: 'Create custom field context',
      description:
        'Creates a custom field context.\n\nIf `projectIds` is empty, a global context is created. A global context is one that applies to all project. If `issueTypeIds` is empty, the context applies to all issue types.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the custom field context is created.',
    })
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
    .output(CreateCustomFieldContextSchema),
  getRestApi3FieldFieldIdContextDefaultValue: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldId}/context/defaultValue',
      tags: ['Issue custom field contexts'],
      summary: 'Get custom field contexts default values',
      description:
        'Returns a [paginated](#pagination) list of defaults for a custom field. The results can be filtered by `contextId`, otherwise all values are returned. Only the base default for each context is returned; issue-type overrides are not included. Use `GET /rest/api/3/field/{fieldId}/context/defaultValues` to retrieve those overrides. An unset base default is represented by an object containing the type and contextId without value properties.  \nThe returned object depends on type of the custom field:\n\n *  `CustomFieldContextDefaultValueDate` (type `datepicker`) for date fields.\n *  `CustomFieldContextDefaultValueDateTime` (type `datetimepicker`) for date-time fields.\n *  `CustomFieldContextDefaultValueSingleOption` (type `option.single`) for single choice select lists and radio buttons.\n *  `CustomFieldContextDefaultValueMultipleOption` (type `option.multiple`) for multiple choice select lists and checkboxes.\n *  `CustomFieldContextDefaultValueCascadingOption` (type `option.cascading`) for cascading select lists.\n *  `CustomFieldContextSingleUserPickerDefaults` (type `single.user.select`) for single users.\n *  `CustomFieldContextDefaultValueMultiUserPicker` (type `multi.user.select`) for user lists.\n *  `CustomFieldContextDefaultValueSingleGroupPicker` (type `grouppicker.single`) for single choice group pickers.\n *  `CustomFieldContextDefaultValueMultipleGroupPicker` (type `grouppicker.multiple`) for multiple choice group pickers.\n *  `CustomFieldContextDefaultValueURL` (type `url`) for URLs.\n *  `CustomFieldContextDefaultValueProject` (type `project`) for project pickers.\n *  `CustomFieldContextDefaultValueFloat` (type `float`) for floats (floating-point numbers).\n *  `CustomFieldContextDefaultValueLabels` (type `labels`) for labels.\n *  `CustomFieldContextDefaultValueTextField` (type `textfield`) for text fields.\n *  `CustomFieldContextDefaultValueTextArea` (type `textarea`) for text area fields.\n *  `CustomFieldContextDefaultValueLongText` (type `longtext`) for plain text paragraph fields.\n *  `CustomFieldContextDefaultValueReadOnly` (type `readonly`) for read only (text) fields.\n *  `CustomFieldContextDefaultValueMultipleVersion` (type `version.multiple`) for single choice version pickers.\n *  `CustomFieldContextDefaultValueSingleVersion` (type `version.single`) for multiple choice version pickers.\n\nForge custom fields [types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/#data-types) are also supported, returning:\n\n *  `CustomFieldContextDefaultValueForgeStringFieldBean` (type `forge.string`) for Forge string fields.\n *  `CustomFieldContextDefaultValueForgeMultiStringFieldBean` (type `forge.string.list`) for Forge string collection fields.\n *  `CustomFieldContextDefaultValueForgeObjectFieldBean` (type `forge.object`) for Forge object fields.\n *  `CustomFieldContextDefaultValueForgeDateTimeFieldBean` (type `forge.datetime`) for Forge date-time fields.\n *  `CustomFieldContextDefaultValueForgeGroupFieldBean` (type `forge.group`) for Forge group fields.\n *  `CustomFieldContextDefaultValueForgeMultiGroupFieldBean` (type `forge.group.list`) for Forge group collection fields.\n *  `CustomFieldContextDefaultValueForgeNumberFieldBean` (type `forge.number`) for Forge number fields.\n *  `CustomFieldContextDefaultValueForgeUserFieldBean` (type `forge.user`) for Forge user fields.\n *  `CustomFieldContextDefaultValueForgeMultiUserFieldBean` (type `forge.user.list`) for Forge user collection fields.\n\n**Deprecated:** This API is deprecated and will be removed in October 2026. A replacement API that supports multiple default values per issue type within a context is coming soon. See the deprecation notice [CHANGE-3082](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3082) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanCustomFieldContextDefaultValueSchema),
  putRestApi3FieldFieldIdContextDefaultValue: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/{fieldId}/context/defaultValue',
      tags: ['Issue custom field contexts'],
      summary: 'Set custom field contexts default values',
      description:
        'Sets default for contexts of a custom field. Default are defined using these objects:\n\n *  `CustomFieldContextDefaultValueDate` (type `datepicker`) for date fields.\n *  `CustomFieldContextDefaultValueDateTime` (type `datetimepicker`) for date-time fields.\n *  `CustomFieldContextDefaultValueSingleOption` (type `option.single`) for single choice select lists and radio buttons.\n *  `CustomFieldContextDefaultValueMultipleOption` (type `option.multiple`) for multiple choice select lists and checkboxes.\n *  `CustomFieldContextDefaultValueCascadingOption` (type `option.cascading`) for cascading select lists.\n *  `CustomFieldContextSingleUserPickerDefaults` (type `single.user.select`) for single users.\n *  `CustomFieldContextDefaultValueMultiUserPicker` (type `multi.user.select`) for user lists.\n *  `CustomFieldContextDefaultValueSingleGroupPicker` (type `grouppicker.single`) for single choice group pickers.\n *  `CustomFieldContextDefaultValueMultipleGroupPicker` (type `grouppicker.multiple`) for multiple choice group pickers.\n *  `CustomFieldContextDefaultValueURL` (type `url`) for URLs.\n *  `CustomFieldContextDefaultValueProject` (type `project`) for project pickers.\n *  `CustomFieldContextDefaultValueFloat` (type `float`) for floats (floating-point numbers).\n *  `CustomFieldContextDefaultValueLabels` (type `labels`) for labels.\n *  `CustomFieldContextDefaultValueTextField` (type `textfield`) for text fields.\n *  `CustomFieldContextDefaultValueTextArea` (type `textarea`) for text area fields.\n *  `CustomFieldContextDefaultValueLongText` (type `longtext`) for plain text paragraph fields.\n *  `CustomFieldContextDefaultValueReadOnly` (type `readonly`) for read only (text) fields.\n *  `CustomFieldContextDefaultValueMultipleVersion` (type `version.multiple`) for single choice version pickers.\n *  `CustomFieldContextDefaultValueSingleVersion` (type `version.single`) for multiple choice version pickers.\n\nForge custom fields [types](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field-type/#data-types) are also supported, returning:\n\n *  `CustomFieldContextDefaultValueForgeStringFieldBean` (type `forge.string`) for Forge string fields.\n *  `CustomFieldContextDefaultValueForgeMultiStringFieldBean` (type `forge.string.list`) for Forge string collection fields.\n *  `CustomFieldContextDefaultValueForgeObjectFieldBean` (type `forge.object`) for Forge object fields.\n *  `CustomFieldContextDefaultValueForgeDateTimeFieldBean` (type `forge.datetime`) for Forge date-time fields.\n *  `CustomFieldContextDefaultValueForgeGroupFieldBean` (type `forge.group`) for Forge group fields.\n *  `CustomFieldContextDefaultValueForgeMultiGroupFieldBean` (type `forge.group.list`) for Forge group collection fields.\n *  `CustomFieldContextDefaultValueForgeNumberFieldBean` (type `forge.number`) for Forge number fields.\n *  `CustomFieldContextDefaultValueForgeUserFieldBean` (type `forge.user`) for Forge user fields.\n *  `CustomFieldContextDefaultValueForgeMultiUserFieldBean` (type `forge.user.list`) for Forge user collection fields.\n\nOnly one type of default object can be included in a request. To remove a default for a context, set the default parameter to `null`.\n\n**Deprecated:** This API is deprecated and will be removed in October 2026. A replacement API that supports multiple default values per issue type within a context is coming soon. See the deprecation notice [CHANGE-3082](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3082) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if operation is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        defaultValues: v.optional(v.array(CustomFieldContextDefaultValueSchema)),
      }),
    )
    .output(v.any()),
  getRestApi3FieldFieldIdContextDefaultValues: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldId}/context/defaultValues',
      tags: ['Issue custom field contexts'],
      summary: 'Get default values for a custom field grouped by context and issue type',
      description:
        "Returns a paginated list of default values grouped by custom field context.\n\nEach context includes its base default with `isAnyIssueType=true`, even in a restricted context or when unset (`value: null`). Additional entries are explicitly stored issue-type overrides. Inherited defaults are not duplicated. Pagination is by context. Filtering by \\{@code issueTypeId\\} limits only the returned overrides; each returned context still includes its base default, even when none of its overrides match the filter.\n\nThe value object on each entry is the same polymorphic `CustomFieldContextDefaultValueBean` exposed by the deprecated `GET /defaultValue` endpoint - its concrete subtype depends on the custom field's type (see the list of supported types on that endpoint).\n\nOnly tenants enrolled in the early access program (EAP) can access this resource. See the [EAP announcement](https://ecosystem.atlassian.net/browse/CHANGE-3082) for details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanContextDefaultValuesSchema),
  putRestApi3FieldFieldIdContextDefaultValues: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/{fieldId}/context/defaultValues',
      tags: ['Issue custom field contexts'],
      summary: 'Set default values for a custom field by context and issue type',
      description:
        'Updates default values for individual issue types in custom field contexts.\n\nOnly tenants enrolled in the early access program (EAP) can access this resource. See the [EAP announcement](https://ecosystem.atlassian.net/browse/CHANGE-3082) for details.\n\nEach entry targets either one issue type through \\{@code issueTypeId\\}, or the catch-all configuration through \\{@code isAnyIssueType=true\\}. Null clears the base default. Each context group requires defaultValues. In merge mode (the default), omitted defaults are preserved. In replace mode, omitted defaults are cleared and removeOverride is invalid. Each scope may appear only once. The operation defaults to \\{@code set\\}, which requires a value. \\{@code operation="removeOverride"\\} requires issueTypeId and allows the value property to be omitted or null. The contextId belongs on the context group; setting contextId inside the value object is invalid.',
      successStatus: 204,
      successDescription: 'Returned if all default values were updated successfully.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contexts: v.pipe(
          v.array(ContextDefaultValueUpdateSchema),
          v.description('The contexts to update.'),
        ),
      }),
    )
    .output(v.any()),
  getRestApi3FieldFieldIdContextIssuetypemapping: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldId}/context/issuetypemapping',
      tags: ['Issue custom field contexts'],
      summary: 'Get issue types for custom field context',
      description:
        'Returns a [paginated](#pagination) list of context to issue type mappings for a custom field. Mappings are returned for all contexts or a list of contexts. Mappings are ordered first by context ID and then by issue type ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if operation is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanIssueTypeToContextMappingSchema),
  postRestApi3FieldFieldIdContextMapping: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/field/{fieldId}/context/mapping',
      tags: ['Issue custom field contexts'],
      summary: 'Get custom field contexts for projects and issue types',
      description:
        'Returns a [paginated](#pagination) list of project and issue type mappings and, for each mapping, the ID of a [custom field context](https://confluence.atlassian.com/x/k44fOw) that applies to the project and issue type.\n\nIf there is no custom field context assigned to the project then, if present, the custom field context that applies to all projects is returned if it also applies to the issue type or all issue types. If a custom field context is not found, the returned custom field context ID is `null`.\n\nDuplicate project and issue type mappings cannot be provided in the request.\n\nThe order of the returned values is the same as provided in the request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        mappings: v.pipe(
          v.array(ProjectIssueTypeMappingSchema),
          v.description('The project and issue type mappings.'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(PageBeanContextForProjectAndIssueTypeSchema),
  getRestApi3FieldFieldIdContextProjectmapping: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldId}/context/projectmapping',
      tags: ['Issue custom field contexts'],
      summary: 'Get project mappings for custom field context',
      description:
        'Returns a [paginated](#pagination) list of context to project mappings for a custom field. The result can be filtered by `contextId`. Otherwise, all mappings are returned. Invalid IDs are ignored.\n\n**Note:** Jira is adding support for multiple field contexts per project. On sites where this is enabled, a custom field can have more than one context associated with the same project, so this operation can return several mappings that share the same `projectId`, each with a different `contextId`. Do not assume that a project appears at most once in the response. See [CHANGE-3082](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3082) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanCustomFieldContextProjectMappingSchema),
  putRestApi3FieldFieldIdContextContextId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}',
      tags: ['Issue custom field contexts'],
      summary: 'Update custom field context',
      description:
        'Updates a [ custom field context](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the context is updated.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  deleteRestApi3FieldFieldIdContextContextId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}',
      tags: ['Issue custom field contexts'],
      summary: 'Delete custom field context',
      description:
        'Deletes a [ custom field context](https://confluence.atlassian.com/adminjiracloud/what-are-custom-field-contexts-991923859.html).\n\nThis API will not allow removing the global context from April 2026. Instead, an HTTP 400 response will be returned. See [CHANGE-3019](https://developer.atlassian.com/changelog/#CHANGE-3019)\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the context is deleted.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  putRestApi3FieldFieldIdContextContextIdIssuetype: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/issuetype',
      tags: ['Issue custom field contexts'],
      summary: 'Add issue types to context',
      description:
        'Adds issue types to a custom field context, appending the issue types to the issue types list.\n\nA custom field context without any issue types applies to all issue types. Adding issue types replaces the any-issue-type mapping unless \\{@code isAnyIssueType\\} is true. Specific IDs and \\{@code isAnyIssueType=true\\} are mutually exclusive.\n\nIf any of the issue types exists in the custom field context, the operation fails and no issue types are added. Requesting \\{@code isAnyIssueType=true\\} when the context already applies to all issue types also returns HTTP 400.\n\nThis API will not allow adding issue types to the global context from April 2026. Instead, an HTTP 400 response will be returned. See [CHANGE-3019](https://developer.atlassian.com/changelog/#CHANGE-3019)\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if operation is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  postRestApi3FieldFieldIdContextContextIdIssuetypeRemove: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/issuetype/remove',
      tags: ['Issue custom field contexts'],
      summary: 'Remove issue types from context',
      description:
        'Removes issue types from a custom field context.\n\nA custom field context without any issue types applies to all issue types.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if operation is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  getRestApi3FieldFieldIdContextContextIdOption: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/option',
      tags: ['Issue custom field options'],
      summary: 'Get custom field options (context)',
      description:
        'Returns a [paginated](#pagination) list of all custom field option for a context. Options are returned first then cascading options, in the order they display in Jira.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). *Edit Workflow* [edit workflow permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/#Edit-Workflows)',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        optionId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        query: v.optional(v.string()),
        onlyOptions: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(PageBeanCustomFieldContextOptionSchema),
  postRestApi3FieldFieldIdContextContextIdOption: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/option',
      tags: ['Issue custom field options'],
      summary: 'Create custom field options (context)',
      description:
        'Creates options and, where the custom select field is of the type Select List (cascading), cascading options for a custom select field. The options are added to a context of the field.\n\nThe maximum number of options that can be created per request is 1000 and each field can have a maximum of 10000 options.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(CustomFieldCreatedContextOptionsListSchema),
  putRestApi3FieldFieldIdContextContextIdOption: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/option',
      tags: ['Issue custom field options'],
      summary: 'Update custom field options (context)',
      description:
        "Updates the options of a custom field.\n\nIf any of the options are not found, no options are updated. Options where the values in the request match the current values aren't updated and aren't reported in the response.\n\nNote that this operation **only works for issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource**, it cannot be used with issue field select list options created by Connect apps.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(CustomFieldUpdatedContextOptionsListSchema),
  putRestApi3FieldFieldIdContextContextIdOptionMove: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/option/move',
      tags: ['Issue custom field options'],
      summary: 'Reorder custom field options (context)',
      description:
        'Changes the order of custom field options or cascading options in a context.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if options are reordered.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/option/{optionId}',
      tags: ['Issue custom field options'],
      summary: 'Delete custom field options (context)',
      description:
        'Deletes a custom field option.\n\nOptions with cascading options cannot be deleted without deleting the cascading options first.\n\nThis operation works for custom field options created in Jira or the operations from this resource. **To work with issue field select list options created for Connect apps use the [Issue custom field options (apps)](#api-group-issue-custom-field-options--apps-) operations.**\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the option is deleted.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteRestApi3FieldFieldIdContextContextIdOptionOptionIdIssue: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/option/{optionId}/issue',
      tags: ['Issue custom field options'],
      summary: 'Replace custom field options',
      description:
        'Replaces the options of a custom field.\n\nNote that this operation **only works for issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource**, it cannot be used with issue field select list options created by Connect or Forge apps.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
    })
    .input(
      v.object({
        fieldId: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        replaceWith: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        jql: v.optional(v.string()),
      }),
    ),
  putRestApi3FieldFieldIdContextContextIdProject: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/project',
      tags: ['Issue custom field contexts'],
      summary: 'Assign custom field context to projects',
      description:
        'Assigns a custom field context to projects.\n\nIf any project in the request is assigned to any context of the custom field, the operation fails.\n\nThis API will not allow adding projects to the global context from April 2026. Instead, an HTTP 400 response will be returned. See [CHANGE-3019](https://developer.atlassian.com/changelog/#CHANGE-3019)\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if operation is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  postRestApi3FieldFieldIdContextContextIdProjectRemove: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/field/{fieldId}/context/{contextId}/project/remove',
      tags: ['Issue custom field contexts'],
      summary: 'Remove custom field context from projects',
      description:
        'Removes a custom field context from projects.\n\nA custom field context without any projects applies to all projects. Removing all projects from a custom field context would result in it applying to all projects.\n\nIf any project in the request is not assigned to the context, or the operation would result in two global contexts for the field, the operation fails.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the custom field context is removed from the projects.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        contextId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  getRestApi3FieldFieldIdContexts: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldId}/contexts',
      tags: ['Issue fields'],
      summary: 'Get contexts for a field',
      description:
        'Returns a [paginated](#pagination) list of the contexts a field is used in. Deprecated, use [ Get custom field contexts](#api-rest-api-3-field-fieldId-context-get).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(PageBeanContextSchema),
  getRestApi3FieldFieldIdScreens: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldId}/screens',
      tags: ['Screens'],
      summary: 'Get screens for a field',
      description:
        'Returns a [paginated](#pagination) list of the screens a field is used in.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldId: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanScreenWithTabSchema),
  getRestApi3FieldFieldKeyOption: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldKey}/option',
      tags: ['Issue custom field options (apps)'],
      summary: 'Get all issue field options',
      description:
        'Returns a [paginated](#pagination) list of all the options of a select list issue field. A select list issue field is a type of [issue field](https://developer.atlassian.com/cloud/jira/platform/modules/issue-field/) that enables a user to select a value from a list of options.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldKey: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanIssueFieldOptionSchema),
  postRestApi3FieldFieldKeyOption: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/field/{fieldKey}/option',
      tags: ['Issue custom field options (apps)'],
      summary: 'Create issue field option',
      description:
        'Creates an option for a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\nEach field can have a maximum of 10000 options, and each option can have a maximum of 10000 scopes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(IssueFieldOptionSchema),
  getRestApi3FieldFieldKeyOptionSuggestionsEdit: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldKey}/option/suggestions/edit',
      tags: ['Issue custom field options (apps)'],
      summary: 'Get selectable issue field options',
      description:
        'Returns a [paginated](#pagination) list of options for a select list issue field that can be viewed and selected by the user.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldKey: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(PageBeanIssueFieldOptionSchema),
  getRestApi3FieldFieldKeyOptionSuggestionsSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldKey}/option/suggestions/search',
      tags: ['Issue custom field options (apps)'],
      summary: 'Get visible issue field options',
      description:
        'Returns a [paginated](#pagination) list of options for a select list issue field that can be viewed by the user.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldKey: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(PageBeanIssueFieldOptionSchema),
  getRestApi3FieldFieldKeyOptionOptionId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/field/{fieldKey}/option/{optionId}',
      tags: ['Issue custom field options (apps)'],
      summary: 'Get issue field option',
      description:
        'Returns an option from a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      successDescription: 'Returned if the requested option is returned.',
    })
    .input(
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(IssueFieldOptionSchema),
  putRestApi3FieldFieldKeyOptionOptionId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/field/{fieldKey}/option/{optionId}',
      tags: ['Issue custom field options (apps)'],
      summary: 'Update issue field option',
      description:
        'Updates or creates an option for a select list issue field. This operation requires that the option ID is provided when creating an option, therefore, the option ID needs to be specified as a path and body parameter. The option ID provided in the path and body must be identical.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      successDescription: 'Returned if the option is updated or created.',
    })
    .input(
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(IssueFieldOptionSchema),
  deleteRestApi3FieldFieldKeyOptionOptionId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/field/{fieldKey}/option/{optionId}',
      tags: ['Issue custom field options (apps)'],
      summary: 'Delete issue field option',
      description:
        'Deletes an option from a select list issue field.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      successStatus: 204,
      successDescription: 'Returned if the field option is deleted.',
    })
    .input(
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  deleteRestApi3FieldFieldKeyOptionOptionIdIssue: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/field/{fieldKey}/option/{optionId}/issue',
      tags: ['Issue custom field options (apps)'],
      summary: 'Replace issue field option',
      description:
        'Deselects an issue-field select-list option from all issues where it is selected. A different option can be selected to replace the deselected option. The update can also be limited to a smaller set of issues by using a JQL query.\n\nConnect and Forge app users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) can override the screen security configuration using `overrideScreenSecurity` and `overrideEditableFlag`.\n\nThis is an [asynchronous operation](#async). The response object contains a link to the long-running task.\n\nNote that this operation **only works for issue field select list options added by Connect apps**, it cannot be used with issue field select list options created in Jira or using operations from the [Issue custom field options](#api-group-Issue-custom-field-options) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). Jira permissions are not required for the app providing the field.',
      successStatus: 204,
    })
    .input(
      v.object({
        fieldKey: v.string(),
        optionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        replaceWith: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        jql: v.optional(v.string()),
        overrideScreenSecurity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        overrideEditableFlag: v.optional(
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
    ),
  deleteRestApi3FieldId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/field/{id}',
      tags: ['Issue fields'],
      summary: 'Delete custom field',
      description:
        'Deletes a custom field. The custom field is deleted whether it is in the trash or not. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
  postRestApi3FieldIdRestore: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/field/{id}/restore',
      tags: ['Issue fields'],
      summary: 'Restore custom field from trash',
      description:
        'Restores a custom field from trash. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.any()),
  postRestApi3FieldIdTrash: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/field/{id}/trash',
      tags: ['Issue fields'],
      summary: 'Move custom field to trash',
      description:
        'Moves a custom field to trash. See [Edit or delete a custom field](https://confluence.atlassian.com/x/Z44fOw) for more information on trashing and deleting custom fields.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.any()),
  getRestApi3Fieldconfiguration: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/fieldconfiguration',
      tags: ['Issue field configurations'],
      summary: 'Get all field configurations',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of field configurations. The list can be for all field configurations or a subset determined by any combination of these criteria:\n\n *  a list of field configuration item IDs.\n *  whether the field configuration is a default.\n *  whether the field configuration name or description contains a query string.\n\nOnly field configurations used in company-managed (classic) projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        isDefault: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(PageBeanFieldConfigurationDetailsSchema),
  postRestApi3Fieldconfiguration: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/fieldconfiguration',
      tags: ['Issue field configurations'],
      summary: 'Create field configuration',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nCreates a field configuration. The field configuration is created with the same field properties as the default configuration, with all the fields being optional.\n\nThis operation can only create configurations for use in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(FieldConfigurationDetailsSchema)
    .output(FieldConfigurationSchema),
  putRestApi3FieldconfigurationId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/fieldconfiguration/{id}',
      tags: ['Issue field configurations'],
      summary: 'Update field configuration',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nUpdates a field configuration. The name and the description provided in the request override the existing values.\n\nThis operation can only update configurations used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  deleteRestApi3FieldconfigurationId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/fieldconfiguration/{id}',
      tags: ['Issue field configurations'],
      summary: 'Delete field configuration',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nDeletes a field configuration.\n\nThis operation can only delete configurations used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  getRestApi3FieldconfigurationIdFields: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/fieldconfiguration/{id}/fields',
      tags: ['Issue field configurations'],
      summary: 'Get field configuration items',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of all fields for a configuration.\n\nOnly the fields from configurations used in company-managed (classic) projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanFieldConfigurationItemSchema),
  putRestApi3FieldconfigurationIdFields: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/fieldconfiguration/{id}/fields',
      tags: ['Issue field configurations'],
      summary: 'Update field configuration items',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nUpdates fields in a field configuration. The properties of the field configuration fields provided override the existing values.\n\nThis operation can only update field configurations used in company-managed (classic) projects.\n\nThe operation can set the renderer for text fields to the default text renderer (`text-renderer`) or wiki style renderer (`wiki-renderer`). However, the renderer cannot be updated for fields using the autocomplete renderer (`autocomplete-renderer`).\n\nHiding a field deletes it from the field configuration - deleting the required, description and renderer type values as well. As a result, hiding and unhiding will not restore the other values but use their default values.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  getRestApi3Fieldconfigurationscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/fieldconfigurationscheme',
      tags: ['Issue field configurations'],
      summary: 'Get all field configuration schemes',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of field configuration schemes.\n\nOnly field configuration schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
    .output(PageBeanFieldConfigurationSchemeSchema),
  postRestApi3Fieldconfigurationscheme: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/fieldconfigurationscheme',
      tags: ['Issue field configurations'],
      summary: 'Create field configuration scheme',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nCreates a field configuration scheme.\n\nThis operation can only create field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(UpdateFieldConfigurationSchemeDetailsSchema)
    .output(FieldConfigurationSchemeSchema),
  getRestApi3FieldconfigurationschemeMapping: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/fieldconfigurationscheme/mapping',
      tags: ['Issue field configurations'],
      summary: 'Get field configuration issue type items',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of field configuration issue type items.\n\nOnly items used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        fieldConfigurationSchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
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
    .output(PageBeanFieldConfigurationIssueTypeItemSchema),
  getRestApi3FieldconfigurationschemeProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/fieldconfigurationscheme/project',
      tags: ['Issue field configurations'],
      summary: 'Get field configuration schemes for projects',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nReturns a [paginated](#pagination) list of field configuration schemes and, for each scheme, a list of the projects that use it.\n\nThe list is sorted by field configuration scheme ID. The first item contains the list of project IDs assigned to the default field configuration scheme.\n\nOnly field configuration schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(PageBeanFieldConfigurationSchemeProjectsSchema),
  putRestApi3FieldconfigurationschemeProject: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/fieldconfigurationscheme/project',
      tags: ['Issue field configurations'],
      summary: 'Assign field configuration scheme to project',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nAssigns a field configuration scheme to a project. If the field configuration scheme ID is `null`, the operation assigns the default field configuration scheme.\n\nField configuration schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(FieldConfigurationSchemeProjectAssociationSchema)
    .output(v.any()),
  putRestApi3FieldconfigurationschemeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/fieldconfigurationscheme/{id}',
      tags: ['Issue field configurations'],
      summary: 'Update field configuration scheme',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nUpdates a field configuration scheme.\n\nThis operation can only update field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  deleteRestApi3FieldconfigurationschemeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/fieldconfigurationscheme/{id}',
      tags: ['Issue field configurations'],
      summary: 'Delete field configuration scheme',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nDeletes a field configuration scheme.\n\nThis operation can only delete field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  putRestApi3FieldconfigurationschemeIdMapping: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/fieldconfigurationscheme/{id}/mapping',
      tags: ['Issue field configurations'],
      summary: 'Assign issue types to field configurations',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nAssigns issue types to field configurations on field configuration scheme.\n\nThis operation can only modify field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  postRestApi3FieldconfigurationschemeIdMappingDelete: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/fieldconfigurationscheme/{id}/mapping/delete',
      tags: ['Issue field configurations'],
      summary: 'Remove issue types from field configuration scheme',
      description:
        'Deprecated, use [ Field schemes](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-field-schemes/#api-group-field-schemes) which supports field association schemes.\n\nRemoves issue types from the field configuration scheme.\n\nThis operation can only modify field configuration schemes used in company-managed (classic) projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  postRestApi3Filter: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/filter',
      tags: ['Filters'],
      summary: 'Create filter',
      description:
        'Creates a filter. The filter is shared according to the [default share scope](#api-rest-api-3-filter-post). The filter is not selected as a favorite.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(FilterSchema),
  getRestApi3FilterDefaultShareScope: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/filter/defaultShareScope',
      tags: ['Filter sharing'],
      summary: 'Get default share scope',
      description:
        'Returns the default sharing settings for new filters and dashboards for a user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(DefaultShareScopeSchema),
  putRestApi3FilterDefaultShareScope: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/filter/defaultShareScope',
      tags: ['Filter sharing'],
      summary: 'Set default share scope',
      description:
        'Sets the default sharing for new filters and dashboards for a user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(DefaultShareScopeSchema)
    .output(DefaultShareScopeSchema),
  getRestApi3FilterFavourite: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/filter/favourite',
      tags: ['Filters'],
      summary: 'Get favorite filters',
      description:
        'Returns the visible favorite filters of the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** A favorite filter is only visible to the user where the filter is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.\n\nFor example, if the user favorites a public filter that is subsequently made private that filter is not returned by this operation.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(v.array(FilterSchema)),
  getRestApi3FilterMy: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/filter/my',
      tags: ['Filters'],
      summary: 'Get my filters',
      description:
        "Returns the filters owned by the user. If `includeFavourites` is `true`, the user's visible favorite filters are also returned.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, a favorite filters is only visible to the user where the filter is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.\n\nFor example, if the user favorites a public filter that is subsequently made private that filter is not returned by this operation.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        expand: v.optional(v.string()),
        includeFavourites: v.optional(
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
    .output(v.array(FilterSchema)),
  getRestApi3FilterSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/filter/search',
      tags: ['Filters'],
      summary: 'Search for filters',
      description:
        'Returns a [paginated](#pagination) list of filters. Use this operation to get:\n\n *  specific filters, by defining `id` only.\n *  filters that match all of the specified attributes. For example, all filters for a user with a particular word in their name. When multiple attributes are specified only filters matching all attributes are returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, only the following filters that match the query parameters are returned:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        filterName: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
        owner: v.optional(v.string()),
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(
          v.optional(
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
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        isSubstringMatch: v.optional(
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
    .output(PageBeanFilterDetailsSchema),
  getRestApi3FilterId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/filter/{id}',
      tags: ['Filters'],
      summary: 'Get filter',
      description:
        'Returns a filter.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, the filter is only returned where it is:\n\n *  owned by the user.\n *  shared with a group that the user is a member of.\n *  shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  shared with a public project.\n *  shared with the public.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(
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
    .output(FilterSchema),
  putRestApi3FilterId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/filter/{id}',
      tags: ['Filters'],
      summary: 'Update filter',
      description:
        "Updates a filter. Use this operation to update a filter's name, description, JQL, or sharing.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however the user must own the filter.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
        overrideSharePermissions: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(FilterSchema),
  deleteRestApi3FilterId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/filter/{id}',
      tags: ['Filters'],
      summary: 'Delete filter',
      description:
        'Delete a filter.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however filters can only be deleted by the creator of the filter or a user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getRestApi3FilterIdColumns: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/filter/{id}/columns',
      tags: ['Filters'],
      summary: 'Get columns',
      description:
        "Returns the columns configured for a filter. The column configuration is used when the filter's results are viewed in *List View* with the *Columns* set to *Filter*.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, column details are only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(ColumnItemSchema)),
  putRestApi3FilterIdColumns: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/filter/{id}/columns',
      tags: ['Filters'],
      summary: 'Set columns',
      description:
        'Sets the columns for a filter. Only navigable fields can be set as columns. Use [Get fields](#api-rest-api-3-field-get) to get the list fields in Jira. A navigable field has `navigable` set to `true`.\n\nSend the columns as a JSON request body, for example `{"columns": ["summary", "description"]}`. To remove all columns from the filter, send an empty `columns` array or omit `columns` from the request body.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, columns are only set for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        columns: v.optional(v.array(v.string())),
      }),
    )
    .output(v.any()),
  deleteRestApi3FilterIdColumns: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/filter/{id}/columns',
      tags: ['Filters'],
      summary: 'Reset columns',
      description:
        "Reset the user's column configuration for the filter to the default.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, columns are only reset for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putRestApi3FilterIdFavourite: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/filter/{id}/favourite',
      tags: ['Filters'],
      summary: 'Add filter as favorite',
      description:
        'Add a filter as a favorite for the user.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, the user can only favorite:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(FilterSchema),
  deleteRestApi3FilterIdFavourite: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/filter/{id}/favourite',
      tags: ['Filters'],
      summary: 'Remove filter as favorite',
      description:
        "Removes a filter as a favorite for the user. Note that this operation only removes filters visible to the user from the user's favorites list. For example, if the user favorites a public filter that is subsequently made private (and is therefore no longer visible on their favorites list) they cannot remove it from their favorites list.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(FilterSchema),
  putRestApi3FilterIdOwner: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/filter/{id}/owner',
      tags: ['Filters'],
      summary: 'Change filter owner',
      description:
        'Changes the owner of the filter.\n\n**[Permissions](#permissions) required:** Permission to access Jira. However, the user must own the filter or have the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        accountId: v.pipe(v.string(), v.description('The account ID of the new owner.')),
      }),
    )
    .output(v.any()),
  getRestApi3FilterIdPermission: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/filter/{id}/permission',
      tags: ['Filter sharing'],
      summary: 'Get share permissions',
      description:
        'Returns the share permissions for a filter. A filter can be shared with groups, projects, all logged-in users, or the public. Sharing with all logged-in users or the public is known as a global share permission.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, share permissions are only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(SharePermissionSchema)),
  postRestApi3FilterIdPermission: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/filter/{id}/permission',
      tags: ['Filter sharing'],
      summary: 'Add share permission',
      description:
        'Add a share permissions to a filter. If you add a global share permission (one for all logged-in users or the public) it will overwrite all share permissions for the filter.\n\nBe aware that this operation uses different objects for updating share permissions compared to [Update filter](#api-rest-api-3-filter-id-put).\n\n**[Permissions](#permissions) required:** *Share dashboards and filters* [global permission](https://confluence.atlassian.com/x/x4dKLg) and the user must own the filter.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.array(SharePermissionSchema)),
  getRestApi3FilterIdPermissionPermissionId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/filter/{id}/permission/{permissionId}',
      tags: ['Filter sharing'],
      summary: 'Get share permission',
      description:
        'Returns a share permission for a filter. A filter can be shared with groups, projects, all logged-in users, or the public. Sharing with all logged-in users or the public is known as a global share permission.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None, however, a share permission is only returned for:\n\n *  filters owned by the user.\n *  filters shared with a group that the user is a member of.\n *  filters shared with a private project that the user has *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for.\n *  filters shared with a public project.\n *  filters shared with the public.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SharePermissionSchema),
  deleteRestApi3FilterIdPermissionPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/filter/{id}/permission/{permissionId}',
      tags: ['Filter sharing'],
      summary: 'Delete share permission',
      description:
        'Deletes a share permission from a filter.\n\n**[Permissions](#permissions) required:** Permission to access Jira and the user must own the filter.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postRestApi3ForgePanelActionBulkAsync: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/forge/panel/action/bulk/async',
      tags: ['Issue panels'],
      summary: 'Bulk pin or unpin issue panel to projects',
      description:
        'Bulk pin or unpin an issue panel (added by a Forge app) to or from multiple projects.\n\nThe operation runs asynchronously. The response includes a task ID - use the [Get task](#api-rest-api-3-task-taskId-get) endpoint to check progress.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 202,
      successDescription: 'Accepted. Returns the task ID for polling progress.',
    })
    .input(ForgePanelProjectPinRequestSchema)
    .output(ForgePanelProjectPinAsyncResponseSchema),
  postRestApi3ForgePanelActionBulkStatus: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/forge/panel/action/bulk/status',
      tags: ['Issue panels'],
      summary: 'Get issue panel pin status for projects',
      description:
        'Get the pin status of an issue panel (added by a Forge app) for multiple projects.\n\nThe operation is read-only and runs synchronously. Projects that do not exist, or that you do not have permission to access, are returned in the response with the panel reported as not pinned and the reason in the `error` field; the request itself still succeeds.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(ForgePanelProjectPinStatusRequestSchema)
    .output(ForgePanelProjectPinStatusResponseSchema),
  getRestApi3Group: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/group',
      tags: ['Groups'],
      summary: 'Get group',
      description:
        'This operation is deprecated, use [`group/member`](#api-rest-api-3-group-member-get).\n\nReturns all users in a group.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(GroupSchema),
  postRestApi3Group: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/group',
      tags: ['Groups'],
      summary: 'Create group',
      description:
        'Creates a group.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(AddGroupBeanSchema)
    .output(GroupSchema),
  deleteRestApi3Group: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/group',
      tags: ['Groups'],
      summary: 'Remove group',
      description:
        'Deletes a group.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* strategic [group](https://confluence.atlassian.com/x/24xjL)).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        swapGroup: v.optional(v.string()),
        swapGroupId: v.optional(v.string()),
      }),
    ),
  getRestApi3GroupBulk: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/group/bulk',
      tags: ['Groups'],
      summary: 'Bulk get groups',
      description:
        'Returns a [paginated](#pagination) list of groups.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        accessType: v.optional(v.string()),
        applicationKey: v.optional(v.string()),
      }),
    )
    .output(PageBeanGroupDetailsSchema),
  getRestApi3GroupMember: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/group/member',
      tags: ['Groups'],
      summary: 'Get users from group',
      description:
        'Returns a [paginated](#pagination) list of all users in a group.\n\nNote that users are ordered by username, however the username is not returned in the results due to privacy reasons.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        includeInactiveUsers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanUserDetailsSchema),
  postRestApi3GroupUser: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/group/user',
      tags: ['Groups'],
      summary: 'Add user to group',
      description:
        'Adds a user to a group.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        groupname: v.optional(v.string()),
        groupId: v.optional(v.string()),
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This property is no longer available. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
            ),
          ),
        ),
      }),
    )
    .output(GroupSchema),
  deleteRestApi3GroupUser: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/group/user',
      tags: ['Groups'],
      summary: 'Remove user from group',
      description:
        'Removes a user from a group.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).',
      successDescription: 'Returned if the request is successful.',
    })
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
    ),
  getRestApi3GroupsPicker: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/groups/picker',
      tags: ['Groups'],
      summary: 'Find groups',
      description:
        'Returns a list of groups whose names contain a query string. A list of group names can be provided to exclude groups from the results.\n\nThe primary use case for this resource is to populate a group picker suggestions list. To this end, the returned object includes the `html` field where the matched query term is highlighted in the group name with the HTML strong tag. Also, the groups list is wrapped in a response object that contains a header for use in the picker, specifically *Showing X of Y matching groups*.\n\nThe list returns with the groups sorted. If no groups match the list criteria, an empty list is returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg). Anonymous calls and calls by users without the required permission return an empty list.\n\n*Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Without this permission, calls where query is not an exact match to an existing group will return an empty list.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        accountId: v.optional(v.string()),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        excludeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        caseInsensitive: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        userName: v.optional(v.string()),
      }),
    )
    .output(FoundGroupsSchema),
  getRestApi3Groupuserpicker: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/groupuserpicker',
      tags: ['Group and user picker'],
      summary: 'Find users and groups',
      description:
        'Returns a list of users and groups matching a string. The string is used:\n\n *  for users, to find a case-insensitive match with display name and e-mail address. Note that if a user has hidden their email address in their user profile, partial matches of the email address will not find the user. An exact match is required.\n *  for groups, to find a case-sensitive match with group name.\n\nFor example, if the string *tin* is used, records with the display name *Tina*, email address *sarah@tinplatetraining.com*, and the group *accounting* would be returned.\n\nOptionally, the search can be refined to:\n\n *  the projects and issue types associated with a custom field, such as a user picker. The search can then be further refined to return only users and groups that have permission to view specific:\n    \n     *  projects.\n     *  issue types.\n    \n    If multiple projects or issue types are specified, they must be a subset of those enabled for the custom field or no results are returned. For example, if a field is enabled for projects A, B, and C then the search could be limited to projects B and C. However, if the search is limited to projects B and D, nothing is returned.\n *  not return Connect app users and groups.\n *  return groups that have a case-insensitive match with the query.\n\nThe primary use case for this resource is to populate a picker field suggestion list with users or groups. To this end, the returned object includes an `html` field for each list. This field highlights the matched query term in the item name with the HTML strong tag. Also, each list is wrapped in a response object that contains a header for use in a picker, specifically *Showing X of Y matching groups*.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/yodKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        query: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        showAvatar: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fieldId: v.optional(v.string()),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        issueTypeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        avatarSize: v.optional(
          v.optional(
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
        ),
        caseInsensitive: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        excludeConnectAddons: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        includeAiAgents: v.optional(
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
    .output(FoundUsersAndGroupsSchema),
  getRestApi3InstanceLicense: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/instance/license',
      tags: ['License metrics'],
      summary: 'Get license',
      description:
        'Returns licensing information about the Jira instance.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(LicenseSchema),
  getRestApi3InvalidJqlsAccessLog: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/invalid-jqls-access-log',
      tags: ['JQL'],
      summary: 'Get invalid JQL searches',
      description:
        'Returns JQL searches that need updating because Jira can no longer support them. Use the entries to find affected saved filters and JQL used by apps, automations, scripts, or REST integrations.\n\nEntries are ordered by creation time, newest first, and retained for three days. Pass the `nextPageToken` returned in a previous response to retrieve the next page. Results may be restricted to a user by external account ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* global permission.',
      successDescription: 'Returned when the request is successful.',
    })
    .input(
      v.object({
        userAccountId: v.optional(v.string()),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(AuditPageSchema),
  postRestApi3Issue: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue',
      tags: ['Issues'],
      summary: 'Create issue',
      description:
        "Creates an issue or, where the option to create subtasks is enabled in Jira, a subtask. A transition may be applied, to move the issue or subtask to a workflow step other than the default start step, and issue properties set.\n\nThe content of the issue or subtask is defined using `update` and `fields`. The fields that can be set in the issue or subtask are determined using the [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get). These are the same fields that appear on the issue's create screen. Note that the `description`, `environment`, and any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a string and don't handle Atlassian Document Format content.\n\nCreating a subtask differs from creating an issue as follows:\n\n *  `issueType` must be set to a subtask issue type (use [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get) to find subtask issue types).\n *  `parent` must contain the ID or key of the parent issue.\n\nIn a next-gen project any issue may be made a child providing that the parent and child are members of the same project.\n\n**[Permissions](#permissions) required:** *Browse projects* and *Create issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project in which the issue or subtask is created.",
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        updateHistory: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        preferFieldAssociatedErrors: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(CreatedIssueSchema),
  postRestApi3IssueArchive: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/archive',
      tags: ['Issues'],
      summary: 'Archive issue(s) by JQL',
      description:
        "Enables admins to archive up to 100,000 issues in a single request using JQL, returning the URL to check the status of the submitted request.\n\nYou can use the [get task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-rest-api-3-task-taskid-get) and [cancel task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-rest-api-3-task-taskid-cancel-post) APIs to manage the request.\n\n**Note that:**\n\n *  you can't archive subtasks directly, only through their parent issues\n *  you can only archive issues from software, service management, and business projects\n\n**[Permissions](#permissions) required:** Jira admin or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)\n\n**License required:** Premium or Enterprise\n\n**Signed-in users only:** This API can't be accessed anonymously.\n\n**Rate limiting:** Only a single request per jira instance can be active at any given time.\n\n  \n",
      successStatus: 202,
      successDescription: 'Returns the URL to check the status of the submitted request.',
    })
    .input(ArchiveIssueAsyncRequestSchema)
    .output(v.string()),
  putRestApi3IssueArchive: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/archive',
      tags: ['Issues'],
      summary: 'Archive issue(s) by issue ID/key',
      description:
        "Enables admins to archive up to 1000 issues in a single request using issue ID/key, returning details of the issue(s) archived in the process and the errors encountered, if any.\n\n**Note that:**\n\n *  you can't archive subtasks directly, only through their parent issues\n *  you can only archive issues from software, service management, and business projects\n\n**[Permissions](#permissions) required:** Jira admin or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)\n\n**License required:** Premium or Enterprise\n\n**Signed-in users only:** This API can't be accessed anonymously.\n\n  \n",
      successDescription:
        'Returned if there is at least one valid issue to archive in the request. The return message will include the count of archived issues and subtasks, as well as error details for issues which failed to get archived.',
    })
    .input(IssueArchivalSyncRequestSchema)
    .output(IssueArchivalSyncResponseSchema),
  postRestApi3IssueBulk: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/bulk',
      tags: ['Issues'],
      summary: 'Bulk create issue',
      description:
        "Creates upto **50** issues and, where the option to create subtasks is enabled in Jira, subtasks. Transitions may be applied, to move the issues or subtasks to a workflow step other than the default start step, and issue properties set.\n\nThe content of each issue or subtask is defined using `update` and `fields`. The fields that can be set in the issue or subtask are determined using the [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get). These are the same fields that appear on the issues' create screens. Note that the `description`, `environment`, and any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a string and don't handle Atlassian Document Format content.\n\nCreating a subtask differs from creating an issue as follows:\n\n *  `issueType` must be set to a subtask issue type (use [ Get create issue metadata](#api-rest-api-3-issue-createmeta-get) to find subtask issue types).\n *  `parent` the must contain the ID or key of the parent issue.\n\n**[Permissions](#permissions) required:** *Browse projects* and *Create issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project in which each issue or subtask is created.",
      successStatus: 201,
      successDescription:
        'Returned if any of the issue or subtask creation requests were successful. A request may be unsuccessful when it:\n\n *  is missing required fields.\n *  contains invalid field values.\n *  contains fields that cannot be set for the issue type.\n *  is by a user who does not have the necessary permission.\n *  is to create a subtype in a project different that of the parent issue.\n *  is for a subtask when the option to create subtasks is disabled.\n *  is invalid for any other reason.',
    })
    .input(IssuesUpdateBeanSchema)
    .output(CreatedIssuesSchema),
  postRestApi3IssueBulkfetch: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/bulkfetch',
      tags: ['Issues'],
      summary: 'Bulk fetch issues',
      description:
        "Returns the details for a set of requested issues.\n\nBy default you can request up to 100 issues in a single call. You can request up to 1000 issues in a single call when the request is shaped so that it can be served efficiently, that is, when *all* of the following are true:\n\n *  the `fields` parameter explicitly names at least one field to include — a request that contains only exclusions is **not** eligible, and neither are the `*all` and `*navigable` wildcards or the default navigable field set, because the number of resolved fields depends on the site's configuration;\n *  no more than 100 fields are explicitly included;\n *  none of the included fields returns multiple values (for example `comment`, `worklog`, or `attachment`); and\n *  the `expand` parameter does not include `changelog`, `editmeta`, `operations`, `renderedFields`, `transitions`, or `versionedRepresentations`.\n\nRequests that do not meet all of these conditions can include at most 100 issues; larger requests are rejected with a 400 error.\n\nEach issue is identified by its ID or key, however, if the identifier doesn't match an issue, a case-insensitive search and check for moved issues is performed. If a matching issue is found its details are returned, a 302 or other redirect is **not** returned.\n\nIssues will be returned in ascending `id` order. If there are errors, Jira will return a list of issues which couldn't be fetched along with error messages.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successDescription:
        'Returned if the request is successful. A response may contain both successful issues and issue errors.',
    })
    .input(BulkFetchIssueRequestBeanSchema)
    .output(BulkIssueResultsSchema),
  getRestApi3IssueCreatemeta: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/createmeta',
      tags: ['Issues'],
      summary: 'Get create issue metadata',
      description:
        'Returns details of projects, issue types within projects, and, when requested, the create screen fields for each issue type for the user. Use the information to populate the requests in [ Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).\n\nDeprecated, see [Create Issue Meta Endpoint Deprecation Notice](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-1304).\n\nThe request can be restricted to specific projects or issue types using the query parameters. The response will contain information for the valid projects, issue types, or project and issue type combinations requested. Note that invalid project, issue type, or project and issue type combinations do not generate errors.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Create issues* [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        projectKeys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        issuetypeIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        issuetypeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(IssueCreateMetadataSchema),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypes: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/createmeta/{projectIdOrKey}/issuetypes',
      tags: ['Issues'],
      summary: 'Get create metadata issue types for a project',
      description:
        'Returns a page of issue type metadata for a specified project. Use the information to populate the requests in [ Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Create issues* [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.maxValue(200),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageOfCreateMetaIssueTypesSchema),
  getRestApi3IssueCreatemetaProjectIdOrKeyIssuetypesIssueTypeId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/createmeta/{projectIdOrKey}/issuetypes/{issueTypeId}',
      tags: ['Issues'],
      summary: 'Get create field metadata for a project and issue type id',
      description:
        'Returns a page of field metadata for a specified project and issuetype id. Use the information to populate the requests in [ Create issue](#api-rest-api-3-issue-post) and [Create issues](#api-rest-api-3-issue-bulk-post).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Create issues* [project permission](https://confluence.atlassian.com/x/yodKLg) in the requested projects.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        issueTypeId: v.string(),
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.maxValue(200),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageOfCreateMetaIssueTypeWithFieldSchema),
  getRestApi3IssueLimitAdfReport: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/limit/adf/report',
      tags: ['Issues'],
      summary: 'Get issue adf limit report',
      description:
        'Returns all issues whose ADF (rich text) field data breaches the universal ADF size limit.\n\nUnlike the issue limit report, which reports issues breaching per-issue entity *count* limits, this endpoint reports issues whose ADF field *byte size* exceeds that limit. The reported ADF field types are `comment_adf`, `worklog_adf`, `customfield_adf`, `description_adf` and `environment_adf`. The reported value for each issue is the number of breaching entities for that field (always 1 for the single-value description and environment fields).\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) is required for the project the issues are in. Results may be incomplete otherwise\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        isReturningKeys: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fieldType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(IssueLimitReportResponseBeanSchema),
  getRestApi3IssueLimitReport: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/limit/report',
      tags: ['Issues'],
      summary: 'Get issue limit report',
      description:
        'Returns all issues breaching and approaching per-issue limits.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) is required for the project the issues are in. Results may be incomplete otherwise\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        isReturningKeys: v.optional(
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
    .output(IssueLimitReportResponseBeanSchema),
  getRestApi3IssuePicker: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/picker',
      tags: ['Issue search'],
      summary: 'Get issue picker suggestions',
      description:
        "Returns lists of issues matching a query string. Use this resource to provide auto-completion suggestions when the user is looking for an issue using a word or string.\n\nThis operation returns two lists:\n\n *  `History Search` which includes issues from the user's history of created, edited, or viewed issues that contain the string in the `query` parameter.\n *  `Current Search` which includes issues that match the JQL expression in `currentJQL` and contain the string in the `query` parameter.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        currentJQL: v.optional(v.string()),
        currentIssueKey: v.optional(v.string()),
        currentProjectId: v.optional(v.string()),
        showSubTasks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        showSubTaskParent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(IssuePickerSuggestionsSchema),
  postRestApi3IssueProperties: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/properties',
      tags: ['Issue properties'],
      summary: 'Bulk set issues properties by list',
      description:
        'Sets or updates a list of entity property values on issues. A list of up to 10 entity properties can be specified along with up to 10,000 issues on which to set or update that list of entity properties.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON. The maximum length of single issue property value is 32768 characters. This operation can be accessed anonymously.\n\nThis operation is:\n\n *  transactional, either all properties are updated in all eligible issues or, when errors occur, no properties are updated.\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 201,
    })
    .input(IssueEntityPropertiesSchema),
  postRestApi3IssuePropertiesMulti: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/properties/multi',
      tags: ['Issue properties'],
      summary: 'Bulk set issue properties by issue',
      description:
        'Sets or updates entity property values on issues. Up to 10 entity properties can be specified for each issue and up to 100 issues included in the request.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON.\n\nThis operation is:\n\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n *  non-transactional. Updating some entities may fail. Such information will available in the task result.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 201,
    })
    .input(MultiIssueEntityPropertiesSchema),
  putRestApi3IssuePropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/properties/{propertyKey}',
      tags: ['Issue properties'],
      summary: 'Bulk set issue property',
      description:
        'Sets a property value on multiple issues.\n\nThe value set can be a constant or determined by a [Jira expression](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/). Expressions must be computable with constant complexity when applied to a set of issues. Expressions must also comply with the [restrictions](https://developer.atlassian.com/cloud/jira/platform/jira-expressions/#restrictions) that apply to all Jira expressions.\n\nThe issues to be updated can be specified by a filter.\n\nThe filter identifies issues eligible for update using these criteria:\n\n *  `entityIds` Only issues from this list are eligible.\n *  `currentValue` Only issues with the property set to this value are eligible.\n *  `hasProperty`:\n    \n     *  If *true*, only issues with the property are eligible.\n     *  If *false*, only issues without the property are eligible.\n\nIf more than one criteria is specified, they are joined with the logical *AND*: only issues that satisfy all criteria are eligible.\n\nIf an invalid combination of criteria is provided, an error is returned. For example, specifying a `currentValue` and `hasProperty` as *false* would not match any issues (because without the property the property cannot have a value).\n\nThe filter is optional. Without the filter all the issues visible to the user and where the user has the EDIT\\_ISSUES permission for the issue are considered eligible.\n\nThis operation is:\n\n *  transactional, either all eligible issues are updated or, when errors occur, none are updated.\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for each project containing issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for each issue.',
    })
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
    ),
  deleteRestApi3IssuePropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/properties/{propertyKey}',
      tags: ['Issue properties'],
      summary: 'Bulk delete issue property',
      description:
        'Deletes a property value from multiple issues. The issues to be updated can be specified by filter criteria.\n\nThe criteria the filter used to identify eligible issues are:\n\n *  `entityIds` Only issues from this list are eligible.\n *  `currentValue` Only issues with the property set to this value are eligible.\n\nIf both criteria is specified, they are joined with the logical *AND*: only issues that satisfy both criteria are considered eligible.\n\nIf no filter criteria are specified, all the issues visible to the user and where the user has the EDIT\\_ISSUES permission for the issue are considered eligible.\n\nThis operation is:\n\n *  transactional, either the property is deleted from all eligible issues or, when errors occur, no properties are deleted.\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [ project permission](https://confluence.atlassian.com/x/yodKLg) for each project containing issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for each issue.',
      successStatus: 204,
    })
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
    ),
  putRestApi3IssueUnarchive: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/unarchive',
      tags: ['Issues'],
      summary: 'Unarchive issue(s) by issue keys/ID',
      description:
        "Enables admins to unarchive up to 1000 issues in a single request using issue ID/key, returning details of the issue(s) unarchived in the process and the errors encountered, if any.\n\n**Note that:**\n\n *  you can't unarchive subtasks directly, only through their parent issues\n *  you can only unarchive issues from software, service management, and business projects\n\n**[Permissions](#permissions) required:** Jira admin or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)\n\n**License required:** Premium or Enterprise\n\n**Signed-in users only:** This API can't be accessed anonymously.\n\n  \n",
      successDescription:
        'Returned if there is at least one valid issue to unarchive in the request. It will return the count of unarchived issues, which also includes the count of the subtasks unarchived, and it will show the detailed errors for those issues which are not unarchived.',
    })
    .input(IssueArchivalSyncRequestSchema)
    .output(IssueArchivalSyncResponseSchema),
  postRestApi3IssueWatching: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/watching',
      tags: ['Issue watchers'],
      summary: 'Get is watching issue bulk',
      description:
        'Returns, for the user, details of the watched status of issues from a list. If an issue ID is invalid, the returned watched status is `false`.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the request is successful',
    })
    .input(IssueListSchema)
    .output(BulkIssueIsWatchingSchema),
  getRestApi3IssueIssueIdOrKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}',
      tags: ['Issues'],
      summary: 'Get issue',
      description:
        "Returns the details for an issue.\n\nThe issue is identified by its ID or key, however, if the identifier doesn't match an issue, a case-insensitive search and check for moved issues is performed. If a matching issue is found its details are returned, a 302 or other redirect is **not** returned. The issue key returned in the response is the key of the issue found.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '*all')),
          ),
        ),
        fieldsByKeys: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        expand: v.optional(v.string()),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), 'null')),
          ),
        ),
        updateHistory: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        failFast: v.optional(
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
    .output(IssueBeanSchema),
  putRestApi3IssueIssueIdOrKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/{issueIdOrKey}',
      tags: ['Issues'],
      summary: 'Edit issue',
      description:
        "Edits an issue. Issue properties may be updated as part of the edit. Please note that issue transition is not supported and is ignored here. To transition an issue, please use [Transition issue](#api-rest-api-3-issue-issueIdOrKey-transitions-post).\n\nThe edits to the issue's fields are defined using `update` and `fields`. The fields that can be edited are determined using [ Get edit issue metadata](#api-rest-api-3-issue-issueIdOrKey-editmeta-get).\n\n**Note:** This endpoint doesn't check screen configurations to determine if a field is editable. For more context, see the [Deprecation of override screen security](https://community.developer.atlassian.com/t/deprecation-of-override-screen-security/97153) announcement.\n\nThe parent field may be set by key or ID. For standard issue types, the parent may be removed by setting `update.parent.set.none` to *true*. Note that the `description`, `environment`, and any `textarea` type custom fields (multi-line text fields) take Atlassian Document Format content. Single line custom fields (`textfield`) accept a string and don't handle Atlassian Document Format content.\n\nConnect apps having an app user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), can override the screen security configuration using `overrideScreenSecurity` and `overrideEditableFlag`.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successDescription:
        'Returned if the request is successful and the `returnIssue` parameter is `true`',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        notifyUsers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        overrideScreenSecurity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        overrideEditableFlag: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        returnIssue: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        expand: v.optional(v.optional(v.string(), '')),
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
    .output(v.any()),
  deleteRestApi3IssueIssueIdOrKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}',
      tags: ['Issues'],
      summary: 'Delete issue',
      description:
        "Deletes an issue.\n\nAn issue cannot be deleted if it has one or more subtasks. To delete an issue with subtasks, set `deleteSubtasks`. This causes the issue's subtasks to be deleted with the issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Delete issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        deleteSubtasks: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
      }),
    ),
  putRestApi3IssueIssueIdOrKeyAssignee: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/{issueIdOrKey}/assignee',
      tags: ['Issues'],
      summary: 'Assign issue',
      description:
        'Assigns an issue to a user. Use this operation when the calling user does not have the *Edit Issues* permission but has the *Assign issue* permission for the project that the issue is in.\n\nIf `name` or `accountId` is set to:\n\n *  `"-1"`, the issue is assigned to the default assignee for the project.\n *  `null`, the issue is set to unassigned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse Projects* and *Assign Issues* [ project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  postRestApi3IssueIssueIdOrKeyAttachments: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/attachments',
      tags: ['Issue attachments'],
      summary: 'Add attachment',
      description:
        "Adds one or more attachments to an issue. Attachments are posted as multipart/form-data ([RFC 1867](https://www.ietf.org/rfc/rfc1867.txt)).\n\nNote that:\n\n *  The request must have a `X-Atlassian-Token: no-check` header, if not it is blocked. See [Special headers](#special-request-headers) for more information.\n *  The name of the multipart/form-data parameter that contains the attachments must be `file`.\n\nThe following examples upload a file called *myfile.txt* to the issue *TEST-123*:\n\n#### curl ####\n\n    curl --location --request POST 'https://your-domain.atlassian.net/rest/api/3/issue/TEST-123/attachments'\n     -u 'email@example.com:<api_token>'\n     -H 'X-Atlassian-Token: no-check'\n     --form 'file=@\"myfile.txt\"'\n\n#### Node.js ####\n\n    // This code sample uses the 'node-fetch' and 'form-data' libraries:\n     // https://www.npmjs.com/package/node-fetch\n     // https://www.npmjs.com/package/form-data\n     const fetch = require('node-fetch');\n     const FormData = require('form-data');\n     const fs = require('fs');\n    \n     const filePath = 'myfile.txt';\n     const form = new FormData();\n     const stats = fs.statSync(filePath);\n     const fileSizeInBytes = stats.size;\n     const fileStream = fs.createReadStream(filePath);\n    \n     form.append('file', fileStream, {knownLength: fileSizeInBytes});\n    \n     fetch('https://your-domain.atlassian.net/rest/api/3/issue/TEST-123/attachments', {\n         method: 'POST',\n         body: form,\n         headers: {\n             'Authorization': `Basic ${Buffer.from(\n                 'email@example.com:'\n             ).toString('base64')}`,\n             'Accept': 'application/json',\n             'X-Atlassian-Token': 'no-check'\n         }\n     })\n         .then(response => {\n             console.log(\n                 `Response: ${response.status} ${response.statusText}`\n             );\n             return response.text();\n         })\n         .then(text => console.log(text))\n         .catch(err => console.error(err));\n\n#### Java ####\n\n    // This code sample uses the  'Unirest' library:\n     // http://unirest.io/java.html\n     HttpResponse response = Unirest.post(\"https://your-domain.atlassian.net/rest/api/2/issue/{issueIdOrKey}/attachments\")\n             .basicAuth(\"email@example.com\", \"\")\n             .header(\"Accept\", \"application/json\")\n             .header(\"X-Atlassian-Token\", \"no-check\")\n             .field(\"file\", new File(\"myfile.txt\"))\n             .asJson();\n    \n             System.out.println(response.getBody());\n\n#### Python ####\n\n    # This code sample uses the 'requests' library:\n     # http://docs.python-requests.org\n     import requests\n     from requests.auth import HTTPBasicAuth\n     import json\n    \n     url = \"https://your-domain.atlassian.net/rest/api/2/issue/{issueIdOrKey}/attachments\"\n    \n     auth = HTTPBasicAuth(\"email@example.com\", \"\")\n    \n     headers = {\n        \"Accept\": \"application/json\",\n        \"X-Atlassian-Token\": \"no-check\"\n     }\n    \n     response = requests.request(\n        \"POST\",\n        url,\n        headers = headers,\n        auth = auth,\n        files = {\n             \"file\": (\"myfile.txt\", open(\"myfile.txt\",\"rb\"), \"application-type\")\n        }\n     )\n    \n     print(json.dumps(json.loads(response.text), sort_keys=True, indent=4, separators=(\",\", \": \")))\n\n#### PHP ####\n\n    // This code sample uses the 'Unirest' library:\n     // http://unirest.io/php.html\n     Unirest\\Request::auth('email@example.com', '');\n    \n     $headers = array(\n       'Accept' => 'application/json',\n       'X-Atlassian-Token' => 'no-check'\n     );\n    \n     $parameters = array(\n       'file' => File::add('myfile.txt')\n     );\n    \n     $response = Unirest\\Request::post(\n       'https://your-domain.atlassian.net/rest/api/2/issue/{issueIdOrKey}/attachments',\n       $headers,\n       $parameters\n     );\n    \n     var_dump($response)\n\n#### Forge ####\n\n    // This sample uses Atlassian Forge and the `form-data` library.\n     // https://developer.atlassian.com/platform/forge/\n     // https://www.npmjs.com/package/form-data\n     import api from \"@forge/api\";\n     import FormData from \"form-data\";\n    \n     const form = new FormData();\n     form.append('file', fileStream, {knownLength: fileSizeInBytes});\n    \n     const response = await api.asApp().requestJira('/rest/api/2/issue/{issueIdOrKey}/attachments', {\n         method: 'POST',\n         body: form,\n         headers: {\n             'Accept': 'application/json',\n             'X-Atlassian-Token': 'no-check'\n         }\n     });\n    \n     console.log(`Response: ${response.status} ${response.statusText}`);\n     console.log(await response.json());\n\nTip: Use a client library. Many client libraries have classes for handling multipart POST operations. For example, in Java, the Apache HTTP Components library provides a [MultiPartEntity](http://hc.apache.org/httpcomponents-client-ga/httpmime/apidocs/org/apache/http/entity/mime/MultipartEntity.html) class for multipart POST operations.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** \n\n *  *Browse Projects* and *Create attachments* [ project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(v.array(AttachmentSchema)),
  getRestApi3IssueIssueIdOrKeyChangelog: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/changelog',
      tags: ['Issues'],
      summary: 'Get changelogs',
      description:
        'Returns a [paginated](#pagination) list of all changelogs for an issue sorted by date, starting from the oldest.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(PageBeanChangelogSchema),
  postRestApi3IssueIssueIdOrKeyChangelogList: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/changelog/list',
      tags: ['Issues'],
      summary: 'Get changelogs by IDs',
      description:
        'Returns changelogs for an issue specified by a list of changelog IDs.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(PageOfChangelogsSchema),
  getRestApi3IssueIssueIdOrKeyComment: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/comment',
      tags: ['Issue comments'],
      summary: 'Get comments',
      description:
        'Returns all comments for an issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Comments are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the comment.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is role visibility is restricted to.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        orderBy: v.optional(v.picklist(['created', '-created', '+created'])),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageOfCommentsSchema),
  postRestApi3IssueIssueIdOrKeyComment: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/comment',
      tags: ['Issue comments'],
      summary: 'Add comment',
      description:
        'Adds a comment to an issue.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Add comments* [ project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue containing the comment is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(CommentSchema),
  getRestApi3IssueIssueIdOrKeyCommentId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/comment/{id}',
      tags: ['Issue comments'],
      summary: 'Get comment',
      description:
        'Returns a comment.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the comment.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string(), id: v.string(), expand: v.optional(v.string()) }))
    .output(CommentSchema),
  putRestApi3IssueIssueIdOrKeyCommentId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/{issueIdOrKey}/comment/{id}',
      tags: ['Issue comments'],
      summary: 'Update comment',
      description:
        "Updates a comment.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue containing the comment is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit all comments*[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any comment or *Edit own comments* to update comment created by the user.\n *  If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted to.\n\n**WARNING:** Child comments inherit visibility from their parent comment. Attempting to update a child comment's visibility will result in a 400 (Bad Request) error.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        id: v.string(),
        notifyUsers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        overrideEditableFlag: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(CommentSchema),
  deleteRestApi3IssueIssueIdOrKeyCommentId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}/comment/{id}',
      tags: ['Issue comments'],
      summary: 'Delete comment',
      description:
        'Deletes a comment.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue containing the comment is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Delete all comments*[ project permission](https://confluence.atlassian.com/x/yodKLg) to delete any comment or *Delete own comments* to delete comment created by the user,\n *  If the comment has visibility restrictions, the user belongs to the group or has the role visibility is restricted to.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string(), id: v.string() })),
  getRestApi3IssueIssueIdOrKeyEditmeta: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/editmeta',
      tags: ['Issues'],
      summary: 'Get edit issue metadata',
      description:
        'Returns the edit screen fields for an issue that are visible to and editable by the user. Use the information to populate the requests in [Edit issue](#api-rest-api-3-issue-issueIdOrKey-put).\n\nThis endpoint will check for these conditions:\n\n1.  Field is available on a field screen - through screen, screen scheme, issue type screen scheme, and issue type scheme configuration. `overrideScreenSecurity=true` skips this condition.\n2.  Field is visible in the [field configuration](https://support.atlassian.com/jira-cloud-administration/docs/change-a-field-configuration/). `overrideScreenSecurity=true` skips this condition.\n3.  Field is shown on the issue: each field has different conditions here. For example: Attachment field only shows if attachments are enabled. Assignee only shows if user has permissions to assign the issue.\n4.  If a field is custom then it must have valid custom field context, applicable for its project and issue type. All system fields are assumed to have context in all projects and all issue types.\n5.  Issue has a project, issue type, and status defined.\n6.  Issue is assigned to a valid workflow, and the current status has assigned a workflow step. `overrideEditableFlag=true` skips this condition.\n7.  The current workflow step is editable. This is true by default, but [can be disabled by setting](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) the `jira.issue.editable` property to `false`. `overrideEditableFlag=true` skips this condition.\n8.  User has [Edit issues permission](https://support.atlassian.com/jira-cloud-administration/docs/permissions-for-company-managed-projects/).\n9.  Workflow permissions allow editing a field. This is true by default but [can be modified](https://support.atlassian.com/jira-cloud-administration/docs/use-workflow-properties/) using `jira.permission.*` workflow properties.\n\nFields hidden using [Issue layout settings page](https://support.atlassian.com/jira-software-cloud/docs/configure-field-layout-in-the-issue-view/) remain editable.\n\nConnect apps having an app user with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), and Forge apps acting on behalf of users with *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), can return additional details using:\n\n *  `overrideScreenSecurity` When this flag is `true`, then this endpoint skips checking if fields are available through screens, and field configuration (conditions 1. and 2. from the list above).\n *  `overrideEditableFlag` When this flag is `true`, then this endpoint skips checking if workflow is present and if the current step is editable (conditions 6. and 7. from the list above).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nNote: For any fields to be editable the user must have the *Edit issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the issue.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        overrideScreenSecurity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        overrideEditableFlag: v.optional(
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
    .output(IssueUpdateMetadataSchema),
  postRestApi3IssueIssueIdOrKeyNotify: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/notify',
      tags: ['Issues'],
      summary: 'Send notification for issue',
      description:
        'Creates an email notification for an issue and adds it to the mail queue.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 204,
      successDescription: 'Returned if the email is queued for sending.',
    })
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
    .output(v.any()),
  getRestApi3IssueIssueIdOrKeyProperties: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/properties',
      tags: ['Issue properties'],
      summary: 'Get issue property keys',
      description:
        "Returns the URLs and keys of an issue's properties.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Property details are only returned where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(PropertyKeysSchema),
  getRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/properties/{propertyKey}',
      tags: ['Issue properties'],
      summary: 'Get issue property',
      description:
        "Returns the key and value of an issue's property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema),
  putRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/{issueIdOrKey}/properties/{propertyKey}',
      tags: ['Issue properties'],
      summary: 'Set issue property',
      description:
        "Sets the value of an issue's property. Use this resource to store custom data against an issue.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successDescription: 'Returned if the issue property is updated.',
    })
    .input(v.object({ issueIdOrKey: v.string(), propertyKey: v.string() }))
    .output(v.any()),
  deleteRestApi3IssueIssueIdOrKeyPropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}/properties/{propertyKey}',
      tags: ['Issue properties'],
      summary: 'Delete issue property',
      description:
        "Deletes an issue's property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Edit issues* [project permissions](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string(), propertyKey: v.string() })),
  getRestApi3IssueIssueIdOrKeyRemotelink: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/remotelink',
      tags: ['Issue remote links'],
      summary: 'Get remote issue links',
      description:
        'Returns the remote issue links for an issue. When a remote issue link global ID is provided the record with that global ID is returned, otherwise all remote issue links are returned. Where a global ID includes reserved URL characters these must be escaped in the request. For example, pass `system=http://www.mycompany.com/support&id=1` as `system%3Dhttp%3A%2F%2Fwww.mycompany.com%2Fsupport%26id%3D1`.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription:
        'Returned if the request is successful. A single RemoteIssueLink will be returned when specifying `globalId`, otherwise an array of RemoteIssueLink is returned.',
    })
    .input(
      v.object({
        issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        globalId: v.optional(v.string()),
      }),
    )
    .output(v.union([v.array(RemoteIssueLinkSchema), RemoteIssueLinkSchema])),
  postRestApi3IssueIssueIdOrKeyRemotelink: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/remotelink',
      tags: ['Issue remote links'],
      summary: 'Create or update remote issue link',
      description:
        'Creates or updates a remote issue link for an issue.\n\nIf a `globalId` is provided and a remote issue link with that global ID is found it is updated. Any fields without values in the request are set to null. Otherwise, the remote issue link is created.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the remote issue link is updated.',
    })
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
    .output(RemoteIssueLinkIdentifiesSchema),
  deleteRestApi3IssueIssueIdOrKeyRemotelink: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}/remotelink',
      tags: ['Issue remote links'],
      summary: 'Delete remote issue link by global ID',
      description:
        "Deletes the remote issue link from the issue using the link's global ID. Where the global ID includes reserved URL characters these must be escaped in the request. For example, pass `system=http://www.mycompany.com/support&id=1` as `system%3Dhttp%3A%2F%2Fwww.mycompany.com%2Fsupport%26id%3D1`.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is implemented, issue-level security permission to view the issue.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        globalId: v.pipe(
          v.string(),
          v.metadata({ examples: ['system=http://www.mycompany.com/support&id=1'] }),
        ),
      }),
    ),
  getRestApi3IssueIssueIdOrKeyRemotelinkLinkId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/remotelink/{linkId}',
      tags: ['Issue remote links'],
      summary: 'Get remote issue link by ID',
      description:
        'Returns a remote issue link for an issue.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string(), linkId: v.string() }))
    .output(RemoteIssueLinkSchema),
  putRestApi3IssueIssueIdOrKeyRemotelinkLinkId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/{issueIdOrKey}/remotelink/{linkId}',
      tags: ['Issue remote links'],
      summary: 'Update remote issue link by ID',
      description:
        'Updates a remote issue link for an issue.\n\nNote: Fields without values in the request are set to null.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  deleteRestApi3IssueIssueIdOrKeyRemotelinkLinkId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}/remotelink/{linkId}',
      tags: ['Issue remote links'],
      summary: 'Delete remote issue link by ID',
      description:
        'Deletes a remote issue link from an issue.\n\nThis operation requires [issue linking to be active](https://confluence.atlassian.com/x/yoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects*, *Edit issues*, and *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        linkId: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
      }),
    ),
  getRestApi3IssueIssueIdOrKeyTransitions: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/transitions',
      tags: ['Issues'],
      summary: 'Get transitions',
      description:
        "Returns either all transitions or a transition that can be performed by the user on an issue, based on the issue's status.\n\nNote, if a request is made for a transition that does not exist or cannot be performed on the issue, given its status, the response will return any empty transitions list.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required: A list or transition is returned only when the user has:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nHowever, if the user does not have the *Transition issues* [ project permission](https://confluence.atlassian.com/x/yodKLg) the response will not list any transitions.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        expand: v.optional(v.string()),
        transitionId: v.optional(v.string()),
        skipRemoteOnlyCondition: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        includeUnavailableTransitions: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sortByOpsBarAndStatus: v.optional(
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
    .output(TransitionsSchema),
  postRestApi3IssueIssueIdOrKeyTransitions: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/transitions',
      tags: ['Issues'],
      summary: 'Transition issue',
      description:
        'Performs an issue transition and, if the transition has a screen, updates the fields from the transition screen.\n\nsortByCategory To update the fields on the transition screen, specify the fields in the `fields` or `update` parameters in the request body. Get details about the fields using [ Get transitions](#api-rest-api-3-issue-issueIdOrKey-transitions-get) with the `transitions.fields` expand.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Transition issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        preferFieldAssociatedErrors: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(v.any()),
  getRestApi3IssueIssueIdOrKeyVotes: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/votes',
      tags: ['Issue votes'],
      summary: 'Get votes',
      description:
        'Returns details about the votes on an issue.\n\nThis operation requires the **Allow users to vote on issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is ini\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n\nNote that users with the necessary permissions for this operation but without the *View voters and watchers* project permissions are not returned details in the `voters` field.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(VotesSchema),
  postRestApi3IssueIssueIdOrKeyVotes: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/votes',
      tags: ['Issue votes'],
      summary: 'Add vote',
      description:
        "Adds the user's vote to an issue. This is the equivalent of the user clicking *Vote* on an issue in Jira.\n\nThis operation requires the **Allow users to vote on issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(v.any()),
  deleteRestApi3IssueIssueIdOrKeyVotes: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}/votes',
      tags: ['Issue votes'],
      summary: 'Delete vote',
      description:
        "Deletes a user's vote from an issue. This is the equivalent of the user clicking *Unvote* on an issue in Jira.\n\nThis operation requires the **Allow users to vote on issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string() })),
  getRestApi3IssueIssueIdOrKeyWatchers: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/watchers',
      tags: ['Issue watchers'],
      summary: 'Get issue watchers',
      description:
        'Returns the watchers for an issue.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is ini\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To see details of users on the watchlist other than themselves, *View voters and watchers* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.',
      successDescription: 'Returned if the request is successful',
    })
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(WatchersSchema),
  postRestApi3IssueIssueIdOrKeyWatchers: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/watchers',
      tags: ['Issue watchers'],
      summary: 'Add watcher',
      description:
        'Adds a user as a watcher of an issue by passing the account ID of the user. For example, `"5b10ac8d82e05b22cc7d4ef5"`. If no user is specified the calling user is added.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To add users other than themselves to the watchlist, *Manage watcher list* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string() }))
    .output(v.any()),
  deleteRestApi3IssueIssueIdOrKeyWatchers: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}/watchers',
      tags: ['Issue watchers'],
      summary: 'Delete watcher',
      description:
        'Deletes a user as a watcher of an issue.\n\nThis operation requires the **Allow users to watch issues** option to be *ON*. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  To remove users other than themselves from the watchlist, *Manage watcher list* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    ),
  getRestApi3IssueIssueIdOrKeyWorklog: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog',
      tags: ['Issue worklogs'],
      summary: 'Get issue worklogs',
      description:
        'Returns worklogs for an issue (ordered by created time), starting from the oldest worklog or from the worklog started on or after a date and time.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Workloads are only returned where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the request is successful',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '5000',
            ),
            v.metadata({ default: 5000 }),
          ),
        ),
        startedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        startedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        expand: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(PageOfWorklogsSchema),
  postRestApi3IssueIssueIdOrKeyWorklog: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog',
      tags: ['Issue worklogs'],
      summary: 'Add worklog',
      description:
        'Adds a worklog to an issue.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* and *Work on issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        notifyUsers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        adjustEstimate: v.optional(
          v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
        ),
        newEstimate: v.optional(v.string()),
        reduceBy: v.optional(v.string()),
        expand: v.optional(v.optional(v.string(), '')),
        overrideEditableFlag: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(WorklogSchema),
  deleteRestApi3IssueIssueIdOrKeyWorklog: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog',
      tags: ['Issue worklogs'],
      summary: 'Bulk delete worklogs',
      description:
        "Deletes a list of worklogs from an issue. This is an experimental API with limitations:\n\n *  You can't delete more than 5000 worklogs at once.\n *  No notifications will be sent for deleted worklogs.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Delete all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to delete any worklog.\n *  If any worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
      successDescription:
        'Returned if the bulk deletion request was partially successful, with a message indicating partial success.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        adjustEstimate: v.optional(v.optional(v.picklist(['leave', 'auto']), 'auto')),
        overrideEditableFlag: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    ),
  postRestApi3IssueIssueIdOrKeyWorklogMove: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog/move',
      tags: ['Issue worklogs'],
      summary: 'Bulk move worklogs',
      description:
        "Moves a list of worklogs from one issue to another. This is an experimental API with several limitations:\n\n *  You can't move more than 5000 worklogs at once.\n *  You can't move worklogs containing an attachment.\n *  You can't move worklogs restricted by project roles.\n *  No notifications will be sent for moved worklogs.\n *  No webhooks or events will be sent for moved worklogs.\n *  No issue history will be recorded for moved worklogs.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the projects containing the source and destination issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Delete all worklogs* [project permission](https://confluence.atlassian.com/x/yodKLg)\n *  *Work on issues* [project permission](https://confluence.atlassian.com/x/yodKLg) to log work on an issue, that is to create a worklog entry, if time tracking is enabled. This permission is required as a prerequisite for applying the other time-tracking permissions\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.",
      successDescription: 'Returned if the request is partially successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        adjustEstimate: v.optional(v.optional(v.picklist(['leave', 'auto']), 'auto')),
        overrideEditableFlag: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    ),
  getRestApi3IssueIssueIdOrKeyWorklogId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog/{id}',
      tags: ['Issue worklogs'],
      summary: 'Get worklog',
      description:
        'Returns a worklog.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        id: v.string(),
        expand: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(WorklogSchema),
  putRestApi3IssueIssueIdOrKeyWorklogId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog/{id}',
      tags: ['Issue worklogs'],
      summary: 'Update worklog',
      description:
        'Updates a worklog.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any worklog or *Edit own worklogs* to update worklogs created by the user.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the request is successful',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        id: v.string(),
        notifyUsers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        adjustEstimate: v.optional(
          v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
        ),
        newEstimate: v.optional(v.string()),
        expand: v.optional(v.optional(v.string(), '')),
        overrideEditableFlag: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(WorklogSchema),
  deleteRestApi3IssueIssueIdOrKeyWorklogId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog/{id}',
      tags: ['Issue worklogs'],
      summary: 'Delete worklog',
      description:
        'Deletes a worklog from an issue.\n\nTime tracking must be enabled in Jira, otherwise this operation returns an error. For more information, see [Configuring time tracking](https://confluence.atlassian.com/x/qoXKM).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Delete all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to delete any worklog or *Delete own worklogs* to delete worklogs created by the user,\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueIdOrKey: v.string(),
        id: v.string(),
        notifyUsers: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        adjustEstimate: v.optional(
          v.optional(v.picklist(['new', 'leave', 'manual', 'auto']), 'auto'),
        ),
        newEstimate: v.optional(v.string()),
        increaseBy: v.optional(v.string()),
        overrideEditableFlag: v.optional(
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
    ),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdProperties: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog/{worklogId}/properties',
      tags: ['Issue worklog properties'],
      summary: 'Get worklog property keys',
      description:
        'Returns the keys of all properties for a worklog.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string(), worklogId: v.string() }))
    .output(PropertyKeysSchema),
  getRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog/{worklogId}/properties/{propertyKey}',
      tags: ['Issue worklog properties'],
      summary: 'Get worklog property',
      description:
        'Returns the value of a worklog property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema),
  putRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog/{worklogId}/properties/{propertyKey}',
      tags: ['Issue worklog properties'],
      summary: 'Set worklog property',
      description:
        'Sets the value of a worklog property. Use this operation to store custom data against the worklog.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  *Edit all worklogs*[ project permission](https://confluence.atlassian.com/x/yodKLg) to update any worklog or *Edit own worklogs* to update worklogs created by the user.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successDescription: 'Returned if the worklog property is updated.',
    })
    .input(v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() }))
    .output(v.any()),
  deleteRestApi3IssueIssueIdOrKeyWorklogWorklogIdPropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issue/{issueIdOrKey}/worklog/{worklogId}/properties/{propertyKey}',
      tags: ['Issue worklog properties'],
      summary: 'Delete worklog property',
      description:
        'Deletes a worklog property.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the worklog has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successStatus: 204,
      successDescription: 'Returned if the worklog property is removed.',
    })
    .input(v.object({ issueIdOrKey: v.string(), worklogId: v.string(), propertyKey: v.string() })),
  postRestApi3IssueLink: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issueLink',
      tags: ['Issue links'],
      summary: 'Create issue link',
      description:
        'Creates a link between two issues. Use this operation to indicate a relationship between two issues and optionally add a comment to the from (outward) issue. To use this resource the site must have [Issue Linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis resource returns nothing on the creation of an issue link. To obtain the ID of the issue link, use `https://your-domain.atlassian.net/rest/api/3/issue/[linked issue key]?fields=issuelinks`.\n\nIf the link request duplicates a link, the response indicates that the issue link was created. If the request included a comment, the comment is added.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse project* [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the issues to be linked,\n *  *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) on the project containing the from (outward) issue,\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.\n *  If the comment has visibility restrictions, belongs to the group or has the role visibility is restricted to.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(LinkIssueRequestJsonBeanSchema)
    .output(v.any()),
  getRestApi3IssueLinkLinkId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issueLink/{linkId}',
      tags: ['Issue links'],
      summary: 'Get issue link',
      description:
        'Returns an issue link.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Browse project* [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the linked issues.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, permission to view both of the issues.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ linkId: v.string() }))
    .output(IssueLinkSchema),
  deleteRestApi3IssueLinkLinkId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issueLink/{linkId}',
      tags: ['Issue links'],
      summary: 'Delete issue link',
      description:
        'Deletes an issue link.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  Browse project [project permission](https://confluence.atlassian.com/x/yodKLg) for all the projects containing the issues in the link.\n *  *Link issues* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one of the projects containing issues in the link.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, permission to view both of the issues.',
      successDescription: '200 response',
    })
    .input(v.object({ linkId: v.string() })),
  getRestApi3IssueLinkType: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issueLinkType',
      tags: ['Issue link types'],
      summary: 'Get issue link types',
      description:
        'Returns a list of all issue link types.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project in the site.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(IssueLinkTypesSchema),
  postRestApi3IssueLinkType: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issueLinkType',
      tags: ['Issue link types'],
      summary: 'Create issue link type',
      description:
        "Creates an issue link type. Use this operation to create descriptions of the reasons why issues are linked. The issue link type consists of a name and descriptions for a link's inward and outward relationships.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueLinkTypeSchema)
    .output(IssueLinkTypeSchema),
  getRestApi3IssueLinkTypeIssueLinkTypeId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issueLinkType/{issueLinkTypeId}',
      tags: ['Issue link types'],
      summary: 'Get issue link type',
      description:
        'Returns an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project in the site.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueLinkTypeId: v.string() }))
    .output(IssueLinkTypeSchema),
  putRestApi3IssueLinkTypeIssueLinkTypeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issueLinkType/{issueLinkTypeId}',
      tags: ['Issue link types'],
      summary: 'Update issue link type',
      description:
        'Updates an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(IssueLinkTypeSchema),
  deleteRestApi3IssueLinkTypeIssueLinkTypeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issueLinkType/{issueLinkTypeId}',
      tags: ['Issue link types'],
      summary: 'Delete issue link type',
      description:
        'Deletes an issue link type.\n\nTo use this operation, the site must have [issue linking](https://confluence.atlassian.com/x/yoXKM) enabled.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueLinkTypeId: v.string() })),
  putRestApi3IssuesArchiveExport: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issues/archive/export',
      tags: ['Issues'],
      summary: 'Export archived issue(s)',
      description:
        "Enables admins to retrieve details of all archived issues. Upon a successful request, the admin who submitted it will receive an email with a link to download a CSV file with the issue details.\n\nNote that this API only exports the values of system fields and archival-specific fields (`ArchivedBy` and `ArchivedDate`). Custom fields aren't supported.\n\n**[Permissions](#permissions) required:** Jira admin or site admin: [global permission](https://confluence.atlassian.com/x/x4dKLg)\n\n**License required:** Premium or Enterprise\n\n**Signed-in users only:** This API can't be accessed anonymously.\n\n**Rate limiting:** Only a single request can be active at any given time.\n\n  \n",
      successStatus: 202,
      successDescription:
        'Returns the details of your export task. You can use the [get task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-rest-api-3-task-taskid-get) API to view the progress of your request.',
    })
    .input(ArchivedIssuesFilterRequestSchema)
    .output(ExportArchivedIssuesTaskProgressResponseSchema),
  getRestApi3Issuesecurityschemes: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuesecurityschemes',
      tags: ['Issue security schemes'],
      summary: 'Get issue security schemes',
      description:
        'Returns all [issue security schemes](https://confluence.atlassian.com/x/J4lKLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .output(SecuritySchemesSchema),
  postRestApi3Issuesecurityschemes: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issuesecurityschemes',
      tags: ['Issue security schemes'],
      summary: 'Create issue security scheme',
      description:
        "Creates a security scheme with security scheme levels and levels' members. You can create up to 100 security scheme levels and security scheme levels' members per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(CreateIssueSecuritySchemeDetailsSchema)
    .output(SecuritySchemeIdSchema),
  getRestApi3IssuesecurityschemesLevel: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuesecurityschemes/level',
      tags: ['Issue security schemes'],
      summary: 'Get issue security levels',
      description:
        'Returns a [paginated](#pagination) list of issue security levels.\n\nOnly issue security levels in the context of classic projects are returned.\n\nFiltering using IDs is inclusive: if you specify both security scheme IDs and level IDs, the result will include both specified issue security levels and all issue security levels from the specified schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        onlyDefault: v.optional(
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
    .output(PageBeanSecurityLevelSchema),
  putRestApi3IssuesecurityschemesLevelDefault: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuesecurityschemes/level/default',
      tags: ['Issue security schemes'],
      summary: 'Set default issue security levels',
      description:
        'Sets default issue security levels for schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(SetDefaultLevelsRequestSchema)
    .output(v.any()),
  getRestApi3IssuesecurityschemesLevelMember: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuesecurityschemes/level/member',
      tags: ['Issue security schemes'],
      summary: 'Get issue security level members',
      description:
        'Returns a [paginated](#pagination) list of issue security level members.\n\nOnly issue security level members in the context of classic projects are returned.\n\nFiltering using parameters is inclusive: if you specify both security scheme IDs and level IDs, the result will include all issue security level members from the specified schemes and levels.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        levelId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanSecurityLevelMemberSchema),
  getRestApi3IssuesecurityschemesProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuesecurityschemes/project',
      tags: ['Issue security schemes'],
      summary: 'Get projects using issue security schemes',
      description:
        "Returns a [paginated](#pagination) mapping of projects that are using security schemes. You can provide either one or multiple security scheme IDs or project IDs to filter by. If you don't provide any, this will return a list of all mappings. Only issue security schemes in the context of classic projects are supported. **[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        issueSecuritySchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanIssueSecuritySchemeToProjectMappingSchema),
  putRestApi3IssuesecurityschemesProject: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuesecurityschemes/project',
      tags: ['Issue security schemes'],
      summary: 'Associate security scheme to project',
      description:
        'Associates an issue security scheme with a project and remaps security levels of issues to the new levels, if provided.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    })
    .input(AssociateSecuritySchemeWithProjectDetailsSchema),
  getRestApi3IssuesecurityschemesSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuesecurityschemes/search',
      tags: ['Issue security schemes'],
      summary: 'Search issue security schemes',
      description:
        'Returns a [paginated](#pagination) list of issue security schemes.  \nIf you specify the project ID parameter, the result will contain issue security schemes and related project IDs you filter by. Use \\{@link IssueSecuritySchemeResource\\#searchProjectsUsingSecuritySchemes(String, String, Set, Set)\\} to obtain all projects related to scheme.\n\nOnly issue security schemes in the context of classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanSecuritySchemeWithProjectsSchema),
  getRestApi3IssuesecurityschemesId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuesecurityschemes/{id}',
      tags: ['Issue security schemes'],
      summary: 'Get issue security scheme',
      description:
        'Returns an issue security scheme along with its security levels.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project that uses the requested issue security scheme.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SecuritySchemeSchema),
  putRestApi3IssuesecurityschemesId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuesecurityschemes/{id}',
      tags: ['Issue security schemes'],
      summary: 'Update issue security scheme',
      description:
        'Updates the issue security scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  getRestApi3IssuesecurityschemesIssueSecuritySchemeIdMembers: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuesecurityschemes/{issueSecuritySchemeId}/members',
      tags: ['Issue security level'],
      summary: 'Get issue security level members by issue security scheme',
      description:
        'Returns issue security level members.\n\nOnly issue security level members in context of classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueSecuritySchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        issueSecurityLevelId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanIssueSecurityLevelMemberSchema),
  deleteRestApi3IssuesecurityschemesSchemeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issuesecurityschemes/{schemeId}',
      tags: ['Issue security schemes'],
      summary: 'Delete issue security scheme',
      description:
        'Deletes an issue security scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ schemeId: v.string() }))
    .output(v.any()),
  putRestApi3IssuesecurityschemesSchemeIdLevel: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuesecurityschemes/{schemeId}/level',
      tags: ['Issue security schemes'],
      summary: 'Add issue security levels',
      description:
        "Adds levels and levels' members to the issue security scheme. You can add up to 100 levels per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuesecurityschemes/{schemeId}/level/{levelId}',
      tags: ['Issue security schemes'],
      summary: 'Update issue security level',
      description:
        'Updates the issue security level.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issuesecurityschemes/{schemeId}/level/{levelId}',
      tags: ['Issue security schemes'],
      summary: 'Remove issue security level',
      description:
        'Deletes an issue security level.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
    })
    .input(
      v.object({ schemeId: v.string(), levelId: v.string(), replaceWith: v.optional(v.string()) }),
    ),
  putRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMember: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuesecurityschemes/{schemeId}/level/{levelId}/member',
      tags: ['Issue security schemes'],
      summary: 'Add issue security level members',
      description:
        'Adds members to the issue security level. You can add up to 100 members per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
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
    )
    .output(v.any()),
  deleteRestApi3IssuesecurityschemesSchemeIdLevelLevelIdMemberMemberId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issuesecurityschemes/{schemeId}/level/{levelId}/member/{memberId}',
      tags: ['Issue security schemes'],
      summary: 'Remove member from issue security level',
      description:
        'Removes an issue security level member from an issue security scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ schemeId: v.string(), levelId: v.string(), memberId: v.string() }))
    .output(v.any()),
  getRestApi3Issuetype: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetype',
      tags: ['Issue types'],
      summary: 'Get all issue types for user',
      description:
        'Returns all issue types.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issue types are only returned as follows:\n\n *  if the user has the *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), all issue types are returned.\n *  if the user has the *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, the issue types associated with the projects the user has permission to browse are returned.\n *  if the user is anonymous then they will be able to access projects with the *Browse projects* for anonymous users\n *  if the user authentication is incorrect they will fall back to anonymous',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(IssueTypeDetailsSchema)),
  postRestApi3Issuetype: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issuetype',
      tags: ['Issue types'],
      summary: 'Create issue type',
      description:
        'Creates an issue type.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueTypeCreateBeanSchema)
    .output(IssueTypeDetailsSchema),
  getRestApi3IssuetypeProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetype/project',
      tags: ['Issue types'],
      summary: 'Get issue types for project',
      description:
        'Returns issue types for a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) in the relevant project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        level: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(IssueTypeDetailsSchema)),
  getRestApi3IssuetypeId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetype/{id}',
      tags: ['Issue types'],
      summary: 'Get issue type',
      description:
        'Returns an issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) in a project the issue type is associated with or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(IssueTypeDetailsSchema),
  putRestApi3IssuetypeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetype/{id}',
      tags: ['Issue types'],
      summary: 'Update issue type',
      description:
        'Updates the issue type.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(IssueTypeDetailsSchema),
  deleteRestApi3IssuetypeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issuetype/{id}',
      tags: ['Issue types'],
      summary: 'Delete issue type',
      description:
        'Deletes the issue type. If the issue type is in use, all uses are updated with the alternative issue type (`alternativeIssueTypeId`). A list of alternative issue types are obtained from the [Get alternative issue types](#api-rest-api-3-issuetype-id-alternatives-get) resource.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string(), alternativeIssueTypeId: v.optional(v.string()) })),
  getRestApi3IssuetypeIdAlternatives: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetype/{id}/alternatives',
      tags: ['Issue types'],
      summary: 'Get alternative issue types',
      description:
        'Returns a list of issue types that can be used to replace the issue type. The alternative issue types are those assigned to the same workflow scheme, field configuration scheme, and screen scheme.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(IssueTypeDetailsSchema)),
  postRestApi3IssuetypeIdAvatar2: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issuetype/{id}/avatar2',
      tags: ['Issue types'],
      summary: 'Load issue type avatar',
      description:
        "Loads an avatar for the issue type.\n\nSpecify the avatar's local file location in the body of the request. Also, include the following headers:\n\n *  `X-Atlassian-Token: no-check` To prevent XSRF protection blocking the request, for more information see [Special Headers](#special-request-headers).\n *  `Content-Type: image/image type` Valid image types are JPEG, GIF, or PNG.\n\nFor example:  \n`curl --request POST \\ --user email@example.com:<api_token> \\ --header 'X-Atlassian-Token: no-check' \\ --header 'Content-Type: image/< image_type>' \\ --data-binary \"<@/path/to/file/with/your/avatar>\" \\ --url 'https://your-domain.atlassian.net/rest/api/3/issuetype/{issueTypeId}'This`\n\nThe avatar is cropped to a square. If no crop parameters are specified, the square originates at the top left of the image. The length of the square's sides is set to the smaller of the height or width of the image.\n\nThe cropped image is then used to create avatars of 16x16, 24x24, 32x32, and 48x48 in size.\n\nAfter creating the avatar, use [ Update issue type](#api-rest-api-3-issuetype-id-put) to set it as the issue type's displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.string(),
        x: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        y: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(AvatarSchema),
  getRestApi3IssuetypeIssueTypeIdProperties: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetype/{issueTypeId}/properties',
      tags: ['Issue type properties'],
      summary: 'Get issue type property keys',
      description:
        'Returns all the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) keys of the issue type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to get the property keys of any issue type.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) to get the property keys of any issue types associated with the projects the user has permission to browse.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueTypeId: v.string() }))
    .output(PropertyKeysSchema),
  getRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetype/{issueTypeId}/properties/{propertyKey}',
      tags: ['Issue type properties'],
      summary: 'Get issue type property',
      description:
        'Returns the key and value of the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to get the details of any issue type.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) to get the details of any issue types associated with the projects the user has permission to browse.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ issueTypeId: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema),
  putRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetype/{issueTypeId}/properties/{propertyKey}',
      tags: ['Issue type properties'],
      summary: 'Set issue type property',
      description:
        'Creates or updates the value of the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties). Use this resource to store and update data against an issue type.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the issue type property is updated.',
    })
    .input(v.object({ issueTypeId: v.string(), propertyKey: v.string() }))
    .output(v.any()),
  deleteRestApi3IssuetypeIssueTypeIdPropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issuetype/{issueTypeId}/properties/{propertyKey}',
      tags: ['Issue type properties'],
      summary: 'Delete issue type property',
      description:
        'Deletes the [issue type property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the issue type property is deleted.',
    })
    .input(v.object({ issueTypeId: v.string(), propertyKey: v.string() })),
  getRestApi3Issuetypescheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetypescheme',
      tags: ['Issue type schemes'],
      summary: 'Get all issue type schemes',
      description:
        'Returns a [paginated](#pagination) list of issue type schemes.\n\nOnly issue type schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(
          v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id']), 'id'),
        ),
        expand: v.optional(v.optional(v.string(), '')),
        queryString: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(PageBeanIssueTypeSchemeSchema),
  postRestApi3Issuetypescheme: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issuetypescheme',
      tags: ['Issue type schemes'],
      summary: 'Create issue type scheme',
      description:
        'Creates an issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueTypeSchemeDetailsSchema)
    .output(IssueTypeSchemeIDSchema),
  getRestApi3IssuetypeschemeMapping: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetypescheme/mapping',
      tags: ['Issue type schemes'],
      summary: 'Get issue type scheme items',
      description:
        'Returns a [paginated](#pagination) list of issue type scheme items.\n\nOnly issue type scheme items used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        issueTypeSchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
    .output(PageBeanIssueTypeSchemeMappingSchema),
  getRestApi3IssuetypeschemeProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetypescheme/project',
      tags: ['Issue type schemes'],
      summary: 'Get issue type schemes for projects',
      description:
        'Returns a [paginated](#pagination) list of issue type schemes and, for each issue type scheme, a list of the projects that use it.\n\nOnly issue type schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(PageBeanIssueTypeSchemeProjectsSchema),
  putRestApi3IssuetypeschemeProject: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetypescheme/project',
      tags: ['Issue type schemes'],
      summary: 'Assign issue type scheme to project',
      description:
        'Assigns an issue type scheme to a project.\n\nIf any issues in the project are assigned issue types not present in the new scheme, the operation will fail. To complete the assignment those issues must be updated to use issue types in the new scheme.\n\nIssue type schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueTypeSchemeProjectAssociationSchema)
    .output(v.any()),
  putRestApi3IssuetypeschemeIssueTypeSchemeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetypescheme/{issueTypeSchemeId}',
      tags: ['Issue type schemes'],
      summary: 'Update issue type scheme',
      description:
        'Updates an issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issuetypescheme/{issueTypeSchemeId}',
      tags: ['Issue type schemes'],
      summary: 'Delete issue type scheme',
      description:
        'Deletes an issue type scheme.\n\nOnly issue type schemes used in classic projects can be deleted. Only issue type schemes not associated with a project can be deleted\n\nA validation error will be returned if the specified scheme is associated with one or more projects. Use [Get issue type scheme API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-schemes/#api-rest-api-3-issuetypescheme-get) (with the projects expand, and id query parameter) to get a list of projects. Then, use [Assign issue type scheme to project API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-type-schemes/#api-rest-api-3-issuetypescheme-project-put) to associate all projects to another scheme before deleting.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the issue type scheme is deleted.',
    })
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetype: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetypescheme/{issueTypeSchemeId}/issuetype',
      tags: ['Issue type schemes'],
      summary: 'Add issue types to issue type scheme',
      description:
        'Adds issue types to an issue type scheme.\n\nThe added issue types are appended to the issue types list.\n\nIf any of the issue types exist in the issue type scheme, the operation fails and no issue types are added.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  putRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeMove: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetypescheme/{issueTypeSchemeId}/issuetype/move',
      tags: ['Issue type schemes'],
      summary: 'Change order of issue types',
      description:
        'Changes the order of issue types in an issue type scheme.\n\nThe request body parameters must meet the following requirements:\n\n *  all of the issue types must belong to the issue type scheme.\n *  either `after` or `position` must be provided.\n *  the issue type in `after` must not be in the issue type list.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  deleteRestApi3IssuetypeschemeIssueTypeSchemeIdIssuetypeIssueTypeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issuetypescheme/{issueTypeSchemeId}/issuetype/{issueTypeId}',
      tags: ['Issue type schemes'],
      summary: 'Remove issue type from issue type scheme',
      description:
        'Removes an issue type from an issue type scheme.\n\nThis operation cannot remove:\n\n *  any issue type used by issues.\n *  any issue types from the default issue type scheme.\n *  the last standard issue type from an issue type scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueTypeSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueTypeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  getRestApi3Issuetypescreenscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetypescreenscheme',
      tags: ['Issue type screen schemes'],
      summary: 'Get issue type screen schemes',
      description:
        'Returns a [paginated](#pagination) list of issue type screen schemes.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        queryString: v.optional(v.optional(v.string(), '')),
        orderBy: v.optional(
          v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id']), 'id'),
        ),
        expand: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(PageBeanIssueTypeScreenSchemeSchema),
  postRestApi3Issuetypescreenscheme: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issuetypescreenscheme',
      tags: ['Issue type screen schemes'],
      summary: 'Create issue type screen scheme',
      description:
        'Creates an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueTypeScreenSchemeDetailsSchema)
    .output(IssueTypeScreenSchemeIdSchema),
  getRestApi3IssuetypescreenschemeMapping: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetypescreenscheme/mapping',
      tags: ['Issue type screen schemes'],
      summary: 'Get issue type screen scheme items',
      description:
        'Returns a [paginated](#pagination) list of issue type screen scheme items.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        issueTypeScreenSchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
    .output(PageBeanIssueTypeScreenSchemeItemSchema),
  getRestApi3IssuetypescreenschemeProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetypescreenscheme/project',
      tags: ['Issue type screen schemes'],
      summary: 'Get issue type screen schemes for projects',
      description:
        'Returns a [paginated](#pagination) list of issue type screen schemes and, for each issue type screen scheme, a list of the projects that use it.\n\nOnly issue type screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(PageBeanIssueTypeScreenSchemesProjectsSchema),
  putRestApi3IssuetypescreenschemeProject: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetypescreenscheme/project',
      tags: ['Issue type screen schemes'],
      summary: 'Assign issue type screen scheme to project',
      description:
        'Assigns an issue type screen scheme to a project.\n\nIssue type screen schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssueTypeScreenSchemeProjectAssociationSchema)
    .output(v.any()),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}',
      tags: ['Issue type screen schemes'],
      summary: 'Update issue type screen scheme',
      description:
        'Updates an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  deleteRestApi3IssuetypescreenschemeIssueTypeScreenSchemeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}',
      tags: ['Issue type screen schemes'],
      summary: 'Delete issue type screen scheme',
      description:
        'Deletes an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the issue type screen scheme is deleted.',
    })
    .input(v.object({ issueTypeScreenSchemeId: v.string() }))
    .output(v.any()),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMapping: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}/mapping',
      tags: ['Issue type screen schemes'],
      summary: 'Append mappings to issue type screen scheme',
      description:
        'Appends issue type to screen scheme mappings to an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  putRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingDefault: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}/mapping/default',
      tags: ['Issue type screen schemes'],
      summary: 'Update issue type screen scheme default screen scheme',
      description:
        'Updates the default screen scheme of an issue type screen scheme. The default screen scheme is used for all unmapped issue types.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  postRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdMappingRemove: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}/mapping/remove',
      tags: ['Issue type screen schemes'],
      summary: 'Remove mappings from issue type screen scheme',
      description:
        'Removes issue type to screen scheme mappings from an issue type screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription:
        'Returned if the screen scheme mappings are removed from the issue type screen scheme.',
    })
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
    .output(v.any()),
  getRestApi3IssuetypescreenschemeIssueTypeScreenSchemeIdProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/issuetypescreenscheme/{issueTypeScreenSchemeId}/project',
      tags: ['Issue type screen schemes'],
      summary: 'Get issue type screen scheme projects',
      description:
        'Returns a [paginated](#pagination) list of projects associated with an issue type screen scheme.\n\nOnly company-managed projects associated with an issue type screen scheme are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        issueTypeScreenSchemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        query: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(PageBeanProjectDetailsSchema),
  getRestApi3JqlAutocompletedata: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/jql/autocompletedata',
      tags: ['JQL'],
      summary: 'Get field reference data (GET)',
      description:
        'Returns reference data for JQL searches. This is a downloadable version of the documentation provided in [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ) and [Advanced searching - functions reference](https://confluence.atlassian.com/x/hgORLQ), along with a list of JQL-reserved words. Use this information to assist with the programmatic creation of JQL queries or the validation of queries built in a custom query builder.\n\nTo filter visible field details by project or collapse non-unique fields by field type then [Get field reference data (POST)](#api-rest-api-3-jql-autocompletedata-post) can be used.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(JQLReferenceDataSchema),
  postRestApi3JqlAutocompletedata: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/jql/autocompletedata',
      tags: ['JQL'],
      summary: 'Get field reference data (POST)',
      description:
        'Returns reference data for JQL searches. This is a downloadable version of the documentation provided in [Advanced searching - fields reference](https://confluence.atlassian.com/x/gwORLQ) and [Advanced searching - functions reference](https://confluence.atlassian.com/x/hgORLQ), along with a list of JQL-reserved words. Use this information to assist with the programmatic creation of JQL queries or the validation of queries built in a custom query builder.\n\nThis operation can filter the custom fields returned by project. Invalid project IDs in `projectIds` are ignored. System fields are always returned.\n\nIt can also return the collapsed field for custom fields. Collapsed fields enable searches to be performed across all fields with the same name and of the same field type. For example, the collapsed field `Component - Component[Dropdown]` enables dropdown fields `Component - cf[10061]` and `Component - cf[10062]` to be searched simultaneously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(SearchAutoCompleteFilterSchema)
    .output(JQLReferenceDataSchema),
  getRestApi3JqlAutocompletedataSuggestions: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/jql/autocompletedata/suggestions',
      tags: ['JQL'],
      summary: 'Get field auto complete suggestions',
      description:
        'Returns the JQL search auto complete suggestions for a field.\n\nSuggestions can be obtained by providing:\n\n *  `fieldName` to get a list of all values for the field.\n *  `fieldName` and `fieldValue` to get a list of values containing the text in `fieldValue`.\n *  `fieldName` and `predicateName` to get a list of all predicate values for the field.\n *  `fieldName`, `predicateName`, and `predicateValue` to get a list of predicate values containing the text in `predicateValue`.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        fieldName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['reporter'] }))),
        fieldValue: v.optional(v.string()),
        predicateName: v.optional(v.string()),
        predicateValue: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'EXPERIMENTAL. A hint for the maximum number of suggestions to return. Capped at 50 and may be ignored, in which case the default of 15 is used.',
            ),
          ),
        ),
      }),
    )
    .output(AutoCompleteSuggestionsSchema),
  getRestApi3JqlFunctionComputation: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/jql/function/computation',
      tags: ['JQL functions (apps)'],
      summary: 'Get precomputations (apps)',
      description:
        "Returns the list of a function's precomputations along with information about when they were created, updated, and last used. Each precomputation has a `value` \\- the JQL fragment to replace the custom function clause with.\n\n**[Permissions](#permissions) required:** This API is only accessible to apps and apps can only inspect their own functions.\n\nThe new `read:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        functionKey: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        orderBy: v.optional(v.string()),
      }),
    )
    .output(PageBean2JqlFunctionPrecomputationBeanSchema),
  postRestApi3JqlFunctionComputation: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/jql/function/computation',
      tags: ['JQL functions (apps)'],
      summary: 'Update precomputations (apps)',
      description:
        "Update the precomputation value of a function created by a Forge/Connect app.\n\n**[Permissions](#permissions) required:** An API for apps to update their own precomputations.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successDescription: '200 response',
    })
    .input(
      v.object({
        skipNotFoundPrecomputations: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        values: v.optional(v.array(JqlFunctionPrecomputationUpdateBeanSchema)),
      }),
    )
    .output(JqlFunctionPrecomputationUpdateResponseSchema),
  postRestApi3JqlFunctionComputationSearch: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/jql/function/computation/search',
      tags: ['JQL functions (apps)'],
      summary: 'Get precomputations by ID (apps)',
      description:
        "Returns function precomputations by IDs, along with information about when they were created, updated, and last used. Each precomputation has a `value` \\- the JQL fragment to replace the custom function clause with.\n\n**[Permissions](#permissions) required:** This API is only accessible to apps and apps can only inspect their own functions.\n\nThe new `read:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        orderBy: v.optional(v.string()),
        precomputationIDs: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(JqlFunctionPrecomputationGetByIdResponseSchema),
  postRestApi3JqlMatch: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/jql/match',
      tags: ['Issue search'],
      summary: 'Check issues against JQL',
      description:
        'Checks whether one or more issues would be returned by one or more JQL queries. Up to 10 JQL queries can be specified and up to 50 issue IDs included in the request.\n\n**[Permissions](#permissions) required:** None, however, issues are only matched against JQL queries where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(IssuesAndJQLQueriesSchema)
    .output(IssueMatchesSchema),
  postRestApi3JqlParse: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/jql/parse',
      tags: ['JQL'],
      summary: 'Parse JQL query',
      description:
        'Parses and validates JQL queries.\n\nValidation is performed in context of the current user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        validation: v.optional(v.picklist(['strict', 'warn', 'none']), 'strict'),
        queries: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('A list of queries to parse.'),
        ),
      }),
    )
    .output(ParsedJqlQueriesSchema),
  postRestApi3JqlPdcleaner: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/jql/pdcleaner',
      tags: ['JQL'],
      summary: 'Convert user identifiers to account IDs in JQL queries',
      description:
        'Converts one or more JQL queries with user identifiers (username or user key) to equivalent JQL queries with account IDs.\n\nYou may wish to use this operation if your system stores JQL queries and you want to make them GDPR-compliant. For more information about GDPR-related changes, see the [migration guide](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/).\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription:
        'Returned if the request is successful. Note that the JQL queries are returned in the same order that they were passed.',
    })
    .input(JQLPersonalDataMigrationRequestSchema)
    .output(ConvertedJQLQueriesSchema),
  postRestApi3JqlSanitize: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/jql/sanitize',
      tags: ['JQL'],
      summary: 'Sanitize JQL queries',
      description:
        "Sanitizes one or more JQL queries by converting readable details into IDs where a user doesn't have permission to view the entity.\n\nFor example, if the query contains the clause *project = 'Secret project'*, and a user does not have browse permission for the project \"Secret project\", the sanitized query replaces the clause with *project = 12345\"* (where 12345 is the ID of the project). If a user has the required permission, the clause is not sanitized. If the account ID is null, sanitizing is performed for an anonymous user.\n\nNote that sanitization doesn't make the queries GDPR-compliant, because it doesn't remove user identifiers (username or user key). If you need to make queries GDPR-compliant, use [Convert user identifiers to account IDs in JQL queries](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-jql/#api-rest-api-3-jql-sanitize-post).\n\nBefore sanitization each JQL query is parsed. The queries are returned in the same order that they were passed.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(JqlQueriesToSanitizeSchema)
    .output(SanitizedJqlQueriesSchema),
  getRestApi3Label: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/label',
      tags: ['Labels'],
      summary: 'Get all labels',
      description: 'Returns a [paginated](#pagination) list of labels.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        query: v.optional(v.string()),
        scope: v.optional(v.string()),
      }),
    )
    .output(PageBeanStringSchema),
  getRestApi3LicenseApproximateLicenseCount: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/license/approximateLicenseCount',
      tags: ['License metrics'],
      summary: 'Get approximate license count',
      description:
        'Returns the approximate number of user accounts across all Jira licenses. Note that this information is cached with a 7-day lifecycle and could be stale at the time of call.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .output(LicenseMetricSchema),
  getRestApi3LicenseApproximateLicenseCountProductApplicationKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/license/approximateLicenseCount/product/{applicationKey}',
      tags: ['License metrics'],
      summary: 'Get approximate application license count',
      description:
        'Returns the total approximate number of user accounts for a single Jira license. Note that this information is cached with a 7-day lifecycle and could be stale at the time of call.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(LicenseMetricSchema),
  getRestApi3Mypermissions: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/mypermissions',
      tags: ['Permissions'],
      summary: 'Get my permissions',
      description:
        "Returns a list of permissions indicating which permissions the user has. Details of the user's permissions can be obtained in a global, project, issue or comment context.\n\nThe user is reported as having a project permission:\n\n *  in the global context, if the user has the project permission in any project.\n *  for a project, where the project permission is determined using issue data, if the user meets the permission's criteria for any issue in the project. Otherwise, if the user has the project permission in the project.\n *  for an issue, where a project permission is determined using issue data, if the user has the permission in the issue. Otherwise, if the user has the project permission in the project containing the issue.\n *  for a comment, where the user has both the permission to browse the comment and the project permission for the comment's parent issue. Only the BROWSE\\_PROJECTS permission is supported. If a `commentId` is provided whose `permissions` does not equal BROWSE\\_PROJECTS, a 400 error will be returned.\n\nThis means that users may be shown as having an issue permission (such as EDIT\\_ISSUES) in the global context or a project context but may not have the permission for any or all issues. For example, if Reporters have the EDIT\\_ISSUES permission a user would be shown as having this permission in the global context or the context of a project, because any user can be a reporter. However, if they are not the user who reported the issue queried they would not have EDIT\\_ISSUES permission for that issue.\n\nFor [Jira Service Management project permissions](https://support.atlassian.com/jira-cloud-administration/docs/customize-jira-service-management-permissions/), this will be evaluated similarly to a user in the customer portal. For example, if the BROWSE\\_PROJECTS permission is granted to Service Project Customer - Portal Access, any users with access to the customer portal will have the BROWSE\\_PROJECTS permission.\n\nGlobal permissions are unaffected by context.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectKey: v.optional(v.string()),
        projectId: v.optional(v.string()),
        issueKey: v.optional(v.string()),
        issueId: v.optional(v.string()),
        permissions: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['BROWSE_PROJECTS,EDIT_ISSUES'] })),
        ),
        projectUuid: v.optional(v.string()),
        projectConfigurationUuid: v.optional(v.string()),
        commentId: v.optional(v.string()),
      }),
    )
    .output(PermissionsSchema),
  getRestApi3Mypreferences: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/mypreferences',
      tags: ['Myself'],
      summary: 'Get preference',
      description:
        'Returns the value of a preference of the current user.\n\nNote that these keys are deprecated:\n\n *  *jira.user.locale* The locale of the user. By default this is not set and the user takes the locale of the instance.\n *  *jira.user.timezone* The time zone of the user. By default this is not set and the user takes the timezone of the instance.\n\nThese system preferences keys will be deprecated by 15/07/2024. You can still retrieve these keys, but it will not have any impact on Notification behaviour.\n\n *  *user.notifications.watcher* Whether the user gets notified when they are watcher.\n *  *user.notifications.assignee* Whether the user gets notified when they are assignee.\n *  *user.notifications.reporter* Whether the user gets notified when they are reporter.\n *  *user.notifications.mentions* Whether the user gets notified when they are mentions.\n\nUse [ Update a user profile](https://developer.atlassian.com/cloud/admin/user-management/rest/#api-users-account-id-manage-profile-patch) from the user management REST API to manage timezone and locale instead.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ key: v.string() }))
    .output(v.string()),
  putRestApi3Mypreferences: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/mypreferences',
      tags: ['Myself'],
      summary: 'Set preference',
      description:
        "Creates a preference for the user or updates a preference's value by sending a plain text string. For example, `false`. An arbitrary preference can be created with the value containing up to 255 characters. In addition, the following keys define system preferences that can be set or created:\n\n *  *user.notifications.mimetype* The mime type used in notifications sent to the user. Defaults to `html`.\n *  *user.default.share.private* Whether new [ filters](https://confluence.atlassian.com/x/eQiiLQ) are set to private. Defaults to `true`.\n *  *user.keyboard.shortcuts.disabled* Whether keyboard shortcuts are disabled. Defaults to `false`.\n *  *user.autowatch.disabled* Whether the user automatically watches issues they create or add a comment to. By default, not set: the user takes the instance autowatch setting.\n *  *user.notifiy.own.changes* Whether the user gets notified of their own changes.\n\nNote that these keys are deprecated:\n\n *  *jira.user.locale* The locale of the user. By default, not set. The user takes the instance locale.\n *  *jira.user.timezone* The time zone of the user. By default, not set. The user takes the instance timezone.\n\nThese system preferences keys will be deprecated by 15/07/2024. You can still use these keys to create arbitrary preferences, but it will not have any impact on Notification behaviour.\n\n *  *user.notifications.watcher* Whether the user gets notified when they are watcher.\n *  *user.notifications.assignee* Whether the user gets notified when they are assignee.\n *  *user.notifications.reporter* Whether the user gets notified when they are reporter.\n *  *user.notifications.mentions* Whether the user gets notified when they are mentions.\n\nUse [ Update a user profile](https://developer.atlassian.com/cloud/admin/user-management/rest/#api-users-account-id-manage-profile-patch) from the user management REST API to manage timezone and locale instead.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ key: v.string() }))
    .output(v.any()),
  deleteRestApi3Mypreferences: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/mypreferences',
      tags: ['Myself'],
      summary: 'Delete preference',
      description:
        'Deletes a preference of the user, which restores the default value of system defined settings.\n\nNote that these keys are deprecated:\n\n *  *jira.user.locale* The locale of the user. By default, not set. The user takes the instance locale.\n *  *jira.user.timezone* The time zone of the user. By default, not set. The user takes the instance timezone.\n\nUse [ Update a user profile](https://developer.atlassian.com/cloud/admin/user-management/rest/#api-users-account-id-manage-profile-patch) from the user management REST API to manage timezone and locale instead.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ key: v.string() })),
  getRestApi3MypreferencesLocale: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/mypreferences/locale',
      tags: ['Myself'],
      summary: 'Get locale',
      description:
        "Returns the locale for the user.\n\nIf the user has no language preference set (which is the default setting) or this resource is accessed anonymous, the browser locale detected by Jira is returned. Jira detects the browser locale using the *Accept-Language* header in the request. However, if this doesn't match a locale available Jira, the site default locale is returned.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.",
      successDescription: 'Returned if the request is successful.',
    })
    .output(LocaleSchema),
  putRestApi3MypreferencesLocale: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/mypreferences/locale',
      tags: ['Myself'],
      summary: 'Set locale',
      description:
        'Deprecated, use [ Update a user profile](https://developer.atlassian.com/cloud/admin/user-management/rest/#api-users-account-id-manage-profile-patch) from the user management REST API instead.\n\nSets the locale of the user. The locale must be one supported by the instance of Jira.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(LocaleSchema)
    .output(v.any()),
  getRestApi3Myself: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/myself',
      tags: ['Myself'],
      summary: 'Get current user',
      description:
        'Returns details for the current user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(UserSchema),
  getRestApi3Notificationscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/notificationscheme',
      tags: ['Issue notification schemes'],
      summary: 'Get notification schemes paginated',
      description:
        'Returns a [paginated](#pagination) list of [notification schemes](https://confluence.atlassian.com/x/8YdKLg) ordered by the display name.\n\n*Note that you should allow for events without recipients to appear in responses.*\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, the user must have permission to administer at least one project associated with a notification scheme for it to be returned.',
      successDescription:
        'Returned if the request is successful. Only returns notification schemes that the user has permission to access. An empty list is returned if the user lacks permission to access all notification schemes.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        onlyDefault: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanNotificationSchemeSchema),
  postRestApi3Notificationscheme: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/notificationscheme',
      tags: ['Issue notification schemes'],
      summary: 'Create notification scheme',
      description:
        'Creates a notification scheme with notifications. You can create up to 1000 notifications per request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(CreateNotificationSchemeDetailsSchema)
    .output(NotificationSchemeIdSchema),
  getRestApi3NotificationschemeProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/notificationscheme/project',
      tags: ['Issue notification schemes'],
      summary: 'Get projects using notification schemes paginated',
      description:
        "Returns a [paginated](#pagination) mapping of project that have notification scheme assigned. You can provide either one or multiple notification scheme IDs or project IDs to filter by. If you don't provide any, this will return a list of all mappings. Note that only company-managed (classic) projects are supported. This is because team-managed projects don't have a concept of a default notification scheme. The mappings are ordered by projectId.\n\n**[Permissions](#permissions) required:** Permission to access Jira.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        notificationSchemeId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanNotificationSchemeAndProjectMappingJsonBeanSchema),
  getRestApi3NotificationschemeId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/notificationscheme/{id}',
      tags: ['Issue notification schemes'],
      summary: 'Get notification scheme',
      description:
        'Returns a [notification scheme](https://confluence.atlassian.com/x/8YdKLg), including the list of events and the recipients who will receive notifications for those events.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, the user must have permission to administer at least one project associated with the notification scheme.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(NotificationSchemeSchema),
  putRestApi3NotificationschemeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/notificationscheme/{id}',
      tags: ['Issue notification schemes'],
      summary: 'Update notification scheme',
      description:
        'Updates a notification scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  putRestApi3NotificationschemeIdNotification: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/notificationscheme/{id}/notification',
      tags: ['Issue notification schemes'],
      summary: 'Add notifications to notification scheme',
      description:
        'Adds notifications to a notification scheme. You can add up to 1000 notifications per request.\n\n*Deprecated: The notification type `EmailAddress` is no longer supported in Cloud. Refer to the [changelog](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-1031) for more details.*\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  deleteRestApi3NotificationschemeNotificationSchemeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/notificationscheme/{notificationSchemeId}',
      tags: ['Issue notification schemes'],
      summary: 'Delete notification scheme',
      description:
        'Deletes a notification scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ notificationSchemeId: v.string() }))
    .output(v.any()),
  deleteRestApi3NotificationschemeNotificationSchemeIdNotificationNotificationId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/notificationscheme/{notificationSchemeId}/notification/{notificationId}',
      tags: ['Issue notification schemes'],
      summary: 'Remove notification from notification scheme',
      description:
        'Removes a notification from a notification scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ notificationSchemeId: v.string(), notificationId: v.string() }))
    .output(v.any()),
  getRestApi3Permissions: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/permissions',
      tags: ['Permissions'],
      summary: 'Get all permissions',
      description:
        'Returns all permissions, including:\n\n *  global permissions.\n *  project permissions.\n *  global permissions added by plugins.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(PermissionsSchema),
  postRestApi3PermissionsCheck: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/permissions/check',
      tags: ['Permissions'],
      summary: 'Get bulk permissions',
      description:
        "Returns:\n\n *  for a list of global permissions, the global permissions granted to a user.\n *  for a list of project permissions and lists of projects and issues, for each project permission a list of the projects and issues a user can access or manipulate.\n\nIf no account ID is provided, the operation returns details for the logged in user.\n\nNote that:\n\n *  Invalid project and issue IDs are ignored.\n *  A maximum of 1000 projects and 1000 issues can be checked.\n *  Null values in `globalPermissions`, `projectPermissions`, `projectPermissions.projects`, and `projectPermissions.issues` are ignored.\n *  Empty strings in `projectPermissions.permissions` are ignored.\n\n**Deprecation notice:** The required OAuth 2.0 scopes will be updated on June 15, 2024.\n\n *  **Classic**: `read:jira-work`\n *  **Granular**: `read:permission:jira`\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) to check the permissions for other users, otherwise none. However, Connect apps can make a call from the app server to the product to obtain permission details for any user, without admin permission. This Connect app ability doesn't apply to calls made using AP.request() in a browser.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(BulkPermissionsRequestBeanSchema)
    .output(BulkPermissionGrantsSchema),
  postRestApi3PermissionsProject: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/permissions/project',
      tags: ['Permissions'],
      summary: 'Get permitted projects',
      description:
        'Returns all the projects where the user is granted a list of project permissions.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(PermissionsKeysBeanSchema)
    .output(PermittedProjectsSchema),
  getRestApi3Permissionscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/permissionscheme',
      tags: ['Permission schemes'],
      summary: 'Get all permission schemes',
      description:
        'Returns all permission schemes.\n\n### About permission schemes and grants ###\n\nA permission scheme is a collection of permission grants. A permission grant consists of a `holder` and a `permission`.\n\n#### Holder object ####\n\nThe `holder` object contains information about the user or group being granted the permission. For example, the *Administer projects* permission is granted to a group named *Teams in space administrators*. In this case, the type is `"type": "group"`, and the parameter is the group name, `"parameter": "Teams in space administrators"` and the value is group ID, `"value": "ca85fac0-d974-40ca-a615-7af99c48d24f"`.\n\nThe `holder` object is defined by the following properties:\n\n *  `type` Identifies the user or group (see the list of types below).\n *  `parameter` As a group\'s name can change, use of `value` is recommended. The value of this property depends on the `type`. For example, if the `type` is a group, then you need to specify the group name.\n *  `value` The value of this property depends on the `type`. If the `type` is a group, then you need to specify the group ID. For other `type` it has the same value as `parameter`\n\nThe following `types` are available. The expected values for `parameter` and `value` are given in parentheses (some types may not have a `parameter` or `value`):\n\n *  `anyone` Grant for anonymous users.\n *  `applicationRole` Grant for users with access to the specified application (application name, application name). See [Update product access settings](https://confluence.atlassian.com/x/3YxjL) for more information.\n *  `assignee` Grant for the user currently assigned to an issue.\n *  `group` Grant for the specified group (`parameter` : group name, `value` : group ID).\n *  `groupCustomField` Grant for a user in the group selected in the specified custom field (`parameter` : custom field ID, `value` : custom field ID).\n *  `projectLead` Grant for a project lead.\n *  `projectRole` Grant for the specified project role (`parameter` :project role ID, `value` : project role ID).\n *  `reporter` Grant for the user who reported the issue.\n *  `sd.customer.portal.only` Jira Service Desk only. Grants customers permission to access the customer portal but not Jira. See [Customizing Jira Service Desk permissions](https://confluence.atlassian.com/x/24dKLg) for more information.\n *  `user` Grant for the specified user (`parameter` : user ID - historically this was the userkey but that is deprecated and the account ID should be used, `value` : user ID).\n *  `userCustomField` Grant for a user selected in the specified custom field (`parameter` : custom field ID, `value` : custom field ID).\n\n#### Built-in permissions ####\n\nThe [built-in Jira permissions](https://confluence.atlassian.com/x/yodKLg) are listed below. Apps can also define custom permissions. See the [project permission](https://developer.atlassian.com/cloud/jira/platform/modules/project-permission/) and [global permission](https://developer.atlassian.com/cloud/jira/platform/modules/global-permission/) module documentation for more information.\n\n**Administration permissions**\n\n *  `ADMINISTER_PROJECTS`\n *  `EDIT_WORKFLOW`\n *  `EDIT_ISSUE_LAYOUT`\n\n**Project permissions**\n\n *  `BROWSE_PROJECTS`\n *  `MANAGE_SPRINTS_PERMISSION` (Jira Software only)\n *  `SERVICEDESK_AGENT` (Jira Service Desk only)\n *  `VIEW_DEV_TOOLS` (Jira Software only)\n *  `VIEW_READONLY_WORKFLOW`\n\n**Issue permissions**\n\n *  `ASSIGNABLE_USER`\n *  `ASSIGN_ISSUES`\n *  `CLOSE_ISSUES`\n *  `CREATE_ISSUES`\n *  `DELETE_ISSUES`\n *  `EDIT_ISSUES`\n *  `LINK_ISSUES`\n *  `MODIFY_REPORTER`\n *  `MOVE_ISSUES`\n *  `RESOLVE_ISSUES`\n *  `SCHEDULE_ISSUES`\n *  `SET_ISSUE_SECURITY`\n *  `TRANSITION_ISSUES`\n\n**Voters and watchers permissions**\n\n *  `MANAGE_WATCHERS`\n *  `VIEW_VOTERS_AND_WATCHERS`\n\n**Comments permissions**\n\n *  `ADD_COMMENTS`\n *  `DELETE_ALL_COMMENTS`\n *  `DELETE_OWN_COMMENTS`\n *  `EDIT_ALL_COMMENTS`\n *  `EDIT_OWN_COMMENTS`\n\n**Attachments permissions**\n\n *  `CREATE_ATTACHMENTS`\n *  `DELETE_ALL_ATTACHMENTS`\n *  `DELETE_OWN_ATTACHMENTS`\n\n**Time tracking permissions**\n\n *  `DELETE_ALL_WORKLOGS`\n *  `DELETE_OWN_WORKLOGS`\n *  `EDIT_ALL_WORKLOGS`\n *  `EDIT_OWN_WORKLOGS`\n *  `WORK_ON_ISSUES`\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(PermissionSchemesSchema),
  postRestApi3Permissionscheme: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/permissionscheme',
      tags: ['Permission schemes'],
      summary: 'Create permission scheme',
      description:
        'Creates a new permission scheme. You can create a permission scheme with or without defining a set of permission grants.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the permission scheme is created.',
    })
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
    .output(PermissionSchemeSchema),
  getRestApi3PermissionschemeSchemeId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/permissionscheme/{schemeId}',
      tags: ['Permission schemes'],
      summary: 'Get permission scheme',
      description:
        'Returns a permission scheme.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PermissionSchemeSchema),
  putRestApi3PermissionschemeSchemeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/permissionscheme/{schemeId}',
      tags: ['Permission schemes'],
      summary: 'Update permission scheme',
      description:
        'Updates a permission scheme. Below are some important things to note when using this resource:\n\n *  If a permissions list is present in the request, then it is set in the permission scheme, overwriting *all existing* grants.\n *  If you want to update only the name and description, then do not send a permissions list in the request.\n *  Sending an empty list will remove all permission grants from the permission scheme.\n\nIf you want to add or delete a permission grant instead of updating the whole list, see [Create permission grant](#api-rest-api-3-permissionscheme-schemeId-permission-post) or [Delete permission scheme entity](#api-rest-api-3-permissionscheme-schemeId-permission-permissionId-delete).\n\nSee [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the scheme is updated.',
    })
    .input(
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(PermissionSchemeSchema),
  deleteRestApi3PermissionschemeSchemeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/permissionscheme/{schemeId}',
      tags: ['Permission schemes'],
      summary: 'Delete permission scheme',
      description:
        'Deletes a permission scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the permission scheme is deleted.',
    })
    .input(
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getRestApi3PermissionschemeSchemeIdPermission: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/permissionscheme/{schemeId}/permission',
      tags: ['Permission schemes'],
      summary: 'Get permission scheme grants',
      description:
        'Returns all permission grants for a permission scheme.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PermissionGrantsSchema),
  postRestApi3PermissionschemeSchemeIdPermission: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/permissionscheme/{schemeId}/permission',
      tags: ['Permission schemes'],
      summary: 'Create permission grant',
      description:
        'Creates a permission grant in a permission scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the scheme permission is created.',
    })
    .input(
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(PermissionGrantSchema),
  getRestApi3PermissionschemeSchemeIdPermissionPermissionId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/permissionscheme/{schemeId}/permission/{permissionId}',
      tags: ['Permission schemes'],
      summary: 'Get permission scheme grant',
      description:
        'Returns a permission grant.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PermissionGrantSchema),
  deleteRestApi3PermissionschemeSchemeIdPermissionPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/permissionscheme/{schemeId}/permission/{permissionId}',
      tags: ['Permission schemes'],
      summary: 'Delete permission scheme grant',
      description:
        'Deletes a permission grant from a permission scheme. See [About permission schemes and grants](../api-group-permission-schemes/#about-permission-schemes-and-grants) for more details.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the permission grant is deleted.',
    })
    .input(
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        permissionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getRestApi3PlansPlan: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/plans/plan',
      tags: ['Plans'],
      summary: 'Get plans paginated',
      description:
        'Returns a [paginated](#pagination) list of plans.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        includeTrashed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        includeArchived: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.optional(v.string(), '')),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageWithCursorGetPlanResponseForPageSchema),
  postRestApi3PlansPlan: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/plans/plan',
      tags: ['Plans'],
      summary: 'Create plan',
      description:
        'Creates a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        useGroupId: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    ),
  getRestApi3PlansPlanPlanId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/plans/plan/{planId}',
      tags: ['Plans'],
      summary: 'Get plan',
      description:
        'Returns a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        useGroupId: v.optional(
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
    .output(GetPlanResponseSchema),
  putRestApi3PlansPlanPlanId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/plans/plan/{planId}',
      tags: ['Plans'],
      summary: 'Update plan',
      description:
        'Updates any of the following details of a plan using [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902).\n\n *  name\n *  leadAccountId\n *  scheduling\n    \n     *  estimation with StoryPoints, Days or Hours as possible values\n     *  startDate\n        \n         *  type with DueDate, TargetStartDate, TargetEndDate or DateCustomField as possible values\n         *  dateCustomFieldId\n     *  endDate\n        \n         *  type with DueDate, TargetStartDate, TargetEndDate or DateCustomField as possible values\n         *  dateCustomFieldId\n     *  inferredDates with None, SprintDates or ReleaseDates as possible values\n     *  dependencies with Sequential or Concurrent as possible values\n *  issueSources\n    \n     *  type with Board, Project or Filter as possible values\n     *  value\n *  exclusionRules\n    \n     *  numberOfDaysToShowCompletedIssues\n     *  issueIds\n     *  workStatusIds\n     *  workStatusCategoryIds\n     *  issueTypeIds\n     *  releaseIds\n *  crossProjectReleases\n    \n     *  name\n     *  releaseIds\n *  customFields\n    \n     *  customFieldId\n     *  filter\n *  permissions\n    \n     *  type with View or Edit as possible values\n     *  holder\n        \n         *  type with Group or AccountId as possible values\n         *  value\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\n*Note that "add" operations do not respect array indexes in target locations. Call the "Get plan" endpoint to find out the order of array elements.*',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        useGroupId: v.optional(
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
    .output(v.any()),
  putRestApi3PlansPlanPlanIdArchive: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/plans/plan/{planId}/archive',
      tags: ['Plans'],
      summary: 'Archive plan',
      description:
        'Archives a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  postRestApi3PlansPlanPlanIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/plans/plan/{planId}/duplicate',
      tags: ['Plans'],
      summary: 'Duplicate plan',
      description:
        'Duplicates a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getRestApi3PlansPlanPlanIdTeam: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/plans/plan/{planId}/team',
      tags: ['Teams in plan'],
      summary: 'Get teams in plan paginated',
      description:
        'Returns a [paginated](#pagination) list of plan-only and Atlassian teams in a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        cursor: v.optional(v.optional(v.string(), '')),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageWithCursorGetTeamResponseForPageSchema),
  postRestApi3PlansPlanPlanIdTeamAtlassian: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/plans/plan/{planId}/team/atlassian',
      tags: ['Teams in plan'],
      summary: 'Add Atlassian team to plan',
      description:
        'Adds an existing Atlassian team to a plan and configures their plannning settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  getRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/plans/plan/{planId}/team/atlassian/{atlassianTeamId}',
      tags: ['Teams in plan'],
      summary: 'Get Atlassian team in plan',
      description:
        'Returns planning settings for an Atlassian team in a plan.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        atlassianTeamId: v.string(),
      }),
    )
    .output(GetAtlassianTeamResponseSchema),
  putRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/plans/plan/{planId}/team/atlassian/{atlassianTeamId}',
      tags: ['Teams in plan'],
      summary: 'Update Atlassian team in plan',
      description:
        'Updates any of the following planning settings of an Atlassian team in a plan using [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902).\n\n *  planningStyle\n *  issueSourceId\n *  sprintLength\n *  capacity\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\n*Note that "add" operations do not respect array indexes in target locations. Call the "Get Atlassian team in plan" endpoint to find out the order of array elements.*',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        atlassianTeamId: v.string(),
      }),
    )
    .output(v.any()),
  deleteRestApi3PlansPlanPlanIdTeamAtlassianAtlassianTeamId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/plans/plan/{planId}/team/atlassian/{atlassianTeamId}',
      tags: ['Teams in plan'],
      summary: 'Remove Atlassian team from plan',
      description:
        'Removes an Atlassian team from a plan and deletes their planning settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        atlassianTeamId: v.string(),
      }),
    )
    .output(v.any()),
  postRestApi3PlansPlanPlanIdTeamPlanonly: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/plans/plan/{planId}/team/planonly',
      tags: ['Teams in plan'],
      summary: 'Create plan-only team',
      description:
        'Creates a plan-only team and configures their planning settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/plans/plan/{planId}/team/planonly/{planOnlyTeamId}',
      tags: ['Teams in plan'],
      summary: 'Get plan-only team',
      description:
        'Returns planning settings for a plan-only team.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        planOnlyTeamId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(GetPlanOnlyTeamResponseSchema),
  putRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/plans/plan/{planId}/team/planonly/{planOnlyTeamId}',
      tags: ['Teams in plan'],
      summary: 'Update plan-only team',
      description:
        'Updates any of the following planning settings of a plan-only team using [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902).\n\n *  name\n *  planningStyle\n *  issueSourceId\n *  sprintLength\n *  capacity\n *  memberAccountIds\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\n*Note that "add" operations do not respect array indexes in target locations. Call the "Get plan-only team" endpoint to find out the order of array elements.*',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        planOnlyTeamId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  deleteRestApi3PlansPlanPlanIdTeamPlanonlyPlanOnlyTeamId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/plans/plan/{planId}/team/planonly/{planOnlyTeamId}',
      tags: ['Teams in plan'],
      summary: 'Delete plan-only team',
      description:
        'Deletes a plan-only team and their planning settings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        planOnlyTeamId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  putRestApi3PlansPlanPlanIdTrash: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/plans/plan/{planId}/trash',
      tags: ['Plans'],
      summary: 'Trash plan',
      description:
        'Moves a plan to trash.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        planId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  getRestApi3Policies: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/policies',
      tags: ['Policies'],
      summary: 'Get all policies',
      description:
        'Returns a paginated summary of all known policies, including their names, descriptions, and which projects each policy is assigned to.\n\nOmit cursor for the first page and pass the returned \\{@code nextPageCursor\\} for subsequent pages. The legacy \\{@code startAt\\} and \\{@code total\\} fields are null because an offset and total are not available in cursor mode.',
      successDescription: '200 response',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(PolicySummaryResponseSchema),
  getRestApi3PoliciesProjectProjectIdOrKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/policies/project/{projectIdOrKey}',
      tags: ['Policies'],
      summary: 'Get project policy state',
      description: 'Returns the policies applied to a project.',
      successDescription: '200 response',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.array(StatePolicyDocumentSchema)),
  putRestApi3PoliciesProjectProjectIdOrKeyPolicies: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/policies/project/{projectIdOrKey}/policies',
      tags: ['Policies'],
      summary: 'Set the policies applied to a project',
      description:
        'Sets the complete set of policies on a project (full replacement).\n\nA project may have at most one policy assigned. Jira Admin only.',
      successDescription: '200 response',
    })
    .input(v.object({ projectIdOrKey: v.string(), policyIds: v.optional(v.array(v.string())) }))
    .output(v.any()),
  getRestApi3PoliciesProjectProjectIdOrKeyRules: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/policies/project/{projectIdOrKey}/rules',
      tags: ['Policies'],
      summary: 'Get project policy rules',
      description:
        'Returns the configuration of the queried rule type IDs for a given project.\n\nUse this to check whether specific rules are active on a project, and if so, how they are configured.\n\nOnly rules that are actually active on the project are returned. Rules that are not active are omitted from the response.',
      successDescription: '200 response',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        ruleTypeIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(v.array(StatePolicyRuleSchema)),
  postRestApi3PoliciesProjectProjectIdOrKeyValidate: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/policies/project/{projectIdOrKey}/validate',
      tags: ['Policies'],
      summary: 'Validate policy application to a project',
      description:
        "Validates whether a set of policies can be applied to a project without actually applying them.\n\nRuns the compliance checks for each specified policy against the project's current configuration. This can be called before applying policies to preview potential issues. Jira Admin only.",
      successDescription: '200 response',
    })
    .input(v.object({ projectIdOrKey: v.string(), policyIds: v.optional(v.array(v.string())) }))
    .output(v.any()),
  postRestApi3PoliciesPolicyIdApply: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/policies/{policyId}/apply',
      tags: ['Policies'],
      summary: 'Apply a policy to projects',
      description:
        'Adds a policy to a set of projects. Handles partial results: each project is processed independently, and failures on individual projects do not prevent the operation from proceeding on the remaining projects.\n\nJira Admin only. Returns 200 with the successful and failed project results if at least one project succeeds, or 409 if none do.',
      successDescription: '200 response',
    })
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
    .output(BulkPolicyOperationResponseSchema),
  postRestApi3PoliciesPolicyIdRemove: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/policies/{policyId}/remove',
      tags: ['Policies'],
      summary: 'Remove a policy from projects',
      description:
        'Removes a policy from a set of projects. Handles partial results: each project is processed independently, and failures on individual projects do not prevent the operation from proceeding on the remaining projects.\n\nJira Admin only. Returns 200 with the successful and failed project results if at least one project succeeds, or 409 if none do.',
      successDescription: '200 response',
    })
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
    .output(BulkPolicyOperationResponseSchema),
  getRestApi3Priority: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/priority',
      tags: ['Issue priorities'],
      summary: 'Get priorities',
      description:
        'Returns the list of all issue priorities.\n\n**Deprecated:** Use [Search priorities](#api-rest-api-3-priority-search-get) instead. **[Permissions](#permissions) required:** Permission to access Jira.',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(PrioritySchema)),
  postRestApi3Priority: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/priority',
      tags: ['Issue priorities'],
      summary: 'Create priority',
      description:
        'Creates an issue priority.\n\n**Deprecation notice:** The `iconUrl` parameter was sunset on 16th Mar 2025, and replaced with `avatarId`. See [CHANGE-1525](https://developer.atlassian.com/changelog/#CHANGE-1525).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(CreatePriorityDetailsSchema)
    .output(PriorityIdSchema),
  putRestApi3PriorityDefault: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/priority/default',
      tags: ['Issue priorities'],
      summary: 'Set default priority',
      description:
        'Sets default issue priority.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(SetDefaultPriorityRequestSchema)
    .output(v.any()),
  putRestApi3PriorityMove: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/priority/move',
      tags: ['Issue priorities'],
      summary: 'Move priorities',
      description:
        'Changes the order of issue priorities.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(ReorderIssuePrioritiesSchema)
    .output(v.any()),
  getRestApi3PrioritySearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/priority/search',
      tags: ['Issue priorities'],
      summary: 'Search priorities',
      description:
        'Returns a [paginated](#pagination) list of priorities. The list can contain all priorities or a subset determined by any combination of these criteria:\n\n *  a list of priority IDs. Any invalid priority IDs are ignored.\n *  a list of project IDs. Only priorities that are available in these projects will be returned. Any invalid project IDs are ignored.\n *  whether the field configuration is a default. This returns priorities from company-managed (classic) projects only, as there is no concept of default priorities in team-managed projects.\n\n**Deprecation notice:** The `onlyDefault` parameter is deprecated and will be removed at a later date. See [CHANGE-1655](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-1655).\n\n**Deprecation notice:** The `isDefault` property of priorities is deprecated and will be removed at a later date. See [CHANGE-1655](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-1655).\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        priorityName: v.optional(v.optional(v.string(), '')),
        onlyDefault: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        expand: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(PageBeanPrioritySchema),
  getRestApi3PriorityId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/priority/{id}',
      tags: ['Issue priorities'],
      summary: 'Get priority',
      description:
        'Returns an issue priority. To fetch multiple priorities at once, use [Search priorities](#api-rest-api-3-priority-search-get) instead.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(PrioritySchema),
  putRestApi3PriorityId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/priority/{id}',
      tags: ['Issue priorities'],
      summary: 'Update priority',
      description:
        'Updates an issue priority.\n\nAt least one request body parameter must be defined.\n\n**Deprecation notice:** The `iconUrl` parameter was sunset on 16th Mar 2025, and replaced with `avatarId`. See [CHANGE-1525](https://developer.atlassian.com/changelog/#CHANGE-1525).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  deleteRestApi3PriorityId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/priority/{id}',
      tags: ['Issue priorities'],
      summary: 'Delete priority',
      description:
        'Deletes an issue priority.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
  getRestApi3Priorityscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/priorityscheme',
      tags: ['Priority schemes'],
      summary: 'Get priority schemes',
      description:
        'Returns a [paginated](#pagination) list of priority schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        priorityId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        schemeName: v.optional(v.optional(v.string(), '')),
        onlyDefault: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        orderBy: v.optional(v.optional(v.picklist(['name', '+name', '-name']), '+name')),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanPrioritySchemeWithPaginatedPrioritiesAndProjectsSchema),
  postRestApi3Priorityscheme: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/priorityscheme',
      tags: ['Priority schemes'],
      summary: 'Create priority scheme',
      description:
        'Creates a new priority scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is completed.',
    })
    .input(CreatePrioritySchemeDetailsSchema)
    .output(PrioritySchemeIdSchema),
  postRestApi3PriorityschemeMappings: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/priorityscheme/mappings',
      tags: ['Priority schemes'],
      summary: 'Suggested priorities for mappings',
      description:
        'Returns a [paginated](#pagination) list of priorities that would require mapping, given a change in priorities or projects associated with a priority scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(SuggestedMappingsRequestBeanSchema)
    .output(PageBeanPriorityWithSequenceSchema),
  getRestApi3PriorityschemePrioritiesAvailable: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/priorityscheme/priorities/available',
      tags: ['Priority schemes'],
      summary: 'Get available priorities by priority scheme',
      description:
        'Returns a [paginated](#pagination) list of priorities available for adding to a priority scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        query: v.optional(v.optional(v.string(), '')),
        schemeId: v.string(),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(PageBeanPriorityWithSequenceSchema),
  putRestApi3PriorityschemeSchemeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/priorityscheme/{schemeId}',
      tags: ['Priority schemes'],
      summary: 'Update priority scheme',
      description:
        'Updates a priority scheme. This includes its details, the lists of priorities and projects in it\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 202,
      successDescription: 'Returned if the request is accepted.',
    })
    .input(
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(UpdatePrioritySchemeResponseBeanSchema),
  deleteRestApi3PriorityschemeSchemeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/priorityscheme/{schemeId}',
      tags: ['Priority schemes'],
      summary: 'Delete priority scheme',
      description:
        'Deletes a priority scheme.\n\nThis operation is only available for priority schemes without any associated projects. Any associated projects must be removed from the priority scheme before this operation can be performed.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        schemeId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  getRestApi3PriorityschemeSchemeIdPriorities: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/priorityscheme/{schemeId}/priorities',
      tags: ['Priority schemes'],
      summary: 'Get priorities by priority scheme',
      description:
        'Returns a [paginated](#pagination) list of priorities by scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        schemeId: v.string(),
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
      }),
    )
    .output(PageBeanPriorityWithSequenceSchema),
  getRestApi3PriorityschemeSchemeIdProjects: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/priorityscheme/{schemeId}/projects',
      tags: ['Priority schemes'],
      summary: 'Get projects by priority scheme',
      description:
        'Returns a [paginated](#pagination) list of projects by scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        schemeId: v.string(),
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        projectId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        query: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(PageBeanProjectSchema),
  getRestApi3Project: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project',
      tags: ['Projects'],
      summary: 'Get all projects',
      description:
        'Returns all projects visible to the user. Deprecated, use [ Get projects paginated](#api-rest-api-3-project-search-get) that supports search and pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has *Browse Projects* or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        expand: v.optional(v.string()),
        recent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
      }),
    )
    .output(v.array(ProjectSchema)),
  postRestApi3Project: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/project',
      tags: ['Projects'],
      summary: 'Create project',
      description:
        'Creates a project based on a project type template, as shown in the following table:\n\n| Project Type Key | Project Template Key |  \n|--|--|  \n| `business` | `com.atlassian.jira-core-project-templates:jira-core-simplified-content-management`, `com.atlassian.jira-core-project-templates:jira-core-simplified-document-approval`, `com.atlassian.jira-core-project-templates:jira-core-simplified-lead-tracking`, `com.atlassian.jira-core-project-templates:jira-core-simplified-process-control`, `com.atlassian.jira-core-project-templates:jira-core-simplified-procurement`, `com.atlassian.jira-core-project-templates:jira-core-simplified-project-management`, `com.atlassian.jira-core-project-templates:jira-core-simplified-recruitment`, `com.atlassian.jira-core-project-templates:jira-core-simplified-task-tracking` |  \n| `service_desk` | `com.atlassian.servicedesk:simplified-it-service-management`, `com.atlassian.servicedesk:simplified-external-service-desk`, `com.atlassian.servicedesk:simplified-hr-service-desk`, `com.atlassian.servicedesk:simplified-facilities-service-desk`, `com.atlassian.servicedesk:simplified-legal-service-desk`, `com.atlassian.servicedesk:simplified-analytics-service-desk`, `com.atlassian.servicedesk:simplified-marketing-service-desk`, `com.atlassian.servicedesk:simplified-design-service-desk`, `com.atlassian.servicedesk:simplified-sales-service-desk`, `com.atlassian.servicedesk:simplified-finance-service-desk`, `com.atlassian.servicedesk:company-managed-blank-service-project`, `com.atlassian.servicedesk:company-managed-general-service-project`, `com.atlassian.servicedesk:team-managed-general-service-project`, `com.atlassian.servicedesk:next-gen-it-service-desk`, `com.atlassian.servicedesk:next-gen-hr-service-desk`, `com.atlassian.servicedesk:next-gen-legal-service-desk`, `com.atlassian.servicedesk:next-gen-marketing-service-desk`, `com.atlassian.servicedesk:next-gen-facilities-service-desk`, `com.atlassian.servicedesk:next-gen-analytics-service-desk`, `com.atlassian.servicedesk:next-gen-finance-service-desk`, `com.atlassian.servicedesk:next-gen-design-service-desk`, `com.atlassian.servicedesk:next-gen-sales-service-desk` |  \n| `software` | `com.pyxis.greenhopper.jira:gh-simplified-agility-kanban`, `com.pyxis.greenhopper.jira:gh-simplified-agility-scrum`, `com.pyxis.greenhopper.jira:gh-simplified-basic`, `com.pyxis.greenhopper.jira:gh-simplified-kanban-classic`, `com.pyxis.greenhopper.jira:gh-simplified-scrum-classic` |  \n| `customer_service` | `com.atlassian.jcs:customer-service-management` |  \nThe project types are available according to the installed Jira features as follows:\n\n *  Jira Core, the default, enables `business` projects.\n *  Jira Service Management enables `service_desk` projects.\n *  Jira Software enables `software` projects.\n *  Jira Customer Service enables `customer_service` projects.\n\nTo determine which features are installed, go to **Jira settings** > **Apps** > **Manage apps** and review the System Apps list. To add Jira Software or Jira Service Management into a JIRA instance, use **Jira settings** > **Apps** > **Finding new apps**. For more information, see [ Managing add-ons](https://confluence.atlassian.com/x/S31NLg).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the project is created.',
    })
    .input(CreateProjectDetailsSchema)
    .output(ProjectIdentifiersSchema),
  postRestApi3ProjectTemplate: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/project-template',
      tags: ['Project templates'],
      summary: 'Create custom project',
      description:
        'Creates a project based on a custom template provided in the request.\n\nThe request body should contain the project details and the capabilities that comprise the project:\n\n *  `details` \\- represents the project details settings\n *  `template` \\- represents a list of capabilities responsible for creating specific parts of a project\n\nA capability is defined as a unit of configuration for the project you want to create.\n\nThis operation is:\n\n *  [asynchronous](#async). Follow the `Location` link in the response header to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n***Note: This API is only supported for Jira Enterprise edition.***\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
    })
    .input(ProjectCustomTemplateCreateRequestDTOSchema),
  putRestApi3ProjectTemplateEditTemplate: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/project-template/edit-template',
      tags: ['Project templates'],
      summary: 'Edit a custom project template',
      description:
        'Edit custom template\n\nThis API endpoint allows you to edit an existing customised template.\n\n***Note: Custom Templates are only supported for Jira Enterprise edition.***',
      successDescription: '200 response',
    })
    .input(EditTemplateRequestSchema)
    .output(v.any()),
  getRestApi3ProjectTemplateLiveTemplate: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project-template/live-template',
      tags: ['Project templates'],
      summary: 'Gets a custom project template',
      description:
        'Get custom template\n\nThis API endpoint allows you to get a live custom project template details by either templateKey or projectId\n\n***Note: Custom Templates are only supported for Jira Enterprise edition.***',
      successDescription: '200 response',
    })
    .input(v.object({ projectId: v.optional(v.string()), templateKey: v.optional(v.string()) }))
    .output(ProjectTemplateModelSchema),
  deleteRestApi3ProjectTemplateRemoveTemplate: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/project-template/remove-template',
      tags: ['Project templates'],
      summary: 'Deletes a custom project template',
      description:
        'Remove custom template\n\nThis API endpoint allows you to remove a specified customised template\n\n***Note: Custom Templates are only supported for Jira Enterprise edition.***',
      successDescription: '200 response',
    })
    .input(v.object({ templateKey: v.string() }))
    .output(v.any()),
  postRestApi3ProjectTemplateSaveTemplate: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/project-template/save-template',
      tags: ['Project templates'],
      summary: 'Save a custom project template',
      description:
        'Save custom template\n\nThis API endpoint allows you to save a customised template\n\n***Note: Custom Templates are only supported for Jira Enterprise edition.***',
      successDescription: '200 response',
    })
    .input(SaveTemplateRequestSchema)
    .output(SaveTemplateResponseSchema),
  getRestApi3ProjectRecent: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/recent',
      tags: ['Projects'],
      summary: 'Get recent projects',
      description:
        'Returns a list of up to 20 projects recently viewed by the user that are still visible to the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has one of:\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        expand: v.optional(v.string()),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringListSchema),
          ),
        ),
      }),
    )
    .output(v.array(ProjectSchema)),
  getRestApi3ProjectSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/search',
      tags: ['Projects'],
      summary: 'Get projects paginated',
      description:
        'Returns a [paginated](#pagination) list of projects visible to the user.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Projects are returned only where the user has one of:\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        orderBy: v.optional(
          v.optional(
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
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        query: v.optional(v.string()),
        typeKey: v.optional(v.string()),
        categoryId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        action: v.optional(v.optional(v.picklist(['view', 'browse', 'edit', 'create']), 'view')),
        expand: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.picklist(['live', 'archived', 'deleted']), 'live')),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringListSchema),
          ),
        ),
        propertyQuery: v.optional(v.string()),
        nullsLast: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'EXPERIMENTAL. Sort projects without a last issue update last when ordering by lastIssueUpdatedTime. Ignored for other orderBy fields. Requires expand=insight.',
            ),
          ),
        ),
      }),
    )
    .output(PageBeanProjectSchema),
  getRestApi3ProjectType: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/type',
      tags: ['Project types'],
      summary: 'Get all project types',
      description:
        'Returns all [project types](https://confluence.atlassian.com/x/Var1Nw), whether or not the instance has a valid license for each type.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(ProjectTypeSchema)),
  getRestApi3ProjectTypeAccessible: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/type/accessible',
      tags: ['Project types'],
      summary: 'Get licensed project types',
      description:
        'Returns all [project types](https://confluence.atlassian.com/x/Var1Nw) with a valid license.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(ProjectTypeSchema)),
  getRestApi3ProjectTypeProjectTypeKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/type/{projectTypeKey}',
      tags: ['Project types'],
      summary: 'Get project type by key',
      description:
        'Returns a [project type](https://confluence.atlassian.com/x/Var1Nw).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectTypeKey: v.picklist(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    )
    .output(ProjectTypeSchema),
  getRestApi3ProjectTypeProjectTypeKeyAccessible: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/type/{projectTypeKey}/accessible',
      tags: ['Project types'],
      summary: 'Get accessible project type by key',
      description:
        'Returns a [project type](https://confluence.atlassian.com/x/Var1Nw) if it is accessible to the user.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectTypeKey: v.picklist(['software', 'service_desk', 'business', 'product_discovery']),
      }),
    )
    .output(ProjectTypeSchema),
  getRestApi3ProjectProjectIdOrKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}',
      tags: ['Projects'],
      summary: 'Get project',
      description:
        'Returns the [project details](https://confluence.atlassian.com/x/ahLpNw) for a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        expand: v.optional(v.string()),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
      }),
    )
    .output(ProjectSchema),
  putRestApi3ProjectProjectIdOrKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/project/{projectIdOrKey}',
      tags: ['Projects'],
      summary: 'Update project',
      description:
        'Updates the [project details](https://confluence.atlassian.com/x/ahLpNw) of a project.\n\nAll parameters are optional in the body of the request. Schemes will only be updated if they are included in the request, any omitted schemes will be left unchanged.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). is only needed when changing the schemes or project key. Otherwise you will only need *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg)',
      successDescription: 'Returned if the project is updated.',
    })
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
    .output(ProjectSchema),
  deleteRestApi3ProjectProjectIdOrKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/project/{projectIdOrKey}',
      tags: ['Projects'],
      summary: 'Delete project',
      description:
        "Deletes a project.\n\nYou can't delete a project if it's archived. To delete an archived project, restore the project and then delete it. To restore a project, use the Jira UI.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successStatus: 204,
      successDescription: 'Returned if the project is deleted.',
    })
    .input(
      v.object({
        projectIdOrKey: v.pipe(v.string(), v.metadata({ examples: ['10001'] })),
        enableUndo: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  postRestApi3ProjectProjectIdOrKeyArchive: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/project/{projectIdOrKey}/archive',
      tags: ['Projects'],
      summary: 'Archive project',
      description:
        "Archives a project. You can't delete a project if it's archived. To delete an archived project, restore the project and then delete it. To restore a project, use the Jira UI.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.any()),
  putRestApi3ProjectProjectIdOrKeyAvatar: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/project/{projectIdOrKey}/avatar',
      tags: ['Project avatars'],
      summary: 'Set project avatar',
      description:
        'Sets the avatar displayed for a project.\n\nUse [Load project avatar](#api-rest-api-3-project-projectIdOrKey-avatar2-post) to store avatars against the project, before using this operation to set the displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  deleteRestApi3ProjectProjectIdOrKeyAvatarId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/project/{projectIdOrKey}/avatar/{id}',
      tags: ['Project avatars'],
      summary: 'Delete project avatar',
      description:
        'Deletes a custom avatar from a project. Note that system avatars cannot be deleted.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postRestApi3ProjectProjectIdOrKeyAvatar2: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/project/{projectIdOrKey}/avatar2',
      tags: ['Project avatars'],
      summary: 'Load project avatar',
      description:
        "Loads an avatar for a project.\n\nSpecify the avatar's local file location in the body of the request. Also, include the following headers:\n\n *  `X-Atlassian-Token: no-check` To prevent XSRF protection blocking the request, for more information see [Special Headers](#special-request-headers).\n *  `Content-Type: image/image type` Valid image types are JPEG, GIF, or PNG.\n\nFor example:  \n`curl --request POST `\n\n`--user email@example.com:<api_token> `\n\n`--header 'X-Atlassian-Token: no-check' `\n\n`--header 'Content-Type: image/< image_type>' `\n\n`--data-binary \"<@/path/to/file/with/your/avatar>\" `\n\n`--url 'https://your-domain.atlassian.net/rest/api/3/project/{projectIdOrKey}/avatar2'`\n\nThe avatar is cropped to a square. If no crop parameters are specified, the square originates at the top left of the image. The length of the square's sides is set to the smaller of the height or width of the image.\n\nThe cropped image is then used to create avatars of 16x16, 24x24, 32x32, and 48x48 in size.\n\nAfter creating the avatar use [Set project avatar](#api-rest-api-3-project-projectIdOrKey-avatar-put) to set it as the project's displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).",
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        x: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        y: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(AvatarSchema),
  getRestApi3ProjectProjectIdOrKeyAvatars: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/avatars',
      tags: ['Project avatars'],
      summary: 'Get all project avatars',
      description:
        'Returns all project avatars, grouped by system and custom avatars.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(ProjectAvatarsSchema),
  getRestApi3ProjectProjectIdOrKeyClassificationConfig: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/classification-config',
      tags: ['Project classification levels'],
      summary: 'Get the classification configuration for a project',
      description:
        "Returns the consolidated classification configuration for a project's admin settings page.\n\nThis includes permitted classification levels (with status), the project's default classification level, the organization's default classification level, and the container override setting.\n\n**[Permissions](#permissions) required:** any **one** of the following is sufficient.\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.any()),
  getRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/classification-level/default',
      tags: ['Project classification levels'],
      summary: 'Get the default data classification level of a project',
      description:
        'Returns the default data classification for a project.\n\n**[Permissions](#permissions) required:** any **one** of the following is sufficient.\n\n *  *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.any()),
  putRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/project/{projectIdOrKey}/classification-level/default',
      tags: ['Project classification levels'],
      summary: 'Update the default data classification level of a project',
      description:
        'Updates the default data classification level for a project.\n\n**[Permissions](#permissions) required:** any **one** of the following is sufficient.\n\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the project classification.')),
      }),
    )
    .output(v.any()),
  deleteRestApi3ProjectProjectIdOrKeyClassificationLevelDefault: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/project/{projectIdOrKey}/classification-level/default',
      tags: ['Project classification levels'],
      summary: 'Remove the default data classification level from a project',
      description:
        'Remove the default data classification level for a project.\n\n**[Permissions](#permissions) required:** any **one** of the following is sufficient.\n\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.\n *  *Administer jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.any()),
  getRestApi3ProjectProjectIdOrKeyComponent: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/component',
      tags: ['Project components'],
      summary: 'Get project components paginated',
      description:
        'Returns a [paginated](#pagination) list of all components in a project. See the [Get project components](#api-rest-api-3-project-projectIdOrKey-components-get) resource if you want to get a full list of versions without pagination.\n\nIf your project uses Compass components, this API will return a list of Compass components that are linked to issues in that project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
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
        componentSource: v.optional(v.optional(v.picklist(['jira', 'compass', 'auto']), 'jira')),
        query: v.optional(v.string()),
      }),
    )
    .output(PageBeanComponentWithIssueCountSchema),
  getRestApi3ProjectProjectIdOrKeyComponents: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/components',
      tags: ['Project components'],
      summary: 'Get project components',
      description:
        'Returns all components in a project. See the [Get project components paginated](#api-rest-api-3-project-projectIdOrKey-component-get) resource if you want to get a full list of components with pagination.\n\nIf your project uses Compass components, this API will return a paginated list of Compass components that are linked to issues in that project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        componentSource: v.optional(v.optional(v.picklist(['jira', 'compass', 'auto']), 'jira')),
      }),
    )
    .output(v.array(ProjectComponentSchema)),
  postRestApi3ProjectProjectIdOrKeyDelete: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/project/{projectIdOrKey}/delete',
      tags: ['Projects'],
      summary: 'Delete project asynchronously',
      description:
        'Deletes a project asynchronously.\n\nThis operation is:\n\n *  transactional, that is, if part of the delete fails the project is not deleted.\n *  [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
    })
    .input(v.object({ projectIdOrKey: v.string() })),
  getRestApi3ProjectProjectIdOrKeyFeatures: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/features',
      tags: ['Project features'],
      summary: 'Get project features',
      description: 'Returns the list of features for a project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(ContainerForProjectFeaturesSchema),
  putRestApi3ProjectProjectIdOrKeyFeaturesFeatureKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/project/{projectIdOrKey}/features/{featureKey}',
      tags: ['Project features'],
      summary: 'Set project feature state',
      description: 'Sets the state of a project feature.',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(ContainerForProjectFeaturesSchema),
  getRestApi3ProjectProjectIdOrKeyProperties: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/properties',
      tags: ['Project properties'],
      summary: 'Get project property keys',
      description:
        'Returns all [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) keys for the project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(PropertyKeysSchema),
  getRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/properties/{propertyKey}',
      tags: ['Project properties'],
      summary: 'Get project property',
      description:
        'Returns the value of a [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the property.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema),
  putRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/project/{projectIdOrKey}/properties/{propertyKey}',
      tags: ['Project properties'],
      summary: 'Set project property',
      description:
        'Sets the value of the [project property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties). You can use project properties to store custom data against the project.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project in which the property is created.',
      successDescription: 'Returned if the project property is updated.',
    })
    .input(v.object({ projectIdOrKey: v.string(), propertyKey: v.string() }))
    .output(v.any()),
  deleteRestApi3ProjectProjectIdOrKeyPropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/project/{projectIdOrKey}/properties/{propertyKey}',
      tags: ['Project properties'],
      summary: 'Delete project property',
      description:
        'Deletes the [property](https://developer.atlassian.com/cloud/jira/platform/storing-data-without-a-database/#a-id-jira-entity-properties-a-jira-entity-properties) from a project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the property.',
      successStatus: 204,
      successDescription: 'Returned if the project property is deleted.',
    })
    .input(v.object({ projectIdOrKey: v.string(), propertyKey: v.string() })),
  postRestApi3ProjectProjectIdOrKeyRestore: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/project/{projectIdOrKey}/restore',
      tags: ['Projects'],
      summary: 'Restore deleted or archived project',
      description:
        'Restores a project that has been archived or placed in the Jira recycle bin.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg)for Company managed projects.\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project for Team managed projects.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(ProjectSchema),
  getRestApi3ProjectProjectIdOrKeyRole: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/role',
      tags: ['Project roles'],
      summary: 'Get project roles for project',
      description:
        'Returns a list of [project roles](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-roles/) for the project returning the name and self URL for each role.\n\nNote that all project roles are shared with all projects in Jira Cloud. See [Get all project roles](#api-rest-api-3-role-get) for more information.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for any project on the site or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.record(v.string(), v.pipe(v.string(), v.url()))),
  getRestApi3ProjectProjectIdOrKeyRoleId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/role/{id}',
      tags: ['Project roles'],
      summary: 'Get project role for project',
      description:
        "Returns a project role's details and actors associated with the project. The list of actors is sorted by display name.\n\nTo check whether a user belongs to a role based on their group memberships, use [Get user](#api-rest-api-3-user-get) with the `groups` expand parameter selected. Then check whether the user keys and groups match with the actors returned for the project.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        excludeInactiveUsers: v.optional(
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
    .output(ProjectRoleSchema),
  postRestApi3ProjectProjectIdOrKeyRoleId: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/project/{projectIdOrKey}/role/{id}',
      tags: ['Project role actors'],
      summary: 'Add actors to project role',
      description:
        'Adds actors to a project role for the project.\n\nTo replace all actors for the project, use [Set actors for project role](#api-rest-api-3-project-projectIdOrKey-role-id-put).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription:
        'Returned if the request is successful. The complete list of actors for the project is returned.\n\nFor example, the cURL request above adds a group, *jira-developers*. For the response below to be returned as a result of that request, the user *Mia Krystof* would have previously been added as a `user` actor for this project.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(ProjectRoleSchema),
  putRestApi3ProjectProjectIdOrKeyRoleId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/project/{projectIdOrKey}/role/{id}',
      tags: ['Project role actors'],
      summary: 'Set actors for project role',
      description:
        'Sets the actors for a project role for a project, replacing all existing actors.\n\nTo add actors to the project without overwriting the existing list, use [Add actors to project role](#api-rest-api-3-project-projectIdOrKey-role-id-post).\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription:
        'Returned if the request is successful. The complete list of actors for the project is returned.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(ProjectRoleSchema),
  deleteRestApi3ProjectProjectIdOrKeyRoleId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/project/{projectIdOrKey}/role/{id}',
      tags: ['Project role actors'],
      summary: 'Delete actors from project role',
      description:
        'Deletes actors from a project role for the project.\n\nTo remove default actors from the project role, use [Delete default actors from project role](#api-rest-api-3-role-id-actors-delete).\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project or *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    ),
  getRestApi3ProjectProjectIdOrKeyRoledetails: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/roledetails',
      tags: ['Project roles'],
      summary: 'Get project role details',
      description:
        'Returns all [project roles](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-roles/) and the details for each role. Note that the list of project roles is common to all projects.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        currentMember: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        excludeConnectAddons: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        excludeOtherServiceRoles: v.optional(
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
    .output(v.array(ProjectRoleDetailsSchema)),
  getRestApi3ProjectProjectIdOrKeyStatuses: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/statuses',
      tags: ['Projects'],
      summary: 'Get all statuses for project',
      description:
        'Returns the valid statuses for a project. The statuses are grouped by issue type, as each project has a set of valid issue types and each issue type has a set of valid statuses.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string() }))
    .output(v.array(IssueTypeWithStatusSchema)),
  getRestApi3ProjectProjectIdOrKeyVersion: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/version',
      tags: ['Project versions'],
      summary: 'Get project versions paginated',
      description:
        'Returns a [paginated](#pagination) list of all versions in a project. See the [Get project versions](#api-rest-api-3-project-projectIdOrKey-versions-get) resource if you want to get a full list of versions without pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectIdOrKey: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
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
    .output(PageBeanVersionSchema),
  getRestApi3ProjectProjectIdOrKeyVersions: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectIdOrKey}/versions',
      tags: ['Project versions'],
      summary: 'Get project versions',
      description:
        'Returns all versions in a project. The response is not paginated. Use [Get project versions paginated](#api-rest-api-3-project-projectIdOrKey-version-get) if you want to get the versions in a project with pagination.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectIdOrKey: v.string(), expand: v.optional(v.string()) }))
    .output(v.array(VersionSchema)),
  getRestApi3ProjectProjectIdEmail: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectId}/email',
      tags: ['Project email'],
      summary: "Get project's sender email",
      description:
        "Returns the [project's sender email address](https://confluence.atlassian.com/x/dolKLg).\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectEmailAddressSchema),
  putRestApi3ProjectProjectIdEmail: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/project/{projectId}/email',
      tags: ['Project email'],
      summary: "Set project's sender email",
      description:
        "Sets the [project's sender email address](https://confluence.atlassian.com/x/dolKLg).\n\nIf `emailAddress` is an empty string, the default email address is restored.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)",
      successStatus: 204,
      successDescription: "Returned if the project's sender email address is successfully set.",
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  getRestApi3ProjectProjectIdHierarchy: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectId}/hierarchy',
      tags: ['Projects'],
      summary: 'Get project issue type hierarchy',
      description:
        'Get the issue type hierarchy for a next-gen project.\n\nThe issue type hierarchy for a project consists of:\n\n *  *Epic* at level 1 (optional).\n *  One or more issue types at level 0 such as *Story*, *Task*, or *Bug*. Where the issue type *Epic* is defined, these issue types are used to break down the content of an epic.\n *  *Subtask* at level -1 (optional). This issue type enables level 0 issue types to be broken down into components. Issues based on a level -1 issue type must have a parent issue.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectIssueTypeHierarchySchema),
  getRestApi3ProjectProjectKeyOrIdIssuesecuritylevelscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectKeyOrId}/issuesecuritylevelscheme',
      tags: ['Project permission schemes'],
      summary: 'Get project issue security scheme',
      description:
        'Returns the [issue security scheme](https://confluence.atlassian.com/x/J4lKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or the *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectKeyOrId: v.string() }))
    .output(SecuritySchemeSchema),
  getRestApi3ProjectProjectKeyOrIdNotificationscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectKeyOrId}/notificationscheme',
      tags: ['Projects'],
      summary: 'Get project notification scheme',
      description:
        'Gets a [notification scheme](https://confluence.atlassian.com/x/8YdKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectKeyOrId: v.string(), expand: v.optional(v.string()) }))
    .output(NotificationSchemeSchema),
  getRestApi3ProjectProjectKeyOrIdPermissionscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectKeyOrId}/permissionscheme',
      tags: ['Project permission schemes'],
      summary: 'Get assigned permission scheme',
      description:
        'Gets the [permission scheme](https://confluence.atlassian.com/x/yodKLg) associated with the project.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectKeyOrId: v.string(), expand: v.optional(v.string()) }))
    .output(PermissionSchemeSchema),
  putRestApi3ProjectProjectKeyOrIdPermissionscheme: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/project/{projectKeyOrId}/permissionscheme',
      tags: ['Project permission schemes'],
      summary: 'Assign permission scheme',
      description:
        'Assigns a permission scheme with a project. See [Managing project permissions](https://confluence.atlassian.com/x/yodKLg) for more information about permission schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg)',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(PermissionSchemeSchema),
  getRestApi3ProjectProjectKeyOrIdSecuritylevel: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/project/{projectKeyOrId}/securitylevel',
      tags: ['Project permission schemes'],
      summary: 'Get project issue security levels',
      description:
        'Returns all [issue security](https://confluence.atlassian.com/x/J4lKLg) levels for the project that the user has access to.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [global permission](https://confluence.atlassian.com/x/x4dKLg) for the project, however, issue security levels are only returned for authenticated user with *Set Issue Security* [global permission](https://confluence.atlassian.com/x/x4dKLg) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ projectKeyOrId: v.string() }))
    .output(ProjectIssueSecurityLevelsSchema),
  getRestApi3ProjectCategory: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/projectCategory',
      tags: ['Project categories'],
      summary: 'Get all project categories',
      description:
        'Returns all project categories.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(ProjectCategorySchema)),
  postRestApi3ProjectCategory: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/projectCategory',
      tags: ['Project categories'],
      summary: 'Create project category',
      description:
        'Creates a project category.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(ProjectCategorySchema)
    .output(ProjectCategorySchema),
  getRestApi3ProjectCategoryId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/projectCategory/{id}',
      tags: ['Project categories'],
      summary: 'Get project category by ID',
      description:
        'Returns a project category.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectCategorySchema),
  putRestApi3ProjectCategoryId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/projectCategory/{id}',
      tags: ['Project categories'],
      summary: 'Update project category',
      description:
        'Updates a project category.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(UpdatedProjectCategorySchema),
  deleteRestApi3ProjectCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/projectCategory/{id}',
      tags: ['Project categories'],
      summary: 'Delete project category',
      description:
        'Deletes a project category.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getRestApi3ProjectsFields: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/projects/fields',
      tags: ['Issue fields'],
      summary: 'Get fields for projects',
      description:
        'Returns a [paginated](#pagination) list of fields for the requested projects and work types.\n\nOnly fields that are available for the specified combination of projects and work types are returned. This endpoint allows filtering to specific fields if field IDs are provided.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              '0',
            ),
            v.description(
              'The index of the first item to return in a page of results (page offset).',
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '50',
            ),
            v.description('The maximum number of items to return per page.'),
            v.metadata({ default: 50 }),
          ),
        ),
        projectId: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The IDs of projects to return fields for.'),
              ),
            ),
          ),
          v.description('The IDs of projects to return fields for.'),
          v.metadata({ examples: [[10000, 10001]] }),
        ),
        workTypeId: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The IDs of work types (issue types) to return fields for.'),
              ),
            ),
          ),
          v.description('The IDs of work types (issue types) to return fields for.'),
          v.metadata({ examples: [[10000, 10001]] }),
        ),
        fieldId: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.description(
                    'The IDs of fields to return. If not provided, all fields are returned.',
                  ),
                  v.metadata({ examples: ['["summary","description"]'] }),
                ),
              ),
            ),
            v.description('The IDs of fields to return. If not provided, all fields are returned.'),
            v.metadata({ examples: [['summary', 'description']] }),
          ),
        ),
      }),
    )
    .output(PageBean2ProjectFieldBeanSchema),
  getRestApi3ProjectvalidateKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/projectvalidate/key',
      tags: ['Project key and name validation'],
      summary: 'Validate project key',
      description:
        'Validates a project key by confirming the key is a valid string and not in use.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ key: v.optional(v.pipe(v.string(), v.metadata({ examples: ['HSP'] }))) }))
    .output(ErrorCollectionSchema),
  getRestApi3ProjectvalidateValidProjectKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/projectvalidate/validProjectKey',
      tags: ['Project key and name validation'],
      summary: 'Get valid project key',
      description:
        'Validates a project key and, if the key is invalid or in use, generates a valid random string for the project key.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ key: v.optional(v.pipe(v.string(), v.metadata({ examples: ['HSP'] }))) }))
    .output(v.string()),
  getRestApi3ProjectvalidateValidProjectName: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/projectvalidate/validProjectName',
      tags: ['Project key and name validation'],
      summary: 'Get valid project name',
      description:
        "Checks that a project name isn't in use. If the name isn't in use, the passed string is returned. If the name is in use, this operation attempts to generate a valid project name based on the one supplied, usually by adding a sequence number. If a valid project name cannot be generated, a 404 response is returned.\n\n**[Permissions](#permissions) required:** None.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ name: v.string() }))
    .output(v.string()),
  postRestApi3Redact: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/redact',
      tags: ['Issue redaction'],
      summary: 'Redact',
      description:
        'Submit a job to redact issue field data. This will trigger the redaction of the data in the specified fields asynchronously.\n\nThe redaction status can be polled using the job id.',
      successStatus: 202,
      successDescription:
        'Returned if the job submission is successful. The response contains the job id.',
    })
    .input(BulkRedactionRequestSchema)
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  getRestApi3RedactStatusJobId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/redact/status/{jobId}',
      tags: ['Issue redaction'],
      summary: 'Get redaction status',
      description:
        'Retrieves the current status of a redaction job ID.\n\nThe jobStatus will be one of the following:\n\n *  IN\\_PROGRESS - The redaction job is currently in progress\n *  COMPLETED - The redaction job has completed successfully.\n *  PENDING - The redaction job has not started yet',
      successDescription: 'Returned if the job status is successfully retrieved.',
    })
    .input(v.object({ jobId: v.string() }))
    .output(RedactionJobStatusResponseSchema),
  getRestApi3Resolution: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/resolution',
      tags: ['Issue resolutions'],
      summary: 'Get resolutions',
      description:
        'Returns a list of all issue resolution values.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(ResolutionSchema)),
  postRestApi3Resolution: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/resolution',
      tags: ['Issue resolutions'],
      summary: 'Create resolution',
      description:
        'Creates an issue resolution.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(CreateResolutionDetailsSchema)
    .output(ResolutionIdSchema),
  putRestApi3ResolutionDefault: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/resolution/default',
      tags: ['Issue resolutions'],
      summary: 'Set default resolution',
      description:
        'Sets default issue resolution.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(SetDefaultResolutionRequestSchema)
    .output(v.any()),
  putRestApi3ResolutionMove: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/resolution/move',
      tags: ['Issue resolutions'],
      summary: 'Move resolutions',
      description:
        'Changes the order of issue resolutions.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(ReorderIssueResolutionsRequestSchema)
    .output(v.any()),
  getRestApi3ResolutionSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/resolution/search',
      tags: ['Issue resolutions'],
      summary: 'Search resolutions',
      description:
        'Returns a [paginated](#pagination) list of resolutions. The list can contain all resolutions or a subset determined by any combination of these criteria:\n\n *  a list of resolutions IDs.\n *  whether the field configuration is a default. This returns resolutions from company-managed (classic) projects only, as there is no concept of default resolutions in team-managed projects.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(v.optional(v.string(), '0')),
        maxResults: v.optional(v.optional(v.string(), '50')),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
          ),
        ),
        onlyDefault: v.optional(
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
    .output(PageBeanResolutionJsonBeanSchema),
  getRestApi3ResolutionId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/resolution/{id}',
      tags: ['Issue resolutions'],
      summary: 'Get resolution',
      description:
        'Returns an issue resolution value.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(ResolutionSchema),
  putRestApi3ResolutionId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/resolution/{id}',
      tags: ['Issue resolutions'],
      summary: 'Update resolution',
      description:
        'Updates an issue resolution.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  deleteRestApi3ResolutionId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/resolution/{id}',
      tags: ['Issue resolutions'],
      summary: 'Delete resolution',
      description:
        'Deletes an issue resolution.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain subsequent updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
    })
    .input(v.object({ id: v.string(), replaceWith: v.optional(v.string(), '') })),
  getRestApi3Role: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/role',
      tags: ['Project roles'],
      summary: 'Get all project roles',
      description:
        "Gets a list of all project roles, complete with project role details and default actors.\n\n### About project roles ###\n\n[Project roles](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-roles/) are a flexible way to to associate users and groups with projects. In Jira Cloud, the list of project roles is shared globally with all projects, but each project can have a different set of actors associated with it (unlike groups, which have the same membership throughout all Jira applications).\n\nProject roles are used in [permission schemes](#api-rest-api-3-permissionscheme-get), [email notification schemes](#api-rest-api-3-notificationscheme-get), [issue security levels](#api-rest-api-3-issuesecurityschemes-get), [comment visibility](#api-rest-api-3-comment-list-post), and workflow conditions.\n\n#### Members and actors ####\n\nIn the Jira REST API, a member of a project role is called an *actor*. An *actor* is a group or user associated with a project role.\n\nActors may be set as [default members](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-roles/#Specifying-'default-members'-for-a-project-role) of the project role or set at the project level:\n\n *  Default actors: Users and groups that are assigned to the project role for all newly created projects. The default actors can be removed at the project level later if desired.\n *  Actors: Users and groups that are associated with a project role for a project, which may differ from the default actors. This enables you to assign a user to different roles in different projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(ProjectRoleSchema)),
  postRestApi3Role: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/role',
      tags: ['Project roles'],
      summary: 'Create project role',
      description:
        'Creates a new project role with no [default actors](#api-rest-api-3-resolution-get). You can use the [Add default actors to project role](#api-rest-api-3-role-id-actors-post) operation to add default actors to the project role after creating it.\n\n*Note that although a new project role is available to all projects upon creation, any default actors that are associated with the project role are not added to projects that existed prior to the role being created.*<\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(CreateUpdateRoleRequestBeanSchema)
    .output(ProjectRoleSchema),
  getRestApi3RoleId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/role/{id}',
      tags: ['Project roles'],
      summary: 'Get project role by ID',
      description:
        'Gets the project role details and the default actors associated with the role. The list of default actors is sorted by display name.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectRoleSchema),
  postRestApi3RoleId: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/role/{id}',
      tags: ['Project roles'],
      summary: 'Partial update project role',
      description:
        "Updates either the project role's name or its description.\n\nYou cannot update both the name and description at the same time using this operation. If you send a request with a name and a description only the name is updated.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(ProjectRoleSchema),
  putRestApi3RoleId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/role/{id}',
      tags: ['Project roles'],
      summary: 'Fully update project role',
      description:
        "Updates the project role's name and description. You must include both a name and a description in the request.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(ProjectRoleSchema),
  deleteRestApi3RoleId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/role/{id}',
      tags: ['Project roles'],
      summary: 'Delete project role',
      description:
        'Deletes a project role. You must specify a replacement project role if you wish to delete a project role that is in use.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        swap: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getRestApi3RoleIdActors: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/role/{id}/actors',
      tags: ['Project role actors'],
      summary: 'Get default actors for project role',
      description:
        'Returns the [default actors](#api-rest-api-3-resolution-get) for the project role.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectRoleSchema),
  postRestApi3RoleIdActors: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/role/{id}/actors',
      tags: ['Project role actors'],
      summary: 'Add default actors to project role',
      description:
        "Adds [default actors](#api-rest-api-3-resolution-get) to a role. You may add groups or users, but you cannot add groups and users in the same request.\n\nChanging a project role's default actors does not affect project role members for projects already created.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(ProjectRoleSchema),
  deleteRestApi3RoleIdActors: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/role/{id}/actors',
      tags: ['Project role actors'],
      summary: 'Delete default actors from project role',
      description:
        "Deletes the [default actors](#api-rest-api-3-resolution-get) from a project role. You may delete a group or user, but you cannot delete a group and a user in the same request.\n\nChanging a project role's default actors does not affect project role members for projects already created.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(ProjectRoleSchema),
  getRestApi3Screens: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/screens',
      tags: ['Screens'],
      summary: 'Get screens',
      description:
        'Returns a [paginated](#pagination) list of all screens or those specified by one or more screen IDs.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        queryString: v.optional(v.optional(v.string(), '')),
        scope: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['GLOBAL', 'TEMPLATE', 'PROJECT'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id'])),
      }),
    )
    .output(PageBeanScreenSchema),
  postRestApi3Screens: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/screens',
      tags: ['Screens'],
      summary: 'Create screen',
      description:
        'Creates a screen with a default field tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(ScreenDetailsSchema)
    .output(ScreenSchema),
  postRestApi3ScreensAddToDefaultFieldId: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/screens/addToDefault/{fieldId}',
      tags: ['Screens'],
      summary: 'Add field to default screen',
      description:
        'Adds a field to the default tab of the default screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ fieldId: v.string() }))
    .output(v.any()),
  getRestApi3ScreensTabs: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/screens/tabs',
      tags: ['Screen tabs'],
      summary: 'Get bulk screen tabs',
      description:
        'Returns the list of tabs for a bulk of screens.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResult: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    ),
  putRestApi3ScreensScreenId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/screens/{screenId}',
      tags: ['Screens'],
      summary: 'Update screen',
      description:
        'Updates a screen. Only screens used in classic projects can be updated.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(ScreenSchema),
  deleteRestApi3ScreensScreenId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/screens/{screenId}',
      tags: ['Screens'],
      summary: 'Delete screen',
      description:
        'Deletes a screen. A screen cannot be deleted if it is used in a screen scheme, workflow, or workflow draft.\n\nOnly screens used in classic projects can be deleted.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getRestApi3ScreensScreenIdAvailableFields: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/screens/{screenId}/availableFields',
      tags: ['Screens'],
      summary: 'Get available screen fields',
      description:
        'Returns the fields that can be added to a tab on a screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(ScreenableFieldSchema)),
  getRestApi3ScreensScreenIdTabs: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/screens/{screenId}/tabs',
      tags: ['Screen tabs'],
      summary: 'Get all screen tabs',
      description:
        'Returns the list of tabs for a screen.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) when the project key is specified, providing that the screen is associated with the project through a Screen Scheme and Issue Type Screen Scheme.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        projectKey: v.optional(v.string()),
      }),
    )
    .output(v.array(ScreenableTabSchema)),
  postRestApi3ScreensScreenIdTabs: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/screens/{screenId}/tabs',
      tags: ['Screen tabs'],
      summary: 'Create screen tab',
      description:
        'Creates a tab for a screen.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(ScreenableTabSchema),
  putRestApi3ScreensScreenIdTabsTabId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/screens/{screenId}/tabs/{tabId}',
      tags: ['Screen tabs'],
      summary: 'Update screen tab',
      description:
        'Updates the name of a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(ScreenableTabSchema),
  deleteRestApi3ScreensScreenIdTabsTabId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/screens/{screenId}/tabs/{tabId}',
      tags: ['Screen tabs'],
      summary: 'Delete screen tab',
      description:
        'Deletes a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getRestApi3ScreensScreenIdTabsTabIdFields: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/screens/{screenId}/tabs/{tabId}/fields',
      tags: ['Screen tab fields'],
      summary: 'Get all screen tab fields',
      description:
        'Returns all fields for a screen tab.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  *Administer projects* [project permission](https://confluence.atlassian.com/x/yodKLg) when the project key is specified, providing that the screen is associated with the project through a Screen Scheme and Issue Type Screen Scheme.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        projectKey: v.optional(v.string()),
      }),
    )
    .output(v.array(ScreenableFieldSchema)),
  postRestApi3ScreensScreenIdTabsTabIdFields: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/screens/{screenId}/tabs/{tabId}/fields',
      tags: ['Screen tab fields'],
      summary: 'Add screen tab field',
      description:
        'Adds a field to a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        skipFieldAssociation: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Whether to skip associating the added field with projects linked to this screen. By default, adding a field to a screen tab also updates the field configuration of associated projects, making the field visible in issue experiences. When set to true, the field is added to the screen tab only and will not be visible in experiences such as issue view for associated projects unless the field association is updated separately.',
            ),
          ),
        ),
        fieldId: v.pipe(v.string(), v.description('The ID of the field to add.')),
      }),
    )
    .output(ScreenableFieldSchema),
  deleteRestApi3ScreensScreenIdTabsTabIdFieldsId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/screens/{screenId}/tabs/{tabId}/fields/{id}',
      tags: ['Screen tab fields'],
      summary: 'Remove screen tab field',
      description:
        'Removes a field from a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.string(),
      }),
    ),
  postRestApi3ScreensScreenIdTabsTabIdFieldsIdMove: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/screens/{screenId}/tabs/{tabId}/fields/{id}/move',
      tags: ['Screen tab fields'],
      summary: 'Move screen tab field',
      description:
        'Moves a screen tab field.\n\nIf `after` and `position` are provided in the request, `position` is ignored.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(v.any()),
  postRestApi3ScreensScreenIdTabsTabIdMovePos: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/screens/{screenId}/tabs/{tabId}/move/{pos}',
      tags: ['Screen tabs'],
      summary: 'Move screen tab',
      description:
        'Moves a screen tab.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        screenId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tabId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        pos: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.any()),
  getRestApi3Screenscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/screenscheme',
      tags: ['Screen schemes'],
      summary: 'Get screen schemes',
      description:
        'Returns a [paginated](#pagination) list of screen schemes.\n\nOnly screen schemes used in classic projects are returned.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        expand: v.optional(v.optional(v.string(), '')),
        queryString: v.optional(v.optional(v.string(), '')),
        orderBy: v.optional(v.picklist(['name', '-name', '+name', 'id', '-id', '+id'])),
      }),
    )
    .output(PageBeanScreenSchemeSchema),
  postRestApi3Screenscheme: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/screenscheme',
      tags: ['Screen schemes'],
      summary: 'Create screen scheme',
      description:
        'Creates a screen scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(ScreenSchemeDetailsSchema)
    .output(ScreenSchemeIdSchema),
  putRestApi3ScreenschemeScreenSchemeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/screenscheme/{screenSchemeId}',
      tags: ['Screen schemes'],
      summary: 'Update screen scheme',
      description:
        'Updates a screen scheme. Only screen schemes used in classic projects can be updated.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.any()),
  deleteRestApi3ScreenschemeScreenSchemeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/screenscheme/{screenSchemeId}',
      tags: ['Screen schemes'],
      summary: 'Delete screen scheme',
      description:
        'Deletes a screen scheme. A screen scheme cannot be deleted if it is used in an issue type screen scheme.\n\nOnly screens schemes used in classic projects can be deleted.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the screen scheme is deleted.',
    })
    .input(v.object({ screenSchemeId: v.string() })),
  getRestApi3Search: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/search',
      tags: ['Issue search'],
      summary: 'Currently being removed. Search for issues using JQL (GET)',
      description:
        'Endpoint is currently being removed. [More details](https://developer.atlassian.com/changelog/#CHANGE-2046)\n\nSearches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ).\n\nIf the JQL query expression is too large to be encoded as a query parameter, use the [POST](#api-rest-api-3-search-post) version of this resource.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        jql: v.optional(v.pipe(v.string(), v.metadata({ examples: ['project = HSP'] }))),
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        validateQuery: v.optional(
          v.optional(v.picklist(['strict', 'warn', 'none', 'true', 'false']), 'strict'),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '*navigable')),
          ),
        ),
        expand: v.optional(v.string()),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fieldsByKeys: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        failFast: v.optional(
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
    .output(SearchResultsSchema),
  postRestApi3Search: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/search',
      tags: ['Issue search'],
      summary: 'Currently being removed. Search for issues using JQL (POST)',
      description:
        'Endpoint is currently being removed. [More details](https://developer.atlassian.com/changelog/#CHANGE-2046)\n\nSearches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ).\n\nThere is a [GET](#api-rest-api-3-search-get) version of this resource that can be used for smaller JQL query expressions.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(SearchRequestBeanSchema)
    .output(SearchResultsSchema),
  postRestApi3SearchApproximateCount: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/search/approximate-count',
      tags: ['Issue search'],
      summary: 'Count issues using JQL',
      description:
        'Provide an estimated count of the issues that match the [JQL](https://confluence.atlassian.com/x/egORLQ). Recent updates might not be immediately visible in the returned output. This endpoint requires JQL to be bounded.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(JQLCountRequestBeanSchema)
    .output(JQLCountResultsBeanSchema),
  getRestApi3SearchJql: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/search/jql',
      tags: ['Issue search'],
      summary: 'Search for issues using JQL enhanced search (GET)',
      description:
        'Searches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ). Recent updates might not be immediately visible in the returned search results. If you need [read-after-write](https://developer.atlassian.com/cloud/jira/platform/search-and-reconcile/) consistency, you can utilize the `reconcileIssues` parameter to ensure stronger consistency assurances. This operation can be accessed anonymously.\n\nIf the JQL query expression is too large to be encoded as a query parameter, use the [POST](#api-rest-api-3-search-post) version of this resource.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        jql: v.optional(v.pipe(v.string(), v.metadata({ examples: ['project = HSP'] }))),
        nextPageToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<string>'] }))),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ examples: [114], default: 50 }),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), 'id')),
          ),
        ),
        expand: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<string>'] }))),
        properties: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fieldsByKeys: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        failFast: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        reconcileIssues: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        includeArchivedProjects: v.optional(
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
    .output(SearchAndReconcileResultsSchema),
  postRestApi3SearchJql: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/search/jql',
      tags: ['Issue search'],
      summary: 'Search for issues using JQL enhanced search (POST)',
      description:
        'Searches for issues using [JQL](https://confluence.atlassian.com/x/egORLQ). Recent updates might not be immediately visible in the returned search results. If you need [read-after-write](https://developer.atlassian.com/cloud/jira/platform/search-and-reconcile/) consistency, you can utilize the `reconcileIssues` parameter to ensure stronger consistency assurances. This operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** Issues are included in the response where the user has:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the issue.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(SearchAndReconcileRequestBeanSchema)
    .output(SearchAndReconcileResultsSchema),
  getRestApi3SecuritylevelId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/securitylevel/{id}',
      tags: ['Issue security level'],
      summary: 'Get issue security level',
      description:
        'Returns details of an issue security level.\n\nUse [Get issue security scheme](#api-rest-api-3-issuesecurityschemes-id-get) to obtain the IDs of issue security levels associated with the issue security scheme.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(SecurityLevelSchema),
  getRestApi3ServerInfo: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/serverInfo',
      tags: ['Server info'],
      summary: 'Get Jira instance info',
      description:
        'Returns information about the Jira instance.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(ServerInformationSchema),
  getRestApi3SettingsColumns: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/settings/columns',
      tags: ['Issue navigator settings'],
      summary: 'Get issue navigator default columns',
      description:
        'Returns the default issue navigator columns.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(ColumnItemSchema)),
  putRestApi3SettingsColumns: oc.route({
    method: 'PUT',
    path: '/rest/api/3/settings/columns',
    tags: ['Issue navigator settings'],
    summary: 'Set issue navigator default columns',
    description:
      'Sets the default issue navigator columns.\n\nThe `columns` parameter accepts a navigable field value and is expressed as HTML form data. To specify multiple columns, pass multiple `columns` parameters. For example, in curl:\n\n`curl -X PUT -d columns=summary -d columns=description https://your-domain.atlassian.net/rest/api/3/settings/columns`\n\nIf no column details are sent, then all default columns are removed.\n\nA navigable field is one that can be used as a column on the issue navigator. Find details of navigable issue columns using [Get fields](#api-rest-api-3-field-get).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
    successDescription: 'Returned if the request is successful.',
  }),
  getRestApi3Status: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/status',
      tags: ['Workflow statuses'],
      summary: 'Get all statuses',
      description:
        'Returns a list of all statuses associated with active workflows.\n\nThis operation can be accessed anonymously.\n\n[Permissions](#permissions) required: *Browse projects* [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(StatusDetailsSchema)),
  getRestApi3StatusIdOrName: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/status/{idOrName}',
      tags: ['Workflow statuses'],
      summary: 'Get status',
      description:
        'Returns a status. The status must be associated with an active workflow to be returned.\n\nIf a name is used on more than one status, only the status found first is returned. Therefore, identifying the status by its ID may be preferable.\n\nThis operation can be accessed anonymously.\n\n[Permissions](#permissions) required: *Browse projects* [project permission](https://support.atlassian.com/jira-cloud-administration/docs/manage-project-permissions/) for the project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ idOrName: v.string() }))
    .output(StatusDetailsSchema),
  getRestApi3Statuscategory: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/statuscategory',
      tags: ['Workflow status categories'],
      summary: 'Get all status categories',
      description:
        'Returns a list of all status categories.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(v.array(StatusCategorySchema)),
  getRestApi3StatuscategoryIdOrKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/statuscategory/{idOrKey}',
      tags: ['Workflow status categories'],
      summary: 'Get status category',
      description:
        'Returns a status category. Status categories provided a mechanism for categorizing [statuses](#api-rest-api-3-status-idOrName-get).\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ idOrKey: v.string() }))
    .output(StatusCategorySchema),
  getRestApi3Statuses: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/statuses',
      tags: ['Status'],
      summary: 'Bulk get statuses',
      description:
        'Returns a list of the statuses specified by one or more status IDs.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.array(JiraStatusSchema)),
  postRestApi3Statuses: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/statuses',
      tags: ['Status'],
      summary: 'Bulk create statuses',
      description:
        'Creates statuses for a global or project scope.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      successDescription: 'Returned if the request is successful.',
    })
    .input(StatusCreateRequestSchema)
    .output(v.array(JiraStatusSchema)),
  putRestApi3Statuses: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/statuses',
      tags: ['Status'],
      summary: 'Bulk update statuses',
      description:
        'Updates statuses by ID.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(StatusUpdateRequestSchema)
    .output(v.any()),
  deleteRestApi3Statuses: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/statuses',
      tags: ['Status'],
      summary: 'Bulk delete Statuses',
      description:
        'Deletes statuses by ID.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(v.any()),
  getRestApi3StatusesByNames: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/statuses/byNames',
      tags: ['Status'],
      summary: 'Bulk get statuses by name',
      description:
        'Returns a list of the statuses specified by one or more status names.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Browse projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        name: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        projectId: v.optional(v.string()),
      }),
    )
    .output(v.array(JiraStatusSchema)),
  getRestApi3StatusesSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/statuses/search',
      tags: ['Status'],
      summary: 'Search statuses paginated',
      description:
        'Returns a [paginated](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/#pagination) list of statuses that match a search on name or project.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer projects* [project permission.](https://confluence.atlassian.com/x/yodKLg)\n *  *Administer Jira* [project permission.](https://confluence.atlassian.com/x/yodKLg)',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectId: v.optional(v.string()),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '200',
            ),
            v.metadata({ default: 200 }),
          ),
        ),
        searchString: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        statusCategory: v.optional(v.string()),
        includeGlobalStatuses: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PageOfStatusesSchema),
  getRestApi3StatusesStatusIdProjectProjectIdIssueTypeUsages: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/statuses/{statusId}/project/{projectId}/issueTypeUsages',
      tags: ['Status'],
      summary: 'Get issue type usages by status and project',
      description: 'Returns a page of issue types in a project using a given status.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        statusId: v.string(),
        projectId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(StatusProjectIssueTypeUsageDTOSchema),
  getRestApi3StatusesStatusIdProjectUsages: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/statuses/{statusId}/projectUsages',
      tags: ['Status'],
      summary: 'Get project usages by status',
      description: 'Returns a page of projects using a given status.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        statusId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(StatusProjectUsageDTOSchema),
  getRestApi3StatusesStatusIdWorkflowUsages: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/statuses/{statusId}/workflowUsages',
      tags: ['Status'],
      summary: 'Get workflow usages by status',
      description: 'Returns a page of workflows using a given status.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        statusId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(StatusWorkflowUsageDTOSchema),
  getRestApi3TaskTaskId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/task/{taskId}',
      tags: ['Tasks'],
      summary: 'Get task',
      description:
        'Returns the status of a [long-running asynchronous task](#async).\n\nWhen a task has finished, this operation returns the JSON blob applicable to the task. See the documentation of the operation that created the task for details. Task details are not permanently retained. As of September 2019, details are retained for 14 days although this period may change without notice.\n\n**Deprecation notice:** The required OAuth 2.0 scopes will be updated on June 15, 2024.\n\n *  `read:jira-work`\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  Creator of the task.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ taskId: v.string() }))
    .output(TaskProgressBeanObjectSchema),
  postRestApi3TaskTaskIdCancel: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/task/{taskId}/cancel',
      tags: ['Tasks'],
      summary: 'Cancel task',
      description:
        'Cancels a task.\n\n**[Permissions](#permissions) required:** either of:\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n *  Creator of the task.',
      successStatus: 202,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ taskId: v.string() }))
    .output(v.any()),
  getRestApi3UiModifications: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/uiModifications',
      tags: ['UI modifications (apps)'],
      summary: 'Get UI modifications',
      description:
        "Gets UI modifications. UI modifications can only be retrieved by Forge apps.\n\n**[Permissions](#permissions) required:** None.\n\nThe new `read:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanUiModificationDetailsSchema),
  postRestApi3UiModifications: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/uiModifications',
      tags: ['UI modifications (apps)'],
      summary: 'Create UI modification',
      description:
        "Creates a UI modification. UI modification can only be created by Forge apps.\n\nEach app can define up to 3000 UI modifications. Each UI modification can define up to 1000 contexts. The same context can be assigned to maximum 100 UI modifications.\n\n**Context types:**\n\n *  **Jira contexts:** For Jira view types, use `projectId` and `issueTypeId`. One field can act as a wildcard. Supported Jira views:\n    \n     *  `GIC` \\- Jira global issue create\n     *  `IssueView` \\- Jira issue view\n     *  `IssueTransition` \\- Jira issue transition\n *  **Jira Service Management contexts:** For Jira Service Management view types, use `portalId` and `requestTypeId`. Wildcards are not supported. Supported JSM views:\n    \n     *  `JSMRequestCreate` \\- Jira Service Management request create portal view\n *  **Agent view contexts:** For Agent view types, use `projectId` and `issueTypeId` like Jira contexts, and optionally set `requestTypeId`. `portalId` must not be set. One of `projectId`, `issueTypeId`, or `viewType` can act as a wildcard. Supported Agent views:\n    \n     *  `GICAgentView` \\- Agent view variant of Jira global issue create\n     *  `IssueViewAgentView` \\- Agent view variant of Jira issue view\n     *  `IssueTransitionAgentView` \\- Agent view variant of Jira issue transition\n\n**[Permissions](#permissions) required:**\n\n *  *None* if the UI modification is created without contexts.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, if the UI modification is created with contexts.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successStatus: 201,
      successDescription: 'Returned if the UI modification is created.',
    })
    .input(CreateUiModificationDetailsSchema)
    .output(UiModificationIdentifiersSchema),
  putRestApi3UiModificationsUiModificationId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/uiModifications/{uiModificationId}',
      tags: ['UI modifications (apps)'],
      summary: 'Update UI modification',
      description:
        "Updates a UI modification. UI modification can only be updated by Forge apps.\n\nEach UI modification can define up to 1000 contexts. The same context can be assigned to maximum 100 UI modifications.\n\n**Context types:**\n\n *  **Jira contexts:** For Jira view types, use `projectId` and `issueTypeId`. One field can act as a wildcard. Supported Jira views:\n    \n     *  `GIC` \\- Jira global issue create\n     *  `IssueView` \\- Jira issue view\n     *  `IssueTransition` \\- Jira issue transition\n *  **Jira Service Management contexts:** For Jira Service Management view types, use `portalId` and `requestTypeId`. Wildcards are not supported. Supported JSM views:\n    \n     *  `JSMRequestCreate` \\- Jira Service Management request create portal view\n *  **Agent view contexts:** For Agent view types, use `projectId` and `issueTypeId` like Jira contexts, and optionally set `requestTypeId`. `portalId` must not be set. One of `projectId`, `issueTypeId`, or `viewType` can act as a wildcard. Supported Agent views:\n    \n     *  `GICAgentView` \\- Agent view variant of Jira global issue create\n     *  `IssueViewAgentView` \\- Agent view variant of Jira issue view\n     *  `IssueTransitionAgentView` \\- Agent view variant of Jira issue transition\n\n**[Permissions](#permissions) required:**\n\n *  *None* if the UI modification is created without contexts.\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for one or more projects, if the UI modification is created with contexts.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successStatus: 204,
      successDescription: 'Returned if the UI modification is updated.',
    })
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
    .output(v.any()),
  deleteRestApi3UiModificationsUiModificationId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/uiModifications/{uiModificationId}',
      tags: ['UI modifications (apps)'],
      summary: 'Delete UI modification',
      description:
        "Deletes a UI modification. All the contexts that belong to the UI modification are deleted too. UI modification can only be deleted by Forge apps.\n\n**[Permissions](#permissions) required:** None.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successStatus: 204,
      successDescription: 'Returned if the UI modification is deleted.',
    })
    .input(v.object({ uiModificationId: v.string() }))
    .output(v.any()),
  getRestApi3UniversalAvatarTypeTypeOwnerEntityId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/universal_avatar/type/{type}/owner/{entityId}',
      tags: ['Avatars'],
      summary: 'Get avatars',
      description:
        'Returns the system and custom avatars for a project, issue type or priority.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  for custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  for custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.\n *  for system avatars, none.\n *  for priority avatars, none.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({ type: v.picklist(['project', 'issuetype', 'priority']), entityId: v.string() }),
    )
    .output(AvatarsSchema),
  postRestApi3UniversalAvatarTypeTypeOwnerEntityId: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/universal_avatar/type/{type}/owner/{entityId}',
      tags: ['Avatars'],
      summary: 'Load avatar',
      description:
        "Loads a custom avatar for a project, issue type or priority.\n\nSpecify the avatar's local file location in the body of the request. Also, include the following headers:\n\n *  `X-Atlassian-Token: no-check` To prevent XSRF protection blocking the request, for more information see [Special Headers](#special-request-headers).\n *  `Content-Type: image/image type` Valid image types are JPEG, GIF, or PNG.\n\nFor example:  \n`curl --request POST `\n\n`--user email@example.com:<api_token> `\n\n`--header 'X-Atlassian-Token: no-check' `\n\n`--header 'Content-Type: image/< image_type>' `\n\n`--data-binary \"<@/path/to/file/with/your/avatar>\" `\n\n`--url 'https://your-domain.atlassian.net/rest/api/3/universal_avatar/type/{type}/owner/{entityId}'`\n\nThe avatar is cropped to a square. If no crop parameters are specified, the square originates at the top left of the image. The length of the square's sides is set to the smaller of the height or width of the image.\n\nThe cropped image is then used to create avatars of 16x16, 24x24, 32x32, and 48x48 in size.\n\nAfter creating the avatar use:\n\n *  [Update issue type](#api-rest-api-3-issuetype-id-put) to set it as the issue type's displayed avatar.\n *  [Set project avatar](#api-rest-api-3-project-projectIdOrKey-avatar-put) to set it as the project's displayed avatar.\n *  [Update priority](#api-rest-api-3-priority-id-put) to set it as the priority's displayed avatar.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        type: v.picklist(['project', 'issuetype', 'priority']),
        entityId: v.string(),
        x: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        y: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    )
    .output(AvatarSchema),
  deleteRestApi3UniversalAvatarTypeTypeOwnerOwningObjectIdAvatarId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/universal_avatar/type/{type}/owner/{owningObjectId}/avatar/{id}',
      tags: ['Avatars'],
      summary: 'Delete avatar',
      description:
        'Deletes an avatar from a project, issue type or priority.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        type: v.picklist(['project', 'issuetype', 'priority']),
        owningObjectId: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getRestApi3UniversalAvatarViewTypeType: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/universal_avatar/view/type/{type}',
      tags: ['Avatars'],
      summary: 'Get avatar image by type',
      description:
        'Returns the default project, issue type or priority avatar image.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** None.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        type: v.picklist(['issuetype', 'project', 'priority']),
        size: v.optional(v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge'])),
        format: v.optional(v.picklist(['png', 'svg'])),
      }),
    )
    .output(StreamingResponseBodySchema),
  getRestApi3UniversalAvatarViewTypeTypeAvatarId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/universal_avatar/view/type/{type}/avatar/{id}',
      tags: ['Avatars'],
      summary: 'Get avatar image by ID',
      description:
        'Returns a project, issue type or priority avatar image by ID.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  For system avatars, none.\n *  For custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  For custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.\n *  For priority avatars, none.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        type: v.picklist(['issuetype', 'project', 'priority']),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        size: v.optional(v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge'])),
        format: v.optional(v.picklist(['png', 'svg'])),
      }),
    )
    .output(StreamingResponseBodySchema),
  getRestApi3UniversalAvatarViewTypeTypeOwnerEntityId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/universal_avatar/view/type/{type}/owner/{entityId}',
      tags: ['Avatars'],
      summary: 'Get avatar image by owner',
      description:
        'Returns the avatar image for a project, issue type or priority.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  For system avatars, none.\n *  For custom project avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the avatar belongs to.\n *  For custom issue type avatars, *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for at least one project the issue type is used in.\n *  For priority avatars, none.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        type: v.picklist(['issuetype', 'project', 'priority']),
        entityId: v.string(),
        size: v.optional(v.picklist(['xsmall', 'small', 'medium', 'large', 'xlarge'])),
        format: v.optional(v.picklist(['png', 'svg'])),
      }),
    )
    .output(StreamingResponseBodySchema),
  getRestApi3User: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user',
      tags: ['Users'],
      summary: 'Get user',
      description:
        "Returns a user.\n\nPrivacy controls are applied to the response based on the user's preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
        username: v.optional(v.string()),
        key: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(UserSchema),
  postRestApi3User: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/user',
      tags: ['Users'],
      summary: 'Create user',
      description:
        'Creates a user. This resource is retained for legacy compatibility. As soon as a more suitable alternative is available this resource will be deprecated.\n\n**Note:** This API does not support Forge apps.\n\nIf the user exists and has access to Jira, the operation returns a 201 status. If the user exists but does not have access to Jira & no new jira-products are requested, the operation returns a 400 status.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg). The caller has to be an **organization admin**.',
      successDescription:
        'Returned if the user already exists and already has the requested Jira product access.',
    })
    .input(NewUserDetailsSchema)
    .output(UserSchema),
  deleteRestApi3User: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/user',
      tags: ['Users'],
      summary: 'Delete user',
      description:
        "Deletes a user. If the operation completes successfully then the user is removed from Jira's user base. This operation does not delete the user's Atlassian account.\n\n**[Permissions](#permissions) required:** Site administration (that is, membership of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
        username: v.optional(v.string()),
        key: v.optional(v.string()),
      }),
    ),
  getRestApi3UserAssignableMultiProjectSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/assignable/multiProjectSearch',
      tags: ['User search'],
      summary: 'Find users assignable to projects',
      description:
        "Returns a list of users who can be assigned issues in one or more projects. The list may be restricted to users whose attributes match a string.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that can be assigned issues in the projects. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who can be assigned issues in the projects, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for each project specified in `projectKeys`.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        projectKeys: v.string(),
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(v.array(UserSchema)),
  getRestApi3UserAssignableSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/assignable/search',
      tags: ['User search'],
      summary: 'Find users assignable to issues',
      description:
        "Returns a list of users that can be assigned to an issue. Use this operation to find the list of users who can be assigned to:\n\n *  a new issue, by providing the `projectKeyOrId`.\n *  an updated issue, by providing the `issueKey` or `issueId`.\n *  to an issue during a transition (workflow action), by providing the `issueKey` or `issueId` and the transition id in `actionDescriptorId`. You can obtain the IDs of an issue's valid transitions using the `transitions` option in the `expand` parameter of [ Get issue](#api-rest-api-3-issue-issueIdOrKey-get).\n\nIn all these cases, you can pass an account ID to determine if a user can be assigned to an issue. The user is returned in the response if they can be assigned to the issue or issue transition.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that can be assigned the issue. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who can be assigned the issue, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Assign issues* [project permission](https://confluence.atlassian.com/x/yodKLg)",
      successDescription: 'Returned if the request is successful.',
    })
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
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        actionDescriptorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        recommend: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        accountType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        appType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(UserSchema)),
  getRestApi3UserBulk: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/bulk',
      tags: ['Users'],
      summary: 'Bulk get users',
      description:
        'Returns a [paginated](#pagination) list of the users specified by one or more account IDs.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        accountId: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(128)),
                v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
              ),
            ),
          ),
          v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
        ),
      }),
    )
    .output(PageBeanUserSchema),
  getRestApi3UserBulkMigration: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/bulk/migration',
      tags: ['Users'],
      summary: 'Get account IDs for users',
      description:
        'Returns the account IDs for the users specified in the `key` or `username` parameters. Note that multiple `key` or `username` parameters can be specified.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(UserMigrationBeanSchema)),
  getRestApi3UserColumns: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/columns',
      tags: ['Users'],
      summary: 'Get user default columns',
      description:
        "Returns the default [issue table columns](https://confluence.atlassian.com/x/XYdKLg) for the user. If `accountId` is not passed in the request, the calling user's details are returned.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLgl), to get the column details for any user.\n *  Permission to access Jira, to get the calling user's column details.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
        username: v.optional(v.string()),
      }),
    )
    .output(v.array(ColumnItemSchema)),
  putRestApi3UserColumns: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/user/columns',
      tags: ['Users'],
      summary: 'Set user default columns',
      description:
        "Sets the default [ issue table columns](https://confluence.atlassian.com/x/XYdKLg) for the user. If an account ID is not passed, the calling user's default columns are set. If no column details are sent, then all default columns are removed.\n\nThe parameters for this resource are expressed as HTML form data. For example, in curl:\n\n`curl -X PUT -d columns=summary -d columns=description https://your-domain.atlassian.net/rest/api/3/user/columns?accountId=5b10ac8d82e05b22cc7d4ef5'`\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to set the columns on any user.\n *  Permission to access Jira, to set the calling user's columns.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
      }),
    )
    .output(v.any()),
  deleteRestApi3UserColumns: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/user/columns',
      tags: ['Users'],
      summary: 'Reset user default columns',
      description:
        "Resets the default [ issue table columns](https://confluence.atlassian.com/x/XYdKLg) for the user to the system default. If `accountId` is not passed, the calling user's default columns are reset.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to set the columns on any user.\n *  Permission to access Jira, to set the calling user's columns.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
        username: v.optional(v.string()),
      }),
    ),
  getRestApi3UserEmail: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/email',
      tags: ['Users'],
      summary: 'Get user email',
      description:
        "Returns a user's email address regardless of the user's profile visibility settings. For Connect apps, this API is only available to apps approved by Atlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603). For Forge apps, this API only supports access via asApp() requests.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ accountId: v.pipe(v.string(), v.maxCodePoints(128)) }))
    .output(UnrestrictedUserEmailSchema),
  getRestApi3UserEmailBulk: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/email/bulk',
      tags: ['Users'],
      summary: 'Get user email bulk',
      description:
        "Returns a user's email address regardless of the user's profile visibility settings. For Connect apps, this API is only available to apps approved by Atlassian, according to these [guidelines](https://community.developer.atlassian.com/t/guidelines-for-requesting-access-to-email-address/27603). For Forge apps, this API only supports access via asApp() requests.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        accountId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.maxCodePoints(128))),
        ),
      }),
    )
    .output(UnrestrictedUserEmailSchema),
  getRestApi3UserGroups: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/groups',
      tags: ['Users'],
      summary: 'Get user groups',
      description:
        'Returns the groups to which a user belongs.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(v.array(GroupNameSchema)),
  getRestApi3UserPermissionSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/permission/search',
      tags: ['User search'],
      summary: 'Find users with permissions',
      description:
        "Returns a list of users who fulfill these criteria:\n\n *  their user attributes match a search string.\n *  they have a set of permissions for a project or issue.\n\nIf no search string is provided, a list of all users with the permissions is returned.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the search string and have permission for the project or issue. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the search string and have permission for the project or issue, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to get users for any project.\n *  *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for a project, to get users for that project.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        permissions: v.string(),
        issueKey: v.optional(v.string()),
        projectKey: v.optional(v.string()),
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(v.array(UserSchema)),
  getRestApi3UserPicker: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/picker',
      tags: ['User search'],
      summary: 'Find users for picker',
      description:
        "Returns a list of users whose attributes match the query term. The returned object includes the `html` field where the matched query term is highlighted with the HTML strong tag. A list of account IDs can be provided to exclude users from the results.\n\nThis operation takes the users in the range defined by `maxResults`, up to the thousandth user, and then returns only the users from that range that match the query term. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the query term, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls and calls by users without the required permission return search results for an exact name match only.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        query: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        showAvatar: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        excludeAccountIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        avatarSize: v.optional(v.string()),
        excludeConnectUsers: v.optional(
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
    .output(FoundUsersSchema),
  getRestApi3UserProperties: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/properties',
      tags: ['User properties'],
      summary: 'Get user property keys',
      description:
        "Returns the keys of all properties for a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to access the property keys on any user.\n *  Access to Jira, to access the calling user's property keys.",
      successDescription: 'Returned if the request is successful.',
    })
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
      }),
    )
    .output(PropertyKeysSchema),
  getRestApi3UserPropertiesPropertyKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/properties/{propertyKey}',
      tags: ['User properties'],
      summary: 'Get user property',
      description:
        "Returns the value of a user's property. If no property key is provided [Get user property keys](#api-rest-api-3-user-properties-get) is called.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to get a property from any user.\n *  Access to Jira, to get a property from the calling user's record.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        propertyKey: v.string(),
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
        userKey: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .output(EntityPropertySchema),
  putRestApi3UserPropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/user/properties/{propertyKey}',
      tags: ['User properties'],
      summary: 'Set user property',
      description:
        "Sets the value of a user's property. Use this resource to store custom data against a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to set a property on any user.\n *  Access to Jira, to set a property on the calling user's record.",
      successDescription: 'Returned if the user property is updated.',
    })
    .input(
      v.object({
        propertyKey: v.string(),
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
        userKey: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .output(v.any()),
  deleteRestApi3UserPropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/user/properties/{propertyKey}',
      tags: ['User properties'],
      summary: 'Delete user property',
      description:
        "Deletes a property from a user.\n\nNote: This operation does not access the [user properties](https://confluence.atlassian.com/x/8YxjL) created and maintained in Jira.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg), to delete a property from any user.\n *  Access to Jira, to delete a property from the calling user's record.",
      successStatus: 204,
      successDescription: 'Returned if the user property is deleted.',
    })
    .input(
      v.object({
        propertyKey: v.string(),
        accountId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.metadata({ examples: ['5b10ac8d82e05b22cc7d4ef5'] }),
          ),
        ),
        userKey: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    ),
  getRestApi3UserSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/search',
      tags: ['User search'],
      summary: 'Find users',
      description:
        "Returns a list of active users that match the search string and property.\n\nThis operation first applies a filter to match the search string and property, and then takes the filtered users in the range defined by `startAt` and `maxResults`, up to the thousandth user. To get all the users who match the search string and property, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nThis operation can be accessed anonymously.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls or calls by users without the required permission return empty search results.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        property: v.optional(v.string()),
      }),
    )
    .output(v.array(UserSchema)),
  getRestApi3UserSearchQuery: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/search/query',
      tags: ['User search'],
      summary: 'Find users by query',
      description:
        'Finds users with a structured query and returns a [paginated](#pagination) list of user details.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the structured query. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the structured query, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\nThe query statements are:\n\n *  `is assignee of PROJ` Returns the users that are assignees of at least one issue in project *PROJ*.\n *  `is assignee of (PROJ-1, PROJ-2)` Returns users that are assignees on the issues *PROJ-1* or *PROJ-2*.\n *  `is reporter of (PROJ-1, PROJ-2)` Returns users that are reporters on the issues *PROJ-1* or *PROJ-2*.\n *  `is watcher of (PROJ-1, PROJ-2)` Returns users that are watchers on the issues *PROJ-1* or *PROJ-2*.\n *  `is voter of (PROJ-1, PROJ-2)` Returns users that are voters on the issues *PROJ-1* or *PROJ-2*.\n *  `is commenter of (PROJ-1, PROJ-2)` Returns users that have posted a comment on the issues *PROJ-1* or *PROJ-2*.\n *  `is transitioner of (PROJ-1, PROJ-2)` Returns users that have performed a transition on issues *PROJ-1* or *PROJ-2*.\n *  `[propertyKey].entity.property.path is "property value"` Returns users with the entity property value. For example, if user property `location` is set to value `{"office": {"country": "AU", "city": "Sydney"}}`, then it\'s possible to use `[location].office.city is "Sydney"` to match the user.\n\nThe list of issues can be extended as needed, as in *(PROJ-1, PROJ-2, ... PROJ-n)*. Statements can be combined using the `AND` and `OR` operators to form more complex queries. For example:\n\n`is assignee of PROJ AND [propertyKey].entity.property.path is "property value"`',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        query: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(PageBeanUserSchema),
  getRestApi3UserSearchQueryKey: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/search/query/key',
      tags: ['User search'],
      summary: 'Find user keys by query',
      description:
        'Finds users with a structured query and returns a [paginated](#pagination) list of user keys.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the structured query. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the structured query, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).\n\nThe query statements are:\n\n *  `is assignee of PROJ` Returns the users that are assignees of at least one issue in project *PROJ*.\n *  `is assignee of (PROJ-1, PROJ-2)` Returns users that are assignees on the issues *PROJ-1* or *PROJ-2*.\n *  `is reporter of (PROJ-1, PROJ-2)` Returns users that are reporters on the issues *PROJ-1* or *PROJ-2*.\n *  `is watcher of (PROJ-1, PROJ-2)` Returns users that are watchers on the issues *PROJ-1* or *PROJ-2*.\n *  `is voter of (PROJ-1, PROJ-2)` Returns users that are voters on the issues *PROJ-1* or *PROJ-2*.\n *  `is commenter of (PROJ-1, PROJ-2)` Returns users that have posted a comment on the issues *PROJ-1* or *PROJ-2*.\n *  `is transitioner of (PROJ-1, PROJ-2)` Returns users that have performed a transition on issues *PROJ-1* or *PROJ-2*.\n *  `[propertyKey].entity.property.path is "property value"` Returns users with the entity property value. For example, if user property `location` is set to value `{"office": {"country": "AU", "city": "Sydney"}}`, then it\'s possible to use `[location].office.city is "Sydney"` to match the user.\n\nThe list of issues can be extended as needed, as in *(PROJ-1, PROJ-2, ... PROJ-n)*. Statements can be combined using the `AND` and `OR` operators to form more complex queries. For example:\n\n`is assignee of PROJ AND [propertyKey].entity.property.path is "property value"`',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        query: v.string(),
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResult: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(PageBeanUserKeySchema),
  getRestApi3UserViewissueSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/user/viewissue/search',
      tags: ['User search'],
      summary: 'Find users with browse permission',
      description:
        "Returns a list of users who fulfill these criteria:\n\n *  their user attributes match a search string.\n *  they have permission to browse issues.\n\nUse this resource to find users who can browse:\n\n *  an issue, by providing the `issueKey`.\n *  any issue in a project, by providing the `projectKey`.\n\nThis operation takes the users in the range defined by `startAt` and `maxResults`, up to the thousandth user, and then returns only the users from that range that match the search string and have permission to browse issues. This means the operation usually returns fewer users than specified in `maxResults`. To get all the users who match the search string and have permission to browse issues, use [Get all users](#api-rest-api-3-users-search-get) and filter the records in your code.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg). Anonymous calls and calls by users without the required permission return empty search results.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        username: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        issueKey: v.optional(v.string()),
        projectKey: v.optional(v.string()),
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(v.array(UserSchema)),
  getRestApi3Users: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/users',
      tags: ['Users'],
      summary: 'Get all users default',
      description:
        "Returns a list of all users, including active users, inactive users and previously deleted users that have an Atlassian account.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(UserSchema)),
  getRestApi3UsersSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/users/search',
      tags: ['Users'],
      summary: 'Get all users',
      description:
        "Returns a list of all users, including active users, inactive users and previously deleted users that have an Atlassian account.\n\nPrivacy controls are applied to the response based on the users' preferences. This could mean, for example, that the user's email address is hidden. See the [Profile visibility overview](https://developer.atlassian.com/cloud/jira/platform/profile-visibility/) for more details.\n\n**[Permissions](#permissions) required:** *Browse users and groups* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(UserSchema)),
  postRestApi3Version: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/version',
      tags: ['Project versions'],
      summary: 'Create version',
      description:
        'Creates a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project the version is added to.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(VersionSchema)
    .output(VersionSchema),
  getRestApi3VersionId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/version/{id}',
      tags: ['Project versions'],
      summary: 'Get version',
      description:
        'Returns a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the version.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string(), expand: v.optional(v.string()) }))
    .output(VersionSchema),
  putRestApi3VersionId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/version/{id}',
      tags: ['Project versions'],
      summary: 'Update version',
      description:
        'Updates a project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.',
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(VersionSchema),
  deleteRestApi3VersionId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/version/{id}',
      tags: ['Project versions'],
      summary: 'Delete version',
      description:
        'Deletes a project version.\n\nDeprecated, use [ Delete and replace version](#api-rest-api-3-version-id-removeAndSwap-post) that supports swapping version values in custom fields, in addition to the swapping for `fixVersion` and `affectedVersion` provided in this resource.\n\nAlternative versions can be provided to update issues that use the deleted version in `fixVersion` or `affectedVersion`. If alternatives are not provided, occurrences of `fixVersion` and `affectedVersion` that contain the deleted version are cleared.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Returned if the version is deleted.',
    })
    .input(
      v.object({
        id: v.string(),
        moveFixIssuesTo: v.optional(v.string()),
        moveAffectedIssuesTo: v.optional(v.string()),
      }),
    ),
  putRestApi3VersionIdMergetoMoveIssuesTo: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/version/{id}/mergeto/{moveIssuesTo}',
      tags: ['Project versions'],
      summary: 'Merge versions',
      description:
        'Merges two project versions. The merge is completed by deleting the version specified in `id` and replacing any occurrences of its ID in `fixVersion` with the version ID specified in `moveIssuesTo`.\n\nConsider using [ Delete and replace version](#api-rest-api-3-version-id-removeAndSwap-post) instead. This resource supports swapping version values in `fixVersion`, `affectedVersion`, and custom fields.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.',
      successStatus: 204,
      successDescription: 'Returned if the version is deleted.',
    })
    .input(v.object({ id: v.string(), moveIssuesTo: v.string() }))
    .output(v.any()),
  postRestApi3VersionIdMove: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/version/{id}/move',
      tags: ['Project versions'],
      summary: 'Move version',
      description:
        "Modifies the version's sequence within the project, which affects the display order of the versions in Jira.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.",
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(VersionSchema),
  getRestApi3VersionIdRelatedIssueCounts: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/version/{id}/relatedIssueCounts',
      tags: ['Project versions'],
      summary: "Get version's related issues count",
      description:
        'Returns the following counts for a version:\n\n *  Number of issues where the `fixVersion` is set to the version.\n *  Number of issues where the `affectedVersion` is set to the version.\n *  Number of issues where a version custom field is set to the version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(VersionIssueCountsSchema),
  getRestApi3VersionIdRelatedwork: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/version/{id}/relatedwork',
      tags: ['Project versions'],
      summary: 'Get related work',
      description:
        'Returns related work items for the given version id.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project containing the version.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(VersionRelatedWorkSchema)),
  postRestApi3VersionIdRelatedwork: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/version/{id}/relatedwork',
      tags: ['Project versions'],
      summary: 'Create related work',
      description:
        'Creates a related work for the given version. You can only create a generic link type of related works via this API. relatedWorkId will be auto-generated UUID, that does not need to be provided.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Resolve issues:* and *Edit issues* [Managing project permissions](https://confluence.atlassian.com/adminjiraserver/managing-project-permissions-938847145.html) for the project that contains the version.',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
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
    .output(VersionRelatedWorkSchema),
  putRestApi3VersionIdRelatedwork: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/version/{id}/relatedwork',
      tags: ['Project versions'],
      summary: 'Update related work',
      description:
        "Updates the given related work. You can only update generic link related works via Rest APIs. Any archived version related works can't be edited.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Resolve issues:* and *Edit issues* [Managing project permissions](https://confluence.atlassian.com/adminjiraserver/managing-project-permissions-938847145.html) for the project that contains the version.",
      successDescription:
        'Returned if the request is successful together with updated related work.',
    })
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
    .output(VersionRelatedWorkSchema),
  postRestApi3VersionIdRemoveAndSwap: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/version/{id}/removeAndSwap',
      tags: ['Project versions'],
      summary: 'Delete and replace version',
      description:
        'Deletes a project version.\n\nAlternative versions can be provided to update issues that use the deleted version in `fixVersion`, `affectedVersion`, or any version picker custom fields. If alternatives are not provided, occurrences of `fixVersion`, `affectedVersion`, and any version picker custom field, that contain the deleted version, are cleared. Any replacement version must be in the same project as the version being deleted and cannot be the version being deleted.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg) or *Administer Projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that contains the version.',
      successStatus: 204,
      successDescription: 'Returned if the version is deleted.',
    })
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
    .output(v.any()),
  getRestApi3VersionIdUnresolvedIssueCount: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/version/{id}/unresolvedIssueCount',
      tags: ['Project versions'],
      summary: "Get version's unresolved issues count",
      description:
        'Returns counts of the issues and unresolved issues for the project version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Browse projects* project permission for the project that contains the version.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ id: v.string() }))
    .output(VersionUnresolvedIssuesCountSchema),
  deleteRestApi3VersionVersionIdRelatedworkRelatedWorkId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/version/{versionId}/relatedwork/{relatedWorkId}',
      tags: ['Project versions'],
      summary: 'Delete related work',
      description:
        'Deletes the given related work for the given version.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required:** *Resolve issues:* and *Edit issues* [Managing project permissions](https://confluence.atlassian.com/adminjiraserver/managing-project-permissions-938847145.html) for the project that contains the version.',
      successStatus: 204,
      successDescription: 'Returned if the related work is deleted.',
    })
    .input(v.object({ versionId: v.string(), relatedWorkId: v.string() })),
  getRestApi3Webhook: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/webhook',
      tags: ['Webhooks'],
      summary: 'Get dynamic webhooks for app',
      description:
        'Returns a [paginated](#pagination) list of the webhooks registered by the calling app.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(PageBeanWebhookSchema),
  postRestApi3Webhook: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/webhook',
      tags: ['Webhooks'],
      summary: 'Register dynamic webhooks',
      description:
        'Registers webhooks.\n\n**NOTE:** for non-public OAuth apps, webhooks are delivered only if there is a match between the app owner and the user who registered a dynamic webhook.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WebhookRegistrationDetailsSchema)
    .output(ContainerForRegisteredWebhooksSchema),
  deleteRestApi3Webhook: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/webhook',
      tags: ['Webhooks'],
      summary: 'Delete webhooks by ID',
      description:
        'Removes webhooks by ID. Only webhooks registered by the calling app are removed. If webhooks created by other apps are specified, they are ignored.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.',
      successStatus: 202,
      successDescription: 'Returned if the request is successful.',
    })
    .input(ContainerForWebhookIDsSchema),
  getRestApi3WebhookFailed: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/webhook/failed',
      tags: ['Webhooks'],
      summary: 'Get failed webhooks',
      description:
        'Returns webhooks that have recently failed to be delivered to the requesting app after the maximum number of retries.\n\nAfter 72 hours the failure may no longer be returned by this operation.\n\nThe oldest failure is returned first.\n\nThis method uses a cursor-based pagination. To request the next page use the failure time of the last webhook on the list as the `failedAfter` value or use the URL provided in `next`.\n\n**[Permissions](#permissions) required:** Only [Connect apps](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) can use this operation.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(FailedWebhooksSchema),
  putRestApi3WebhookRefresh: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/webhook/refresh',
      tags: ['Webhooks'],
      summary: 'Extend webhook life',
      description:
        'Extends the life of webhook. Webhooks registered through the REST API expire after 30 days. Call this operation to keep them alive.\n\nUnrecognized webhook IDs (those that are not found or belong to other apps) are ignored.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/#connect-apps) and [OAuth 2.0](https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps) apps can use this operation.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(ContainerForWebhookIDsSchema)
    .output(WebhooksExpirationDateSchema),
  postRestApi3WorkflowHistory: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflow/history',
      tags: ['Workflows'],
      summary: 'Read workflow version from history',
      description:
        'Returns a workflow and related statuses for a specified workflow id and version number.\n\n**Note:** Stored workflow data expires after 60 days. Additionally, no data from before the 30th of October 2025 is available.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflows\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions to access project-scoped workflows',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowHistoryReadRequestSchema)
    .output(WorkflowHistoryReadResponseDTOSchema),
  postRestApi3WorkflowHistoryList: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflow/history/list',
      tags: ['Workflows'],
      summary: 'List workflow history entries',
      description:
        'Returns a list of workflow history entries for a specified workflow id.\n\n**Note:** Stored workflow data expires after 60 days. Additionally, no data from before the 30th of October 2025 is available.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflows\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions to access project-scoped workflows',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        expand: v.optional(v.string()),
        workflowId: v.optional(
          v.pipe(v.string(), v.description('The id of the workflow to read the history for.')),
        ),
      }),
    )
    .output(WorkflowHistoryListResponseDTOSchema),
  getRestApi3WorkflowRuleConfig: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflow/rule/config',
      tags: ['Workflow transition rules'],
      summary: 'Get workflow transition rule configurations',
      description:
        'Returns a [paginated](#pagination) list of workflows with transition rules. The workflows can be filtered to return only those containing workflow transition rules:\n\n *  of one or more transition rule types, such as [workflow post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/).\n *  matching one or more transition rule keys.\n\nOnly workflows containing transition rules created by the calling [Connect](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) or [Forge](https://developer.atlassian.com/cloud/jira/platform/index/#forge-apps) app are returned.\n\nDue to server-side optimizations, workflows with an empty list of rules may be returned; these workflows can be ignored.\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) or [Forge](https://developer.atlassian.com/cloud/jira/platform/index/#forge-apps) apps can use this operation.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.maxValue(50),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['postfunction', 'condition', 'validator'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        keys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.string(), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        workflowNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.pipe(v.string(), v.maxCodePoints(50)), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        withTags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.optional(v.pipe(v.string(), v.maxCodePoints(20)), '')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(PageBeanWorkflowTransitionRulesSchema),
  putRestApi3WorkflowRuleConfig: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflow/rule/config',
      tags: ['Workflow transition rules'],
      summary: 'Update workflow transition rule configurations',
      description:
        'Updates configuration of workflow transition rules. The following rule types are supported:\n\n *  [post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/)\n *  [conditions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-condition/)\n *  [validators](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-validator/)\n\nOnly rules created by the calling [Connect](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) or [Forge](https://developer.atlassian.com/cloud/jira/platform/index/#forge-apps) app can be updated.\n\nTo assist with app migration, this operation can be used to:\n\n *  Disable a rule.\n *  Add a `tag`. Use this to filter rules in the [Get workflow transition rule configurations](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-workflow-transition-rules/#api-rest-api-3-workflow-rule-config-get).\n\nRules are enabled if the `disabled` parameter is not provided.\n\n**Note:** The `draft` parameter in the request body WorkflowId is deprecated and will be removed from this API on [November 2, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3147).\n\n**[Permissions](#permissions) required:** Only [Connect](https://developer.atlassian.com/cloud/jira/platform/index/#connect-apps) or [Forge](https://developer.atlassian.com/cloud/jira/platform/index/#forge-apps) apps can use this operation.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowTransitionRulesUpdateSchema)
    .output(WorkflowTransitionRulesUpdateErrorsSchema),
  putRestApi3WorkflowRuleConfigDelete: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflow/rule/config/delete',
      tags: ['Workflow transition rules'],
      summary: 'Delete workflow transition rule configurations',
      description:
        'Deletes workflow transition rules from one or more workflows. These rule types are supported:\n\n *  [post functions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-post-function/)\n *  [conditions](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-condition/)\n *  [validators](https://developer.atlassian.com/cloud/jira/platform/modules/workflow-validator/)\n\nOnly rules created by the calling Connect app can be deleted.\n\n**Note:** The `draft` parameter in the request body WorkflowId is deprecated and will be removed from this API on [November 2, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-3147).\n\n**[Permissions](#permissions) required:** Only Connect apps can use this operation.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowsWithTransitionRulesDetailsSchema)
    .output(WorkflowTransitionRulesUpdateErrorsSchema),
  getRestApi3WorkflowSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflow/search',
      tags: ['Workflows'],
      summary: 'Get workflows paginated',
      description:
        'This will be removed on [June 1, 2026](https://developer.atlassian.com/cloud/jira/platform/changelog/#CHANGE-2569); use [Search workflows](#api-rest-api-3-workflows-search-get) instead.\n\nReturns a [paginated](#pagination) list of published classic workflows. When workflow names are specified, details of those workflows are returned. Otherwise, all published classic workflows are returned.\n\nThis operation does not return next-gen workflows.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      deprecated: true,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        workflowName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
        isActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(PageBeanWorkflowSchema),
  deleteRestApi3WorkflowEntityId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/workflow/{entityId}',
      tags: ['Workflows'],
      summary: 'Delete inactive workflow',
      description:
        'Deletes a workflow.\n\nThe workflow cannot be deleted if it is:\n\n *  an active workflow.\n *  a system workflow.\n *  associated with any workflow scheme.\n *  associated with any draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the workflow is deleted.',
    })
    .input(v.object({ entityId: v.string() })),
  getRestApi3WorkflowWorkflowIdProjectProjectIdIssueTypeUsages: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflow/{workflowId}/project/{projectId}/issueTypeUsages',
      tags: ['Workflows'],
      summary: 'Get issue types in a project that are using a given workflow',
      description: 'Returns a page of issue types using a given workflow within a project.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        workflowId: v.string(),
        projectId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(WorkflowProjectIssueTypeUsageDTOSchema),
  getRestApi3WorkflowWorkflowIdProjectUsages: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflow/{workflowId}/projectUsages',
      tags: ['Workflows'],
      summary: 'Get projects using a given workflow',
      description: 'Returns a page of projects using a given workflow.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        workflowId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(WorkflowProjectUsageDTOSchema),
  getRestApi3WorkflowWorkflowIdWorkflowSchemes: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflow/{workflowId}/workflowSchemes',
      tags: ['Workflows'],
      summary: 'Get workflow schemes which are using a given workflow',
      description: 'Returns a page of workflow schemes using a given workflow.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        workflowId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(WorkflowSchemeUsageDTOSchema),
  postRestApi3Workflows: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflows',
      tags: ['Workflows'],
      summary: 'Bulk get workflows',
      description:
        'Returns a list of workflows and related statuses by providing workflow names, workflow IDs, or project and issue types.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflows\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions to access project-scoped workflows',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowReadRequestSchema)
    .output(WorkflowReadResponseSchema),
  getRestApi3WorkflowsCapabilities: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflows/capabilities',
      tags: ['Workflows'],
      summary: 'Get available workflow capabilities',
      description:
        'Get the list of workflow capabilities for a specific workflow using either the workflow ID, or the project and issue type ID pair. The response includes the scope of the workflow, defined as global/project-based, and a list of project types that the workflow is scoped to. It also includes all rules organised into their broad categories (conditions, validators, actions, triggers, screens) as well as the source location (Atlassian-provided, Connect, Forge).\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to access all, including global-scoped, workflows\n *  *Administer projects* project permissions to access project-scoped workflows\n\nThe current list of Atlassian-provided rules:\n\n#### Validators ####\n\nA validator rule that checks if a user has the required permissions to execute the transition in the workflow.\n\n##### Permission validator #####\n\nA validator rule that checks if a user has the required permissions to execute the transition in the workflow.\n\n    {\n       "ruleKey": "system:check-permission-validator",\n       "parameters": {\n         "permissionKey": "ADMINISTER_PROJECTS"\n       }\n     }\n\nParameters:\n\n *  `permissionKey` The permission required to perform the transition. Allowed values: [built-in Jira permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#built-in-permissions).\n\n##### Parent or child blocking validator #####\n\nA validator to block the child issue\'s transition depending on the parent issue\'s status.\n\n    {\n       "ruleKey" : "system:parent-or-child-blocking-validator"\n       "parameters" : {\n         "blocker" : "PARENT"\n         "statusIds" : "1,2,3"\n       }\n     }\n\nParameters:\n\n *  `blocker` currently only supports `PARENT`.\n *  `statusIds` a comma-separated list of status IDs.\n\n##### Previous status validator #####\n\nA validator that checks if an issue has transitioned through specified previous status(es) before allowing the current transition to occur.\n\n    {\n       "ruleKey": "system:previous-status-validator",\n       "parameters": {\n         "previousStatusIds": "10014",\n         "mostRecentStatusOnly": "true"\n       }\n     }\n\nParameters:\n\n *  `previousStatusIds` a comma-separated list of status IDs, currently only support one ID.\n *  `mostRecentStatusOnly` when `true` only considers the most recent status for the condition evaluation. Allowed values: `true`, `false`.\n\n##### Validate a field value #####\n\nA validation that ensures a specific field\'s value meets the defined criteria before allowing an issue to transition in the workflow.\n\nDepending on the rule type, the result will vary:\n\n###### Field required ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "fieldRequired",\n         "fieldsRequired": "assignee",\n         "ignoreContext": "true",\n         "errorMessage": "An assignee must be set!"\n       }\n     }\n\nParameters:\n\n *  `fieldsRequired` the ID of the field that is required. For a custom field, it would look like `customfield_123`.\n *  `ignoreContext` controls the impact of context settings on field validation. When set to `true`, the validator doesn\'t check a required field if its context isn\'t configured for the current issue. When set to `false`, the validator requires a field even if its context is invalid. Allowed values: `true`, `false`.\n *  `errorMessage` is the error message to display if the user does not provide a value during the transition. A default error message will be shown if you don\'t provide one (Optional).\n\n###### Field changed ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "fieldChanged",\n         "groupsExemptFromValidation": "6862ac20-8672-4f68-896d-4854f5efb79e",\n         "fieldKey": "versions",\n         "errorMessage": "Affect versions must be modified before transition"\n       }\n     }\n\nParameters:\n\n *  `groupsExemptFromValidation` a comma-separated list of group IDs to be exempt from the validation.\n *  `fieldKey` the ID of the field that has changed. For a custom field, it would look like `customfield_123`.\n *  `errorMessage` the error message to display if the user does not provide a value during the transition. A default error message will be shown if you don\'t provide one (Optional).\n\n###### Field has a single value ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "fieldHasSingleValue",\n         "fieldKey": "created",\n         "excludeSubtasks": "true"\n       }\n     }\n\nParameters:\n\n *  `fieldKey` the ID of the field to validate. For a custom field, it would look like `customfield_123`.\n *  `excludeSubtasks` Option to exclude values copied from sub-tasks. Allowed values: `true`, `false`.\n\n###### Field matches regular expression ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "fieldMatchesRegularExpression",\n         "regexp": "[0-9]{4}",\n         "fieldKey": "description",\n         "errorMessage": "Description must contain a 4-digit year"\n       }\n     }\n\nParameters:\n\n *  `regexp` the regular expression used to validate the field\'s content.\n *  `fieldKey` the ID of the field to validate. For a custom field, it would look like `customfield_123`.\n *  `errorMessage` the error message to display if the field value does not match the regular expression. A default error message will be shown if you don\'t provide one (Optional).\n\n###### Date field comparison ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "dateFieldComparison",\n         "date1FieldKey": "duedate",\n         "date2FieldKey": "customfield_10054",\n         "includeTime": "true",\n         "conditionSelected": ">="\n       }\n     }\n\nParameters:\n\n *  `date1FieldKey` the ID of the first field to compare. For a custom field, it would look like `customfield_123`.\n *  `date2FieldKey` the ID of the second field to compare. For a custom field, it would look like `customfield_123`.\n *  `includeTime` if `true`, compares both date and time. Allowed values: `true`, `false`.\n *  `conditionSelected` the condition to compare with. Allowed values: `>`, `>=`, `=`, `<=`, `<`, `!=`.\n\n###### Date range comparison ######\n\n    {\n       "ruleKey": "system:validate-field-value",\n       "parameters": {\n         "ruleType": "windowDateComparison",\n         "date1FieldKey": "customfield_10009",\n         "date2FieldKey": "customfield_10054",\n         "numberOfDays": "3"\n       }\n     }\n\nParameters:\n\n *  `date1FieldKey` the ID of the first field to compare. For a custom field, it would look like `customfield_123`.\n *  `date2FieldKey` the ID of the second field to compare. For a custom field, it would look like `customfield_123`.\n *  `numberOfDays` maximum number of days past the reference date (`date2FieldKey`) to pass validation.\n\nThis rule is composed by aggregating the following legacy rules:\n\n *  FieldRequiredValidator\n *  FieldChangedValidator\n *  FieldHasSingleValueValidator\n *  RegexpFieldValidator\n *  DateFieldValidator\n *  WindowsDateValidator\n\n##### Pro forma: Forms attached validator #####\n\nValidates that one or more forms are attached to the issue.\n\n    {\n       "ruleKey" : "system:proforma-forms-attached"\n       "parameters" : {}\n     }\n\n##### Proforma: Forms submitted validator #####\n\nValidates that all forms attached to the issue have been submitted.\n\n    {\n       "ruleKey" : "system:proforma-forms-submitted"\n       "parameters" : {}\n     }\n\n#### Conditions ####\n\nConditions enable workflow rules that govern whether a transition can execute.\n\n##### Check field value #####\n\nA condition rule evaluates as true if a specific field\'s value meets the defined criteria. This rule ensures that an issue can only transition to the next step in the workflow if the field\'s value matches the desired condition.\n\n    {\n       "ruleKey": "system:check-field-value",\n       "parameters": {\n         "fieldId": "description",\n         "fieldValue": "[\\"Done\\"]",\n         "comparator": "=",\n         "comparisonType": "STRING"\n       }\n     }\n\nParameters:\n\n *  `fieldId` The ID of the field to check the value of. For non-system fields, it will look like `customfield_123`. Note: `fieldId` is used interchangeably with the idea of `fieldKey` here, they refer to the same field.\n *  `fieldValue` the list of values to check against the field\\\\u2019s value.\n *  `comparator` The comparison logic. Allowed values: `>`, `>=`, `=`, `<=`, `<`, `!=`.\n *  `comparisonType` The type of data being compared. Allowed values: `STRING`, `NUMBER`, `DATE`, `DATE_WITHOUT_TIME`, `OPTIONID`.\n\n##### Restrict issue transition #####\n\nThis rule ensures that issue transitions are restricted based on user accounts, roles, group memberships, and permissions, maintaining control over who can transition an issue. This condition evaluates as `true` if any of the following criteria is met.\n\n    {\n       "ruleKey": "system:restrict-issue-transition",\n       "parameters": {\n         "accountIds": "allow-reporter,5e68ac137d64450d01a77fa0",\n         "roleIds": "10002,10004",\n         "groupIds": "703ff44a-7dc8-4f4b-9aa6-a65bf3574fa4",\n         "permissionKeys": "ADMINISTER_PROJECTS",\n         "groupCustomFields": "customfield_10028",\n         "allowUserCustomFields": "customfield_10072,customfield_10144,customfield_10007",\n         "denyUserCustomFields": "customfield_10107"\n       }\n     }\n\nParameters:\n\n *  `accountIds` a comma-separated list of the user account IDs. It also allows generic values like: `allow-assignee`, `allow-reporter`, and `accountIds` Note: This is only supported in team-managed projects\n *  `roleIds` a comma-separated list of role IDs.\n *  `groupIds` a comma-separated list of group IDs.\n *  `permissionKeys` a comma-separated list of permission keys. Allowed values: [built-in Jira permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permission-schemes/#built-in-permissions).\n *  `groupCustomFields` a comma-separated list of group custom field IDs.\n *  `allowUserCustomFields` a comma-separated list of user custom field IDs to allow for issue transition.\n *  `denyUserCustomFields` a comma-separated list of user custom field IDs to deny for issue transition.\n\nThis rule is composed by aggregating the following legacy rules:\n\n *  AllowOnlyAssignee\n *  AllowOnlyReporter\n *  InAnyProjectRoleCondition\n *  InProjectRoleCondition\n *  UserInAnyGroupCondition\n *  UserInGroupCondition\n *  PermissionCondtion\n *  InGroupCFCondition\n *  UserIsInCustomFieldCondition\n\n##### Previous status condition #####\n\nA condition that evaluates based on an issue\'s previous status(es) and specific criteria.\n\n    {\n       "ruleKey" : "system:previous-status-condition"\n       "parameters" : {\n         "previousStatusIds" : "10004",\n         "not": "true",\n         "mostRecentStatusOnly" : "true",\n         "includeCurrentStatus": "true",\n         "ignoreLoopTransitions": "true"\n       }\n     }\n\nParameters:\n\n *  `previousStatusIds` a comma-separated list of status IDs, current only support one ID.\n *  `not` indicates if the condition should be reversed. When `true` it checks that the issue has not been in the selected statuses. Allowed values: `true`, `false`.\n *  `mostRecentStatusOnly` when true only considers the most recent status for the condition evaluation. Allowed values: `true`, `false`.\n *  `includeCurrentStatus` includes the current status when evaluating if the issue has been through the selected statuses. Allowed values: `true`, `false`.\n *  `ignoreLoopTransitions` ignore loop transitions. Allowed values: `true`, `false`.\n\n##### Parent or child blocking condition #####\n\nA condition to block the parent\\\\u2019s issue transition depending on the child\\\\u2019s issue status.\n\n    {\n       "ruleKey" : "system:parent-or-child-blocking-condition"\n       "parameters" : {\n         "blocker" : "CHILD",\n         "statusIds" : "1,2,3"\n       }\n     }\n\nParameters:\n\n *  `blocker` currently only supports `CHILD`.\n *  `statusIds` a comma-separated list of status IDs.\n\n##### Separation of duties #####\n\nA condition preventing the user from performing, if the user has already performed a transition on the issue.\n\n    {\n       "ruleKey": "system:separation-of-duties",\n       "parameters": {\n         "fromStatusId": "10161",\n         "toStatusId": "10160"\n       }\n     }\n\nParameters:\n\n *  `fromStatusId` represents the status ID from which the issue is transitioning. It ensures that the user performing the current transition has not performed any actions when the issue was in the specified status.\n *  `toStatusId` represents the status ID to which the issue is transitioning. It ensures that the user performing the current transition is not the same user who has previously transitioned the issue.\n\n##### Restrict transitions #####\n\nA condition preventing all users from transitioning the issue can also optionally include APIs as well.\n\n    {\n       "ruleKey": "system:restrict-from-all-users",\n       "parameters": {\n         "restrictMode": "users"\n       }\n     }\n\nParameters:\n\n *  `restrictMode` restricts the issue transition including/excluding APIs. Allowed values: `"users"`, `"usersAndAPI"`.\n\n##### Jira Service Management block until approved #####\n\nBlock an issue transition until approval. Note: This is only supported in team-managed projects.\n\n    {\n       "ruleKey": "system:jsd-approvals-block-until-approved",\n       "parameters": {\n         "approvalConfigurationJson": "{"statusExternalUuid...}"\n       }\n     }\n\nParameters:\n\n *  `approvalConfigurationJson` a stringified JSON holding the Jira Service Management approval configuration.\n\n##### Jira Service Management block until rejected #####\n\nBlock an issue transition until rejected. Note: This is only supported in team-managed projects.\n\n    {\n       "ruleKey": "system:jsd-approvals-block-until-rejected",\n       "parameters": {\n         "approvalConfigurationJson": "{"statusExternalUuid...}"\n       }\n     }\n\nParameters:\n\n *  `approvalConfigurationJson` a stringified JSON holding the Jira Service Management approval configuration.\n\n##### Block in progress approval #####\n\nCondition to block issue transition if there is pending approval. Note: This is only supported in company-managed projects.\n\n    {\n       "ruleKey": "system:block-in-progress-approval",\n       "parameters": {}\n     }\n\n#### Post functions ####\n\nPost functions carry out any additional processing required after a workflow transition is executed.\n\n##### Change assignee #####\n\nA post function rule that changes the assignee of an issue after a transition.\n\n    {\n       "ruleKey": "system:change-assignee",\n       "parameters": {\n         "type": "to-selected-user",\n         "accountId": "example-account-id"\n       }\n     }\n\nParameters:\n\n *  `type` the parameter used to determine the new assignee. Allowed values: `to-selected-user`, `to-unassigned`, `to-current-user`, `to-current-user`, `to-default-user`, `to-default-user`\n *  `accountId` the account ID of the user to assign the issue to. This parameter is required only when the type is `"to-selected-user"`.\n\n##### Copy field value #####\n\nA post function that automates the process of copying values between fields during a specific transition, ensuring data consistency and reducing manual effort.\n\n    {\n       "ruleKey": "system:copy-value-from-other-field",\n       "parameters": {\n         "sourceFieldKey": "description",\n         "targetFieldKey": "components",\n         "issueSource": "SAME"\n       }\n     }\n\nParameters:\n\n *  `sourceFieldKey` the field key to copy from. For a custom field, it would look like `customfield_123`\n *  `targetFieldKey` the field key to copy to. For a custom field, it would look like `customfield_123`\n *  `issueSource` `SAME` or `PARENT`. Defaults to `SAME` if no value is provided.\n\n##### Update field #####\n\nA post function that updates or appends a specific field with the given value.\n\n    {\n       "ruleKey": "system:update-field",\n       "parameters": {\n         "field": "customfield_10056",\n         "value": "asdf",\n         "mode": "append"\n       }\n     }\n\nParameters:\n\n *  `field` the ID of the field to update. For a custom field, it would look like `customfield_123`\n *  `value` the value to update the field with.\n *  `mode` `append` or `replace`. Determines if a value will be appended to the current value, or if the current value will be replaced.\n\n##### Trigger webhook #####\n\nA post function that automatically triggers a predefined webhook when a transition occurs in the workflow.\n\n    {\n       "ruleKey": "system:trigger-webhook",\n       "parameters": {\n         "webhookId": "1"\n       }\n     }\n\nParameters:\n\n *  `webhookId` the ID of the webhook.\n\n##### Trigger agent #####\n\nA post function that triggers a Jira AI agent for the issue after the transition runs, using the configured agent and an optional prompt. The agent run is asynchronous: it is scheduled after the transition finishes and does not block the transition.\n\n    {\n       "ruleKey": "system:trigger-agent",\n       "parameters": {\n         "agentId": "712020:3c6d3f05-331a-4488-932e-37c34b704720",\n         "promptValue": ""\n       }\n     }\n\nParameters:\n\n *  `agentId` the identifier of the agent to trigger (the Atlassian account ID of the agent).\n *  `promptValue` optional text passed to the agent as a user prompt after the transition runs; use an empty string if no extra prompt is needed.\n\n#### Screen ####\n\n##### Remind people to update fields #####\n\nA screen rule that prompts users to update a specific field when they interact with an issue screen during a transition. This rule is useful for ensuring that users provide or modify necessary information before moving an issue to the next step in the workflow.\n\n    {\n       "ruleKey": "system:remind-people-to-update-fields",\n       "params": {\n         "remindingFieldIds": "assignee,customfield_10025",\n         "remindingMessage": "The message",\n         "remindingAlwaysAsk": "true"\n       }\n     }\n\nParameters:\n\n *  `remindingFieldIds` a comma-separated list of field IDs. Note: `fieldId` is used interchangeably with the idea of `fieldKey` here, they refer to the same field.\n *  `remindingMessage` the message to display when prompting the users to update the fields.\n *  `remindingAlwaysAsk` always remind to update fields. Allowed values: `true`, `false`.\n\n##### Shared transition screen #####\n\nA common screen that is shared between transitions in a workflow.\n\n    {\n       "ruleKey": "system:transition-screen",\n       "params": {\n         "screenId": "3"\n       }\n     }\n\nParameters:\n\n *  `screenId` the ID of the screen.\n\n#### Connect & Forge ####\n\n##### Connect rules #####\n\nValidator/Condition/Post function for Connect app.\n\n    {\n       "ruleKey": "connect:expression-validator",\n       "parameters": {\n         "appKey": "com.atlassian.app",\n         "config": "",\n         "id": "90ce590f-e90c-4cd3-8281-165ce41f2ac3",\n         "disabled": "false",\n         "tag": ""\n       }\n     }\n\nParameters:\n\n *  `ruleKey` Validator: `connect:expression-validator`, Condition: `connect:expression-condition`, and Post function: `connect:remote-workflow-function`\n *  `appKey` the reference to the Connect app\n *  `config` a JSON payload string describing the configuration\n *  `id` the ID of the rule\n *  `disabled` determine if the Connect app is disabled. Allowed values: `true`, `false`.\n *  `tag` additional tags for the Connect app\n\n##### Forge rules #####\n\nValidator/Condition/Post function for Forge app.\n\n    {\n       "ruleKey": "forge:expression-validator",\n       "parameters": {\n         "key": "ari:cloud:ecosystem::extension/{appId}/{environmentId}/static/{moduleKey}",\n         "config": "{"searchString":"workflow validator"}",\n         "id": "a865ddf6-bb3f-4a7b-9540-c2f8b3f9f6c2",\n         "disabled": "false",\n         "tag": ""\n       }\n     }\n\nParameters:\n\n *  `ruleKey` Validator: `forge:expression-validator`, Condition: `forge:expression-condition`, and Post function: `forge:workflow-post-function`\n *  `key` the identifier for the Forge app\n *  `config` the persistent stringified JSON configuration for the Forge rule\n *  `id` the ID of the Forge rule\n *  `disabled` determine if the Forge app is disabled. Allowed values: `true`, `false`.\n *  `tag` additional tags for the Forge app',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        workflowId: v.optional(v.string()),
        projectId: v.optional(v.string()),
        issueTypeId: v.optional(v.string()),
      }),
    )
    .output(WorkflowCapabilitiesSchema),
  postRestApi3WorkflowsCopy: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflows/copy',
      tags: ['Workflows'],
      summary: 'Copy workflow',
      description:
        'Copies an existing workflow, and the statuses it uses, into a new workflow with the given name. The copy is created in the same scope as the workflow it is copied from. If no description is provided, the copy is created with an empty description.\n\nCopying a workflow requires permission both to read the workflow being copied and to create the copy, which is created in the same scope as its source.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to copy all, including project-scoped, workflows\n *  To copy a project-scoped workflow, either the *Edit workflows* project permission, or both the *View (read-only) workflow* and *Administer projects* project permissions',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowCopyRequestSchema)
    .output(WorkflowCreateResponseSchema),
  postRestApi3WorkflowsCreate: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflows/create',
      tags: ['Workflows'],
      summary: 'Bulk create workflows',
      description:
        'Create workflows and related statuses.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to create all, including global-scoped, workflows\n *  *Administer projects* project permissions to create project-scoped workflows',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowCreateRequestSchema)
    .output(WorkflowCreateResponseSchema),
  postRestApi3WorkflowsCreateValidation: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflows/create/validation',
      tags: ['Workflows'],
      summary: 'Validate create workflows',
      description:
        'Validate the payload for bulk create workflows.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to create all, including global-scoped, workflows\n *  *Administer projects* project permissions to create project-scoped workflows',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowCreateValidateRequestSchema)
    .output(WorkflowValidationErrorListSchema),
  getRestApi3WorkflowsDefaultEditor: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflows/defaultEditor',
      tags: ['Workflows'],
      summary: "Get the user's default workflow editor",
      description:
        "Get the user's default workflow editor. This can be either the new editor or the legacy editor.",
      successDescription: 'Returned if the request is successful.',
    })
    .output(DefaultWorkflowEditorResponseSchema),
  postRestApi3WorkflowsPreview: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflows/preview',
      tags: ['Workflows'],
      summary: 'Preview workflow',
      description:
        'Returns a requested workflow within a given project. The response provides a read-only preview of the workflow, omitting full configuration details.\n\n**[Permissions](#permissions) required:**\n\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowPreviewRequestSchema)
    .output(WorkflowPreviewResponseSchema),
  getRestApi3WorkflowsSearch: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflows/search',
      tags: ['Workflows'],
      summary: 'Search workflows',
      description:
        'Returns a [paginated](#pagination) list of global and project workflows. If workflow names are specified in the query string, details of those workflows are returned. Otherwise, all workflows are returned.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflows\n *  At least one of the *Administer projects* and *View (read-only) workflow* project permissions to access project-scoped workflows',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        expand: v.optional(v.string()),
        queryString: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        scope: v.optional(v.string()),
        isActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(WorkflowSearchResponseSchema),
  postRestApi3WorkflowsUpdate: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflows/update',
      tags: ['Workflows'],
      summary: 'Bulk update workflows',
      description:
        'Update workflows and related statuses.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to create all, including global-scoped, workflows\n *  *Administer projects* project permissions to create project-scoped workflows',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowUpdateRequestSchema)
    .output(WorkflowUpdateResponseSchema),
  postRestApi3WorkflowsUpdateValidation: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflows/update/validation',
      tags: ['Workflows'],
      summary: 'Validate update workflows',
      description:
        'Validate the payload for bulk update workflows.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to create all, including global-scoped, workflows\n *  *Administer projects* project permissions to create project-scoped workflows',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowUpdateValidateRequestBeanSchema)
    .output(WorkflowValidationErrorListSchema),
  getRestApi3Workflowscheme: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme',
      tags: ['Workflow schemes'],
      summary: 'Get all workflow schemes',
      description:
        'Returns a [paginated](#pagination) list of all workflow schemes, not including draft workflow schemes.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        startAt: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(PageBeanWorkflowSchemeSchema),
  postRestApi3Workflowscheme: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflowscheme',
      tags: ['Workflow schemes'],
      summary: 'Create workflow scheme',
      description:
        'Creates a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowSchemeSchema)
    .output(WorkflowSchemeSchema),
  getRestApi3WorkflowschemeProject: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/project',
      tags: ['Workflow scheme project associations'],
      summary: 'Get workflow scheme project associations',
      description:
        'Returns a list of the workflow schemes associated with a list of projects. Each returned workflow scheme includes a list of the requested projects associated with it. Any team-managed or non-existent projects in the request are ignored and no errors are returned.\n\nIf the project is associated with the `Default Workflow Scheme` no ID is returned. This is because the way the `Default Workflow Scheme` is stored means it has no ID.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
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
    .output(ContainerOfWorkflowSchemeAssociationsSchema),
  putRestApi3WorkflowschemeProject: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflowscheme/project',
      tags: ['Workflow scheme project associations'],
      summary: 'Assign workflow scheme to project',
      description:
        'Assigns a workflow scheme to a project. This operation is performed only when there are no issues in the project.\n\nWorkflow schemes can only be assigned to classic projects.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowSchemeProjectAssociationSchema)
    .output(v.any()),
  postRestApi3WorkflowschemeProjectSwitch: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflowscheme/project/switch',
      tags: ['Workflow schemes'],
      summary: 'Switch workflow scheme for project',
      description:
        "Switches a workflow scheme for a project.\n\nWorkflow schemes can only be assigned to classic projects.\n\n**Calculating required mappings:** If statuses from the current workflow scheme won't exist in the target workflow scheme, you must provide `mappingsByIssueTypeOverride` to specify how issues with those statuses should be migrated. Use [the required workflow scheme mappings API](#api-rest-api-3-workflowscheme-update-mappings-post) to determine which statuses and issue types require mappings.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successStatus: 201,
    })
    .input(WorkflowSchemeProjectSwitchBeanSchema),
  postRestApi3WorkflowschemeRead: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflowscheme/read',
      tags: ['Workflow schemes'],
      summary: 'Bulk get workflow schemes',
      description:
        'Returns a list of workflow schemes by providing workflow scheme IDs or project IDs.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* global permission to access all, including project-scoped, workflow schemes\n *  *Administer projects* project permissions to access project-scoped workflow schemes',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowSchemeReadRequestSchema)
    .output(v.array(WorkflowSchemeReadResponseSchema)),
  postRestApi3WorkflowschemeUpdate: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflowscheme/update',
      tags: ['Workflow schemes'],
      summary: 'Update workflow scheme',
      description:
        "Updates company-managed and team-managed project workflow schemes. This API doesn't have a concept of draft, so any changes made to a workflow scheme are immediately available. When changing the available statuses for issue types, an [asynchronous task](#async) migrates the issues as defined in the provided mappings.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* project permission to update all, including global-scoped, workflow schemes.\n *  *Administer projects* project permission to update project-scoped workflow schemes.",
      successDescription:
        'Returned if the request is successful and there is no asynchronous task.',
    })
    .input(WorkflowSchemeUpdateRequestSchema)
    .output(v.any()),
  postRestApi3WorkflowschemeUpdateMappings: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflowscheme/update/mappings',
      tags: ['Workflow schemes'],
      summary: 'Get required status mappings for workflow scheme update',
      description:
        'Gets the required status mappings for the desired changes to a workflow scheme. The results are provided per issue type and workflow. When updating a workflow scheme, status mappings can be provided per issue type, per workflow, or both.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* permission to update all, including global-scoped, workflow schemes.\n *  *Administer projects* project permission to update project-scoped workflow schemes.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowSchemeUpdateRequiredMappingsRequestSchema)
    .output(WorkflowSchemeUpdateRequiredMappingsResponseSchema),
  getRestApi3WorkflowschemeId: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/{id}',
      tags: ['Workflow schemes'],
      summary: 'Get workflow scheme',
      description:
        'Returns a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        returnDraftIfExists: v.optional(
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
    .output(WorkflowSchemeSchema),
  putRestApi3WorkflowschemeId: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflowscheme/{id}',
      tags: ['Workflow schemes'],
      summary: 'Classic update workflow scheme',
      description:
        'Updates a company-manged project workflow scheme, including the name, default workflow, issue type to project mappings, and more. If the workflow scheme is active (that is, being used by at least one project), then a draft workflow scheme is created or updated instead, provided that `updateDraftIfNeeded` is set to `true`.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(WorkflowSchemeSchema),
  deleteRestApi3WorkflowschemeId: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/workflowscheme/{id}',
      tags: ['Workflow schemes'],
      summary: 'Delete workflow scheme',
      description:
        'Deletes a workflow scheme. Note that a workflow scheme cannot be deleted if it is active (that is, being used by at least one project).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.any()),
  postRestApi3WorkflowschemeIdCreatedraft: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflowscheme/{id}/createdraft',
      tags: ['Workflow scheme drafts'],
      summary: 'Create draft workflow scheme',
      description:
        'Create a draft workflow scheme from an active workflow scheme, by copying the active workflow scheme. Note that an active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 201,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WorkflowSchemeSchema),
  getRestApi3WorkflowschemeIdDefault: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/{id}/default',
      tags: ['Workflow schemes'],
      summary: 'Get default workflow',
      description:
        'Returns the default workflow for a workflow scheme. The default workflow is the workflow that is assigned any issue types that have not been mapped to any other workflow. The default workflow has *All Unassigned Issue Types* listed in its issue types for the workflow scheme in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        returnDraftIfExists: v.optional(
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
    .output(DefaultWorkflowSchema),
  putRestApi3WorkflowschemeIdDefault: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflowscheme/{id}/default',
      tags: ['Workflow schemes'],
      summary: 'Update default workflow',
      description:
        'Sets the default workflow for a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` in the request object and a draft workflow scheme is created or updated with the new default workflow. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(WorkflowSchemeSchema),
  deleteRestApi3WorkflowschemeIdDefault: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/workflowscheme/{id}/default',
      tags: ['Workflow schemes'],
      summary: 'Delete default workflow',
      description:
        "Resets the default workflow for a workflow scheme. That is, the default workflow is set to Jira's system workflow (the *jira* workflow).\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` and a draft workflow scheme is created or updated with the default workflow reset. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        updateDraftIfNeeded: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(WorkflowSchemeSchema),
  getRestApi3WorkflowschemeIdDraft: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/{id}/draft',
      tags: ['Workflow scheme drafts'],
      summary: 'Get draft workflow scheme',
      description:
        'Returns the draft workflow scheme for an active workflow scheme. Draft workflow schemes allow changes to be made to the active workflow schemes: When an active workflow scheme is updated, a draft copy is created. The draft is modified, then the changes in the draft are copied back to the active workflow scheme. See [Configuring workflow schemes](https://confluence.atlassian.com/x/tohKLg) for more information.  \nNote that:\n\n *  Only active workflow schemes can have draft workflow schemes.\n *  An active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WorkflowSchemeSchema),
  putRestApi3WorkflowschemeIdDraft: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflowscheme/{id}/draft',
      tags: ['Workflow scheme drafts'],
      summary: 'Update draft workflow scheme',
      description:
        'Updates a draft workflow scheme. If a draft workflow scheme does not exist for the active workflow scheme, then a draft is created. Note that an active workflow scheme can only have one draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(WorkflowSchemeSchema),
  deleteRestApi3WorkflowschemeIdDraft: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/workflowscheme/{id}/draft',
      tags: ['Workflow scheme drafts'],
      summary: 'Delete draft workflow scheme',
      description:
        'Deletes a draft workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getRestApi3WorkflowschemeIdDraftDefault: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/{id}/draft/default',
      tags: ['Workflow scheme drafts'],
      summary: 'Get draft default workflow',
      description:
        "Returns the default workflow for a workflow scheme's draft. The default workflow is the workflow that is assigned any issue types that have not been mapped to any other workflow. The default workflow has *All Unassigned Issue Types* listed in its issue types for the workflow scheme in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(DefaultWorkflowSchema),
  putRestApi3WorkflowschemeIdDraftDefault: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflowscheme/{id}/draft/default',
      tags: ['Workflow scheme drafts'],
      summary: 'Update draft default workflow',
      description:
        "Sets the default workflow for a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(WorkflowSchemeSchema),
  deleteRestApi3WorkflowschemeIdDraftDefault: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/workflowscheme/{id}/draft/default',
      tags: ['Workflow scheme drafts'],
      summary: 'Delete draft default workflow',
      description:
        "Resets the default workflow for a workflow scheme's draft. That is, the default workflow is set to Jira's system workflow (the *jira* workflow).\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WorkflowSchemeSchema),
  getRestApi3WorkflowschemeIdDraftIssuetypeIssueType: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/{id}/draft/issuetype/{issueType}',
      tags: ['Workflow scheme drafts'],
      summary: 'Get workflow for issue type in draft workflow scheme',
      description:
        "Returns the issue type-workflow mapping for an issue type in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    )
    .output(IssueTypeWorkflowMappingSchema),
  putRestApi3WorkflowschemeIdDraftIssuetypeIssueType: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflowscheme/{id}/draft/issuetype/{issueType}',
      tags: ['Workflow scheme drafts'],
      summary: 'Set workflow for issue type in draft workflow scheme',
      description:
        "Sets the workflow for an issue type in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(WorkflowSchemeSchema),
  deleteRestApi3WorkflowschemeIdDraftIssuetypeIssueType: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/workflowscheme/{id}/draft/issuetype/{issueType}',
      tags: ['Workflow scheme drafts'],
      summary: 'Delete workflow for issue type in draft workflow scheme',
      description:
        "Deletes the issue type-workflow mapping for an issue type in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
      }),
    )
    .output(WorkflowSchemeSchema),
  postRestApi3WorkflowschemeIdDraftPublish: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/workflowscheme/{id}/draft/publish',
      tags: ['Workflow scheme drafts'],
      summary: 'Publish draft workflow scheme',
      description:
        'Publishes a draft workflow scheme.\n\nWhere the draft workflow includes new workflow statuses for an issue type, mappings are provided to update issues with the original workflow status to the new workflow status.\n\nThis operation is [asynchronous](#async). Follow the `location` link in the response to determine the status of the task and use [Get task](#api-rest-api-3-task-taskId-get) to obtain updates.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successStatus: 204,
      successDescription: 'Returned if the request is only for validation and is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        validateOnly: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    ),
  getRestApi3WorkflowschemeIdDraftWorkflow: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/{id}/draft/workflow',
      tags: ['Workflow scheme drafts'],
      summary: 'Get issue types for workflows in draft workflow scheme',
      description:
        "Returns the workflow-issue type mappings for a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.optional(v.string()),
      }),
    )
    .output(IssueTypesWorkflowMappingSchema),
  putRestApi3WorkflowschemeIdDraftWorkflow: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflowscheme/{id}/draft/workflow',
      tags: ['Workflow scheme drafts'],
      summary: 'Set issue types for workflow in workflow scheme',
      description:
        "Sets the issue types for a workflow in a workflow scheme's draft. The workflow can also be set as the default workflow for the draft workflow scheme. Unmapped issues types are mapped to the default workflow.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(WorkflowSchemeSchema),
  deleteRestApi3WorkflowschemeIdDraftWorkflow: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/workflowscheme/{id}/draft/workflow',
      tags: ['Workflow scheme drafts'],
      summary: 'Delete issue types for workflow in draft workflow scheme',
      description:
        "Deletes the workflow-issue type mapping for a workflow in a workflow scheme's draft.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.string(),
      }),
    ),
  getRestApi3WorkflowschemeIdIssuetypeIssueType: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/{id}/issuetype/{issueType}',
      tags: ['Workflow schemes'],
      summary: 'Get workflow for issue type in workflow scheme',
      description:
        'Returns the issue type-workflow mapping for an issue type in a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
        returnDraftIfExists: v.optional(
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
    .output(IssueTypeWorkflowMappingSchema),
  putRestApi3WorkflowschemeIdIssuetypeIssueType: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflowscheme/{id}/issuetype/{issueType}',
      tags: ['Workflow schemes'],
      summary: 'Set workflow for issue type in workflow scheme',
      description:
        'Sets the workflow for an issue type in a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` in the request body and a draft workflow scheme is created or updated with the new issue type-workflow mapping. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(WorkflowSchemeSchema),
  deleteRestApi3WorkflowschemeIdIssuetypeIssueType: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/workflowscheme/{id}/issuetype/{issueType}',
      tags: ['Workflow schemes'],
      summary: 'Delete workflow for issue type in workflow scheme',
      description:
        'Deletes the issue type-workflow mapping for an issue type in a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` and a draft workflow scheme is created or updated with the issue type-workflow mapping deleted. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issueType: v.string(),
        updateDraftIfNeeded: v.optional(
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
    .output(WorkflowSchemeSchema),
  getRestApi3WorkflowschemeIdWorkflow: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/{id}/workflow',
      tags: ['Workflow schemes'],
      summary: 'Get issue types for workflows in workflow scheme',
      description:
        'Returns the workflow-issue type mappings for a workflow scheme.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.optional(v.string()),
        returnDraftIfExists: v.optional(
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
    .output(IssueTypesWorkflowMappingSchema),
  putRestApi3WorkflowschemeIdWorkflow: oc
    .route({
      method: 'PUT',
      path: '/rest/api/3/workflowscheme/{id}/workflow',
      tags: ['Workflow schemes'],
      summary: 'Set issue types for workflow in workflow scheme',
      description:
        'Sets the issue types for a workflow in a workflow scheme. The workflow can also be set as the default workflow for the workflow scheme. Unmapped issues types are mapped to the default workflow.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` in the request body and a draft workflow scheme is created or updated with the new workflow-issue types mappings. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
    .output(WorkflowSchemeSchema),
  deleteRestApi3WorkflowschemeIdWorkflow: oc
    .route({
      method: 'DELETE',
      path: '/rest/api/3/workflowscheme/{id}/workflow',
      tags: ['Workflow schemes'],
      summary: 'Delete issue types for workflow in workflow scheme',
      description:
        'Deletes the workflow-issue type mapping for a workflow in a workflow scheme.\n\nNote that active workflow schemes cannot be edited. If the workflow scheme is active, set `updateDraftIfNeeded` to `true` and a draft workflow scheme is created or updated with the workflow-issue type mapping deleted. The draft workflow scheme can be published in Jira.\n\n**[Permissions](#permissions) required:** *Administer Jira* [global permission](https://confluence.atlassian.com/x/x4dKLg).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflowName: v.string(),
        updateDraftIfNeeded: v.optional(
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
    ),
  getRestApi3WorkflowschemeWorkflowSchemeIdProjectUsages: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/workflowscheme/{workflowSchemeId}/projectUsages',
      tags: ['Workflow schemes'],
      summary: 'Get projects which are using a given workflow scheme',
      description: 'Returns a page of projects using a given workflow scheme.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        workflowSchemeId: v.string(),
        nextPageToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(WorkflowSchemeProjectUsageDTOSchema),
  getRestApi3WorklogDeleted: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/worklog/deleted',
      tags: ['Issue worklogs'],
      summary: 'Get IDs of deleted worklogs',
      description:
        'Returns a list of IDs and delete timestamps for worklogs deleted after a date and time.\n\nThis resource is paginated, with a limit of 1000 worklogs per page. Each page lists worklogs from oldest to youngest. If the number of items in the date range exceeds 1000, `until` indicates the timestamp of the youngest item on the page. Also, `nextPage` provides the URL for the next page of worklogs. The `lastPage` parameter is set to true on the last page of worklogs.\n\nThis resource does not return worklogs deleted during the minute preceding the request.\n\n**[Permissions](#permissions) required:** Permission to access Jira.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        since: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(ChangedWorklogsSchema),
  postRestApi3WorklogList: oc
    .route({
      method: 'POST',
      path: '/rest/api/3/worklog/list',
      tags: ['Issue worklogs'],
      summary: 'Get worklogs',
      description:
        'Returns worklog details for a list of worklog IDs.\n\nThe returned list of worklogs is limited to 1000 items.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, worklogs are only returned where either of the following is true:\n\n *  the worklog is set as *Viewable by All Users*.\n *  the user is a member of a project role or group with permission to view the worklog.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        expand: v.optional(v.optional(v.string(), '')),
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
    .output(v.array(WorklogSchema)),
  getRestApi3WorklogUpdated: oc
    .route({
      method: 'GET',
      path: '/rest/api/3/worklog/updated',
      tags: ['Issue worklogs'],
      summary: 'Get IDs of updated worklogs',
      description:
        'Returns a list of IDs and update timestamps for worklogs updated after a date and time.\n\nThis resource is paginated, with a limit of 1000 worklogs per page. Each page lists worklogs from oldest to youngest. If the number of items in the date range exceeds 1000, `until` indicates the timestamp of the youngest item on the page. Also, `nextPage` provides the URL for the next page of worklogs. The `lastPage` parameter is set to true on the last page of worklogs.\n\nThis resource does not return worklogs updated during the minute preceding the request.\n\n**[Permissions](#permissions) required:** Permission to access Jira, however, worklogs are only returned where either of the following is true:\n\n *  the worklog is set as *Viewable by All Users*.\n *  the user is a member of a project role or group with permission to view the worklog.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        since: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        expand: v.optional(v.optional(v.string(), '')),
      }),
    )
    .output(ChangedWorklogsSchema),
  getRestAtlassianConnect1AddonsAddonKeyProperties: oc
    .route({
      method: 'GET',
      path: '/rest/atlassian-connect/1/addons/{addonKey}/properties',
      tags: ['App properties'],
      summary: 'Get app properties',
      description:
        'Gets all the properties of an app. The reserved key `connect_client_key_019cdff3-8bfb-71fe-9628-875b700aebb8` is not returned.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps can access Connect app properties (stored against the same `app.connect.key`).',
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ addonKey: v.string() }))
    .output(PropertyKeysSchema),
  getRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: oc
    .route({
      method: 'GET',
      path: '/rest/atlassian-connect/1/addons/{addonKey}/properties/{propertyKey}',
      tags: ['App properties'],
      summary: 'Get app property',
      description:
        "Returns the key and value of an app's property. The property key `connect_client_key_019cdff3-8bfb-71fe-9628-875b700aebb8`\nis reserved. It returns a synthetic, read-only property containing the Connect `clientKey` for the requested tenant.\nThis is intended for Forge apps with `app.connect.key` to retrieve the Connect client key during migration.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps can access Connect app properties (stored against the same `app.connect.key`).",
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ addonKey: v.string(), propertyKey: v.string() }))
    .output(EntityPropertySchema),
  putRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/atlassian-connect/1/addons/{addonKey}/properties/{propertyKey}',
      tags: ['App properties'],
      summary: 'Set app property',
      description:
        "Sets the value of an app's property. Use this resource to store custom data for your app.\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps can access Connect app properties (stored against the same `app.connect.key`).",
      successDescription: 'Returned if the property is updated.',
    })
    .input(v.object({ addonKey: v.string(), propertyKey: v.string() }))
    .output(OperationMessageSchema),
  deleteRestAtlassianConnect1AddonsAddonKeyPropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/atlassian-connect/1/addons/{addonKey}/properties/{propertyKey}',
      tags: ['App properties'],
      summary: 'Delete app property',
      description:
        "Deletes an app's property.\n\n**[Permissions](#permissions) required:** Only a Connect app whose key matches `addonKey` can make this request.\nAdditionally, Forge apps can access Connect app properties (stored against the same `app.connect.key`).",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ addonKey: v.string(), propertyKey: v.string() })),
  getRestAtlassianConnect1AppModuleDynamic: oc
    .route({
      method: 'GET',
      path: '/rest/atlassian-connect/1/app/module/dynamic',
      tags: ['Dynamic modules'],
      summary: 'Get modules',
      description:
        'Returns all modules registered dynamically by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(ConnectModulesSchema),
  postRestAtlassianConnect1AppModuleDynamic: oc
    .route({
      method: 'POST',
      path: '/rest/atlassian-connect/1/app/module/dynamic',
      tags: ['Dynamic modules'],
      summary: 'Register modules',
      description:
        'Registers a list of modules.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(ConnectModulesSchema),
  deleteRestAtlassianConnect1AppModuleDynamic: oc
    .route({
      method: 'DELETE',
      path: '/rest/atlassian-connect/1/app/module/dynamic',
      tags: ['Dynamic modules'],
      summary: 'Remove modules',
      description:
        'Remove all or a list of modules registered by the calling app.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request.',
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        moduleKey: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
  putRestAtlassianConnect1MigrationField: oc
    .route({
      method: 'PUT',
      path: '/rest/atlassian-connect/1/migration/field',
      tags: ['App migration'],
      summary: 'Bulk update custom field value',
      description:
        'Updates the value of a custom field added by Connect apps on one or more issues.\nThe values of up to 200 custom fields can be updated.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request',
      successDescription: 'Returned if the request is successful.',
    })
    .input(ConnectCustomFieldValuesSchema)
    .output(v.any()),
  putRestAtlassianConnect1MigrationPropertiesEntityType: oc
    .route({
      method: 'PUT',
      path: '/rest/atlassian-connect/1/migration/properties/{entityType}',
      tags: ['App migration'],
      summary: 'Bulk update entity properties',
      description:
        'Updates the values of multiple entity properties for an object, up to 50 updates per request. This operation is for use by Connect apps during app migration.',
      successDescription: 'Returned if the request is successful.',
    })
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
      }),
    ),
  postRestAtlassianConnect1MigrationWorkflowRuleSearch: oc
    .route({
      method: 'POST',
      path: '/rest/atlassian-connect/1/migration/workflow/rule/search',
      tags: ['App migration'],
      summary: 'Get workflow transition rule configurations',
      description:
        'Returns configurations for workflow transition rules migrated from server to cloud and owned by the calling Connect app.',
      successDescription: 'Returned if the request is successful.',
    })
    .input(WorkflowRulesSearchSchema)
    .output(WorkflowRulesSearchDetailsSchema),
  getRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTask: oc
    .route({
      method: 'GET',
      path: '/rest/atlassian-connect/1/migration/{connectKey}/{jiraIssueFieldsKey}/task',
      tags: ['Migration of Connect modules to Forge'],
      summary: 'Get Connect issue field migration task',
      description:
        "Returns the details of a Connect issue field's migration to Forge.\n\nWhen migrating a Connect app to Forge, [Issue Field](https://developer.atlassian.com/cloud/jira/software/modules/issue-field/) modules\nmust be converted to [Custom field](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/). When the\nForge version of the app is installed, Forge creates a\n[background task](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-tasks/#api-group-tasks) to track the\nmigration of field data across. This endpoint returns the status and other details of that background task.\n\nFor more details, see\n[Jira modules > Jira Custom Fields](https://developer.atlassian.com/platform/adopting-forge-from-connect/migrate-jira-custom-fields/).\n\n**[Permissions](#permissions) required:** Only Connect and Forge apps can make this request.",
      successDescription: 'Returned if the request is successful and a migration task is found.',
    })
    .input(v.object({ connectKey: v.string(), jiraIssueFieldsKey: v.string() }))
    .output(TaskProgressSchema),
  postRestAtlassianConnect1MigrationConnectKeyJiraIssueFieldsKeyTask: oc
    .route({
      method: 'POST',
      path: '/rest/atlassian-connect/1/migration/{connectKey}/{jiraIssueFieldsKey}/task',
      tags: ['Migration of Connect modules to Forge'],
      summary: 'Submit Connect issue field migration task',
      description:
        'Submits a request to trigger migration of connect issue field to its Forge custom field counterpart.\n\nWhen migrating a Connect app to Forge, [Issue Field](https://developer.atlassian.com/cloud/jira/software/modules/issue-field/) modules\nmust be converted to [Custom field](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-custom-field/) modules.\nThis endpoint triggers the background migration of field data. Use the GET endpoint to retrieve\nthe status and progress of the task.\n\nFor more details, see\n[Jira modules > Jira Custom Fields](https://developer.atlassian.com/platform/adopting-forge-from-connect/migrate-jira-custom-fields/).\n\n**[Permissions](#permissions) required:** Only Connect and Forge apps can make this request.',
      successStatus: 202,
      successDescription: 'Returned if the migration task was submitted successfully.',
    })
    .input(
      v.object({
        connectKey: v.string(),
        jiraIssueFieldsKey: v.string(),
        retriggerCompletedMigration: v.optional(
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
    ),
  getRestAtlassianConnect1ServiceRegistry: oc
    .route({
      method: 'GET',
      path: '/rest/atlassian-connect/1/service-registry',
      tags: ['Service Registry'],
      summary: 'Retrieve the attributes of service registries',
      description:
        'Retrieve the attributes of given service registries.\n\n**[Permissions](#permissions) required:** Only Connect apps can make this request and the servicesIds belong to the tenant you are requesting',
      successDescription: 'Returned if the request is successful.',
    })
    .input(
      v.object({
        serviceIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(20),
        ),
      }),
    )
    .output(v.array(ServiceRegistrySchema)),
  getRestForge1AppProperties: oc
    .route({
      method: 'GET',
      path: '/rest/forge/1/app/properties',
      tags: ['App properties'],
      summary: 'Get app property keys (Forge)',
      description:
        'Returns all property keys for the Forge app.\n\n**[Permissions](#permissions) required:** Only Forge apps can make this request. This API can only be accessed using **[asApp()](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/#method-signature)** requests from Forge.',
      successDescription: 'Returned if the request is successful.',
    })
    .output(
      v.partial(
        v.object({ keys: v.array(v.partial(v.object({ key: v.string(), self: v.string() }))) }),
      ),
    ),
  getRestForge1AppPropertiesPropertyKey: oc
    .route({
      method: 'GET',
      path: '/rest/forge/1/app/properties/{propertyKey}',
      tags: ['App properties'],
      summary: 'Get app property (Forge)',
      description:
        "Returns the value of a Forge app's property.\n\n**[Permissions](#permissions) required:** Only Forge apps can make this request. This API can only be accessed using **[asApp()](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/#method-signature)** requests from Forge.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ propertyKey: v.string() }))
    .output(v.partial(v.object({ key: v.string(), value: v.any() }))),
  putRestForge1AppPropertiesPropertyKey: oc
    .route({
      method: 'PUT',
      path: '/rest/forge/1/app/properties/{propertyKey}',
      tags: ['App properties'],
      summary: 'Set app property (Forge)',
      description:
        "Sets the value of a Forge app's property.\nThese values can be retrieved in [Jira expressions](/cloud/jira/platform/jira-expressions/)\nthrough the `app` [context variable](/cloud/jira/platform/jira-expressions/#context-variables).\nThey are also available in [entity property display conditions](/platform/forge/manifest-reference/display-conditions/entity-property-conditions/).\n\nFor other use cases, use the [Storage API](/platform/forge/runtime-reference/storage-api/).\n\nThe value of the request body must be a [valid](http://tools.ietf.org/html/rfc4627), non-empty JSON blob. The maximum length is 32768 characters.\n\n**[Permissions](#permissions) required:** Only Forge apps can make this request. This API can only be accessed using **[asApp()](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/#method-signature)** requests from Forge.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successDescription: 'Returned if the property is updated.',
    })
    .input(v.object({ propertyKey: v.string() }))
    .output(OperationMessageSchema),
  deleteRestForge1AppPropertiesPropertyKey: oc
    .route({
      method: 'DELETE',
      path: '/rest/forge/1/app/properties/{propertyKey}',
      tags: ['App properties'],
      summary: 'Delete app property (Forge)',
      description:
        "Deletes a Forge app's property.\n\n**[Permissions](#permissions) required:** Only Forge apps can make this request. This API can only be accessed using **[asApp()](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/#method-signature)** requests from Forge.\n\nThe new `write:app-data:jira` OAuth scope is 100% optional now, and not using it won't break your app. However, we recommend adding it to your app's scope list because we will eventually make it mandatory.",
      successStatus: 204,
      successDescription: 'Returned if the request is successful.',
    })
    .input(v.object({ propertyKey: v.string() })),
  postRestInternalApiLatestWorklogBulk: oc
    .route({
      method: 'POST',
      path: '/rest/internal/api/latest/worklog/bulk',
      summary: 'Get worklogs by issue id and worklog id',
      description:
        "Returns worklog details for a list of issue ID and worklog ID pairs.\n\nThis is an internal API for bulk fetching worklogs by their issue and worklog IDs. Worklogs that don't exist will be filtered out from the response.\n\nThe returned list of worklogs is limited to 1000 items.\n\n**[Permissions](#permissions) required:** This is an internal service-to-service API that requires ASAP authentication. No user permission checks are performed as this bypasses normal user context.",
      successDescription: 'Returned if the request is successful.',
    })
    .input(BulkWorklogKeyRequestBeanSchema)
    .output(BulkWorklogKeyResponseBeanSchema),
}
