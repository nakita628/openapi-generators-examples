import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccessRuleConditionSchema,
  AccessRuleDefinitionsResponseSchema,
  AccessRuleResponseSchema,
  AccessRulesResponseSchema,
  AccountSettingsResponseSchema,
  AccountSettingsUpdateRequestSchema,
  ActivitiesCountResponseSchema,
  ActivitiesResponseSchema,
  ActivityResponseSchema,
  AdHocUserMigrationResponseSchema,
  ApiTokenResponseSchema,
  ApiTokensResponseSchema,
  ApprovalClarificationFlowMessagesShowResponseSchema,
  ApprovalRequestCreateRequestSchema,
  ApprovalRequestCreateResponseSchema,
  ApprovalRequestShowResponseSchema,
  ApprovalRequestsListResponseSchema,
  ApprovalWorkflowInstanceWithdrawResponseSchema,
  AttachmentResponseSchema,
  AttachmentUpdateInputSchema,
  AttachmentUploadResponseSchema,
  AuditLogResponseSchema,
  AuditLogsResponseSchema,
  AutomationRequestSchema,
  AutomationResponseSchema,
  AutomationUpdateInputSchema,
  AutomationsResponseSchema,
  AutomationsUpdateManyRequestSchema,
  AvailableAgentsResponseSchema,
  BatchJobRequestSchema,
  BatchJobResponseSchema,
  BookmarkCreateRequestSchema,
  BookmarkResponseSchema,
  BookmarksResponseSchema,
  BrandAgentCreateRequestSchema,
  BrandAgentResponseSchema,
  BrandAgentsResponseSchema,
  BrandCreateRequestSchema,
  BrandObjectSchema,
  BrandResponseSchema,
  BrandUserMigrationDirectionSchema,
  BrandUserMigrationInconsistenciesResponseSchema,
  BrandUserMigrationPreviewResponseSchema,
  BrandUserMigrationResponseSchema,
  BrandUserMigrationResultResponseSchema,
  BrandUserMigrationUsersResponseSchema,
  BrandUserMigrationsResponseSchema,
  BrandsResponseSchema,
  BulkCreateGroupMembershipsRequestSchema,
  BulkSkillBasedRoutingAttributeValuesRequestSchema,
  BulkUpdateDefaultCustomStatusRequestSchema,
  BulkUpdateDefaultCustomStatusResponseSchema,
  ChannelFrameworkPushResultsResponseSchema,
  ComplianceDeletionStatusesResponseSchema,
  ConversationLogResponseSchema,
  CountOrganizationResponseSchema,
  CountResponseSchema,
  CountryObjectSchema,
  CreateApiTokenRequestSchema,
  CreateGroupMembershipRequestSchema,
  CreateGroupRequestSchema,
  CreateManyOrganizationsRequestSchema,
  CreateOrUpdateOrganizationRequestSchema,
  CreateOrganizationRequestSchema,
  CurrentUserResponseSchema,
  CursorBasedExportIncrementalTicketsResponseSchema,
  CursorBasedExportIncrementalUsersResponseSchema,
  CustomFieldOptionResponseSchema,
  CustomFieldOptionsResponseSchema,
  CustomObjectFieldResponseSchema,
  CustomObjectFieldSchema,
  CustomObjectFieldUpdateInputSchema,
  CustomObjectFieldsResponseSchema,
  CustomObjectLimitsResponseSchema,
  CustomObjectRecordAttachmentResponseSchema,
  CustomObjectRecordAttachmentsResponseSchema,
  CustomObjectRecordResponseSchema,
  CustomObjectRecordSchema,
  CustomObjectRecordUpdateInputSchema,
  CustomObjectRecordsFilteredSearchRequestBasicSchema,
  CustomObjectRecordsFilteredSearchRequestComplexSchema,
  CustomObjectRecordsJobsResponseSchema,
  CustomObjectRecordsResponseSchema,
  CustomObjectResponseSchema,
  CustomObjectUpdateInputSchema,
  CustomObjectsCreateRequestSchema,
  CustomObjectsResponseSchema,
  CustomRoleResponseSchema,
  CustomRolesResponseSchema,
  CustomStatusCreateRequestSchema,
  CustomStatusResponseSchema,
  CustomStatusUpdateInputSchema,
  CustomStatusesResponseSchema,
  DefinitionsResponseSchema,
  DeletedUserResponseSchema,
  DeletedUsersResponseSchema,
  DeletionScheduleSchema,
  DynamicContentRequestSchema,
  DynamicContentResponseSchema,
  DynamicContentUpdateInputSchema,
  DynamicContentVariantBulkUpdateItemSchema,
  DynamicContentVariantInputSchema,
  DynamicContentVariantResponseSchema,
  DynamicContentVariantUpdateInputSchema,
  DynamicContentVariantsResponseSchema,
  DynamicContentsResponseSchema,
  EmailNotificationResponseSchema,
  EmailNotificationsResponseSchema,
  EmailSettingsResponseSchema,
  EndUserIdentityCreateInputSchema,
  ExportIncrementalOrganizationsResponseSchema,
  ExportIncrementalTicketEventsResponseSchema,
  GlobalClientResponseSchema,
  GlobalClientsResponseSchema,
  GlobalClientsTokenSummaryResponseSchema,
  GroupMembershipResponseSchema,
  GroupMembershipsResponseSchema,
  GroupResponseSchema,
  GroupSLAPoliciesResponseSchema,
  GroupSLAPolicyFilterDefinitionResponseSchema,
  GroupSLAPolicyReorderRequestSchema,
  GroupSLAPolicyRequestSchema,
  GroupSLAPolicyResponseSchema,
  GroupSLAPolicyUpdateInputSchema,
  GroupsCountObjectSchema,
  GroupsResponseSchema,
  HostMappingObjectSchema,
  IncrementalCustomObjectRecordsResponseSchema,
  IncrementalSkillBasedRoutingSchema,
  ItamAssetBulkJobRequestSchema,
  ItamAssetBulkJobResponseSchema,
  ItamAssetCreateRequestSchema,
  ItamAssetFieldGlobalCreateRequestSchema,
  ItamAssetFieldResponseSchema,
  ItamAssetFieldSchema,
  ItamAssetFieldsResponseSchema,
  ItamAssetFilteredSearchRequestBasicSchema,
  ItamAssetFilteredSearchRequestComplexSchema,
  ItamAssetLocationCreateRequestSchema,
  ItamAssetLocationResponseSchema,
  ItamAssetLocationsResponseSchema,
  ItamAssetResponseSchema,
  ItamAssetStatusCreateRequestSchema,
  ItamAssetStatusResponseSchema,
  ItamAssetStatusesResponseSchema,
  ItamAssetTypeCreateRequestSchema,
  ItamAssetTypeFieldsResponseSchema,
  ItamAssetTypeResponseSchema,
  ItamAssetTypesResponseSchema,
  ItamAssetsResponseSchema,
  JobStatusResponseSchema,
  JobStatusesResponseSchema,
  ListDeletedTicketsResponseSchema,
  ListTicketCollaboratorsResponseSchema,
  ListTicketEmailCCsResponseSchema,
  ListTicketFollowersResponseSchema,
  ListTicketIncidentsResponseSchema,
  ListTicketProblemsResponseSchema,
  LocaleResponseSchema,
  LocalesResponseSchema,
  MacroApplyTicketResponseSchema,
  MacroAttachmentResponseSchema,
  MacroAttachmentsResponseSchema,
  MacroCategoriesResponseSchema,
  MacroInputSchema,
  MacroObjectSchema,
  MacroResponseSchema,
  MacroUpdateManyInputSchema,
  MacrosResponseSchema,
  ManySkillBasedRoutingAttributeValuesResponseSchema,
  MostUsedMacrosResponseSchema,
  OAuthClientsResponseSchema,
  OAuthTokenResponseSchema,
  OAuthTokensDeleteManyRequestSchema,
  OAuthTokensResponseSchema,
  OauthClientResponseSchema,
  ObjectTriggerBulkUpdateItemSchema,
  ObjectTriggerDefinitionResponseSchema,
  ObjectTriggerObjectSchema,
  ObjectTriggerResponseSchema,
  ObjectTriggerUpdateObjectSchema,
  ObjectTriggersResponseSchema,
  OrganizationBatchUpdateRequestSchema,
  OrganizationBulkUpdateRequestSchema,
  OrganizationFieldRequestSchema,
  OrganizationFieldResponseSchema,
  OrganizationFieldUpdateInputSchema,
  OrganizationFieldsReorderRequestSchema,
  OrganizationFieldsResponseSchema,
  OrganizationMembershipCreateManyRequestSchema,
  OrganizationMembershipRequestSchema,
  OrganizationMembershipResponseSchema,
  OrganizationMembershipsResponseSchema,
  OrganizationMergeListResponseSchema,
  OrganizationMergeResponseSchema,
  OrganizationResponseSchema,
  OrganizationSubscriptionCreateRequestSchema,
  OrganizationSubscriptionResponseSchema,
  OrganizationSubscriptionsResponseSchema,
  OrganizationUpdateInputSchema,
  OrganizationsRelatedResponseSchema,
  OrganizationsResponseSchema,
  PaginationSchema,
  ParentTicketTasksResponseSchema,
  PermissionActionSchema,
  PermissionPoliciesResponseSchema,
  PermissionPolicyResponseSchema,
  PushNotificationDevicesRequestSchema,
  QueueRequestSchema,
  QueueResponseSchema,
  QueueUpdateInputSchema,
  QueuesReorderRequestSchema,
  QueuesResponseSchema,
  RecoverSuspendedTicketResponseSchema,
  RecoverSuspendedTicketsResponseSchema,
  RelationshipFilterDefinitionResponseSchema,
  RemoteAuthenticationsResponseSchema,
  RenewSessionResponseSchema,
  ReorderTicketFormsRequestSchema,
  RequestCreateRequestSchema,
  RequestResponseSchema,
  RequestUpdateInputSchema,
  RequestsResponseSchema,
  ResourceCollectionResponseSchema,
  ResourceCollectionsResponseSchema,
  ReverseLookupResponseSchema,
  SLAPoliciesReorderRequestSchema,
  SLAPoliciesResponseSchema,
  SLAPolicyFilterDefinitionResponseSchema,
  SLAPolicyRequestSchema,
  SLAPolicyResponseSchema,
  SLAPolicyUpdateInputSchema,
  SatisfactionRatingInputSchema,
  SatisfactionRatingResponseSchema,
  SatisfactionRatingsCountResponseSchema,
  SatisfactionRatingsResponseSchema,
  SatisfactionReasonResponseSchema,
  SatisfactionReasonsResponseSchema,
  SavedSearchInputSchema,
  SavedSearchResponseSchema,
  SavedSearchesResponseSchema,
  SearchCountResponseSchema,
  SearchExportResponseSchema,
  SearchResponseSchema,
  SecuritySettingsResponseSchema,
  SessionResponseSchema,
  SessionsResponseSchema,
  SharingAgreementCreateRequestSchema,
  SharingAgreementResponseSchema,
  SharingAgreementUpdateInputSchema,
  SharingAgreementsResponseSchema,
  SkillBasedRoutingAttributeDefinitionsSchema,
  SkillBasedRoutingAttributeResponseSchema,
  SkillBasedRoutingAttributeValueResponseSchema,
  SkillBasedRoutingAttributeValuesResponseSchema,
  SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema,
  SkillBasedRoutingAttributesResponseSchema,
  SkillBasedRoutingTicketFulfilledResponseSchema,
  SubticketCreateResponseSchema,
  SupportAddressResponseSchema,
  SupportAddressesResponseSchema,
  SuspendedTicketResponseSchema,
  SuspendedTicketsAttachmentsResponseSchema,
  SuspendedTicketsExportResponseSchema,
  SuspendedTicketsResponseSchema,
  SuspensionResponseSchema,
  TagCountResponseSchema,
  TagsByObjectIdResponseSchema,
  TagsResponseSchema,
  TargetFailureResponseSchema,
  TargetFailuresResponseSchema,
  TargetResponseSchema,
  TargetsResponseSchema,
  TaskItemInstanceResponseSchema,
  TaskItemInstancesResponseSchema,
  TaskListByTicketIdResponseSchema,
  TaskListCreateResponseSchema,
  TaskListInstanceResponseSchema,
  TaskListTemplateCreateRequestSchema,
  TaskListTemplateResponseSchema,
  TaskListTemplatesResponseSchema,
  TaskObjectLinkResponseSchema,
  TaskObjectLinksResponseSchema,
  TasksByTaskListTemplateIdResponseSchema,
  TicketAuditResponseSchema,
  TicketAuditsCountResponseSchema,
  TicketAuditsResponseNoneCursorSchema,
  TicketAuditsResponseSchema,
  TicketChatCommentRedactionResponseSchema,
  TicketCommentResponseSchema,
  TicketCommentsCountResponseSchema,
  TicketCommentsResponseSchema,
  TicketContentPinSchema,
  TicketCreateVoicemailTicketRequestSchema,
  TicketFieldCountResponseSchema,
  TicketFieldRequestSchema,
  TicketFieldResponseSchema,
  TicketFieldUpdateInputSchema,
  TicketFieldsResponseSchema,
  TicketFieldsShowManyResponseSchema,
  TicketFormRequestSchema,
  TicketFormResponseSchema,
  TicketFormStatusesCreateParamsSchema,
  TicketFormStatusesResponseSchema,
  TicketFormStatusesUpdateParamsSchema,
  TicketFormUpdateInputSchema,
  TicketFormsResponseSchema,
  TicketImportInputSchema,
  TicketMetricEventsResponseSchema,
  TicketMetricsByTicketMetricIdResponseSchema,
  TicketMetricsResponseSchema,
  TicketObjectSchema,
  TicketRelatedInformationSchema,
  TicketResponseSchema,
  TicketSkipCreationSchema,
  TicketSkipsResponseSchema,
  TicketUpdateResponseSchema,
  TicketsCreateRequestSchema,
  TicketsResponseSchema,
  TicketsUpdateRequestSchema,
  TimeBasedExportIncrementalTicketsResponseSchema,
  TimeBasedExportIncrementalUsersResponseSchema,
  TrialAccountRequestSchema,
  TrialAccountResponseSchema,
  TriggerBulkUpdateRequestSchema,
  TriggerCategoriesResponseSchema,
  TriggerCategoryRequestSchema,
  TriggerCategoryResponseSchema,
  TriggerDefinitionResponseSchema,
  TriggerLimitsResponseSchema,
  TriggerObjectSchema,
  TriggerReorderRequestSchema,
  TriggerResponseSchema,
  TriggerRevisionResponseSchema,
  TriggerRevisionsResponseSchema,
  TriggerUpdateObjectSchema,
  TriggerValidationResponseSchema,
  TriggerWithCategoryRequestSchema,
  TriggersResponseSchema,
  TwitterChannelResponseSchema,
  TwitterChannelTwicketStatusResponseSchema,
  TwitterChannelsResponseSchema,
  UpdateEmailSettingsRequestSchema,
  UserBrandSeparationInputSchema,
  UserEntitlementsFullResponseSchema,
  UserFieldOptionCreateOrUpdateInputSchema,
  UserFieldRequestSchema,
  UserFieldResponseSchema,
  UserFieldUpdateInputSchema,
  UserFieldsReorderRequestSchema,
  UserFieldsResponseSchema,
  UserIdentitiesResponseSchema,
  UserIdentityCreateInputSchema,
  UserIdentityResponseSchema,
  UserIdentityUpdateInputSchema,
  UserMigrationJobStatusResponseSchema,
  UserMoveReferencesResponseSchema,
  UserOrganizationMembershipInputSchema,
  UserPasswordRequirementsResponseSchema,
  UserRelatedResponseSchema,
  UserRequestSchema,
  UserResponseSchema,
  UserSettingsResponseSchema,
  UserSettingsUpdateRequestSchema,
  UserUpdateInputSchema,
  UserUpdateRequestSchema,
  UsersRequestSchema,
  UsersResponseSchema,
  ViewCountResponseSchema,
  ViewCountsResponseSchema,
  ViewExportResponseSchema,
  ViewPreviewCountRequestSchema,
  ViewPreviewInputSchema,
  ViewRequestSchema,
  ViewResponseSchema,
  ViewUpdateInputSchema,
  ViewsCountResponseSchema,
  ViewsResponseSchema,
  WhatsappTemplateLanguagesResponseSchema,
  WhatsappTemplateObjectSchema,
  WhatsappTemplatesResponseSchema,
  WorkspaceInputSchema,
  WorkspaceObjectSchema,
  WorkspaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2TargetTypeTargetIdRelationshipFieldsFieldIdSourceType: t.procedure
    .input(
      v.object({
        target_type: v.string(),
        target_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        field_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        source_type: v.string(),
      }),
    )
    .output(ReverseLookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountEmailSettings: t.procedure.output(EmailSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2AccountEmailSettings: t.procedure
    .input(UpdateEmailSettingsRequestSchema)
    .output(EmailSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountSettings: t.procedure
    .input(v.partial(v.object({ authenticity_token: v.string() })))
    .output(AccountSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AccountSettings: t.procedure
    .input(AccountSettingsUpdateRequestSchema)
    .output(AccountSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Accounts: t.procedure
    .input(TrialAccountRequestSchema)
    .output(TrialAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAvailable: t.procedure
    .input(v.object({ subdomain: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Activities: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          sort: v.string(),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          include: v.string(),
        }),
      ),
    )
    .output(ActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesActivityId: t.procedure
    .input(
      v.object({
        activity_id: v.pipe(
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
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesCount: t.procedure.output(ActivitiesCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2AnyChannelChannelbackReportError: t.procedure
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AnyChannelPush: t.procedure
    .output(ChannelFrameworkPushResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AnyChannelValidateToken: t.procedure
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApiTokens: t.procedure
    .input(v.partial(v.object({ include_users: v.boolean() })))
    .output(ApiTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApiTokens: t.procedure
    .input(CreateApiTokenRequestSchema)
    .output(ApiTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ApiTokensId: t.procedure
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
        api_token: v.partial(
          v.object({
            active: v.pipe(
              v.boolean(),
              v.description(
                'If set to false, deactivates the token so it can no longer authenticate API requests',
              ),
              v.metadata({ examples: [false] }),
            ),
            description: v.pipe(
              v.string(),
              v.description('The description of the token that displays in the Admin Center'),
              v.metadata({ examples: ['token 2'] }),
            ),
          }),
        ),
      }),
    )
    .output(ApiTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApiTokensId: t.procedure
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
  postApiV2ApprovalClarificationFlowMessages: t.procedure
    .input(
      v.object({
        approval_request_id: v.pipe(
          v.string(),
          v.description('The id of the approval request to add the message to'),
          v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('The content of the message'),
          v.metadata({ examples: ['Can you clarify the budget line?'] }),
        ),
        raw: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Slack rich-text blocks for the message. Only used when `via` is `SLACK`',
            ),
          ),
        ),
        via: v.optional(
          v.pipe(
            v.nullable(v.picklist(['SUPPORT', 'SLACK', ''])),
            v.description(
              'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
            ),
          ),
        ),
      }),
    )
    .output(ApprovalClarificationFlowMessagesShowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalClarificationFlowMessagesApprovalRequestId: t.procedure
    .input(v.object({ approval_request_id: v.string() }))
    .output(ApprovalClarificationFlowMessagesShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequests: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[status]': v.string(),
          'filter[assignee_user_id]': v.string(),
          'filter[assignee_group_id]': v.string(),
          before_cursor: v.string(),
          after_cursor: v.string(),
          include: v.string(),
        }),
      ),
    )
    .output(ApprovalRequestsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequests: t.procedure
    .input(ApprovalRequestCreateRequestSchema)
    .output(ApprovalRequestCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsId: t.procedure
    .input(v.object({ workflow_instance_id: v.string(), id: v.string() }))
    .output(ApprovalRequestShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsIdDecision: t.procedure
    .input(
      v.object({
        workflow_instance_id: v.string(),
        id: v.string(),
        notes: v.optional(
          v.pipe(v.string(), v.description('Optional notes to record with the decision')),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
          ),
        ),
      }),
    )
    .output(ApprovalRequestShowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdWithdraw: t.procedure
    .input(
      v.object({
        workflow_instance_id: v.string(),
        withdrawn_reason: v.pipe(
          v.string(),
          v.description('Reason provided for withdrawing the approval request(s)'),
        ),
      }),
    )
    .output(ApprovalWorkflowInstanceWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        attachment_id: v.pipe(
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
    .output(AttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        attachment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment: v.optional(AttachmentUpdateInputSchema),
      }),
    )
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        attachment_id: v.pipe(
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
  getApiV2AuditLogs: t.procedure
    .input(
      v.partial(
        v.object({
          'ids[]': v.array(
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
          'filter[source_type]': v.string(),
          'filter[source_id]': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'filter[actor_id]': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'filter[ip_address]': v.string(),
          'filter[created_at]': v.string(),
          'filter[action]': v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          sort: v.string(),
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
        }),
      ),
    )
    .output(AuditLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuditLogsAuditLogId: t.procedure
    .input(
      v.object({
        audit_log_id: v.pipe(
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
    .output(AuditLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuditLogsExport: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[source_type]': v.string(),
          'filter[source_id]': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'filter[actor_id]': v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'filter[ip_address]': v.string(),
          'filter[created_at]': v.string(),
          'filter[action]': v.string(),
        }),
      ),
    )
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutocompleteTags: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AutocompleteTags: t.procedure
    .input(
      v.partial(
        v.object({ name: v.string(), per_page: v.pipe(v.number(), v.integer(), v.minValue(1)) }),
      ),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Automations: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          active: v.boolean(),
          include: v.string(),
        }),
      ),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Automations: t.procedure
    .input(AutomationRequestSchema)
    .output(AutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutomationsAutomationId: t.procedure
    .input(
      v.object({
        automation_id: v.pipe(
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
    .output(AutomationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AutomationsAutomationId: t.procedure
    .input(
      v.object({
        automation_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        automation: AutomationUpdateInputSchema,
      }),
    )
    .output(AutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AutomationsAutomationId: t.procedure
    .input(
      v.object({
        automation_id: v.pipe(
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
  getApiV2AutomationsActive: t.procedure.output(AutomationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2AutomationsDestroyMany: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.array(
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutomationsSearch: t.procedure
    .input(
      v.object({
        query: v.string(),
        active: v.optional(v.boolean()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    )
    .output(AutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AutomationsUpdateMany: t.procedure
    .input(AutomationsUpdateManyRequestSchema)
    .output(AutomationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Bookmarks: t.procedure.output(BookmarksResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Bookmarks: t.procedure
    .input(BookmarkCreateRequestSchema)
    .output(BookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BookmarksBookmarkId: t.procedure
    .input(
      v.object({
        bookmark_id: v.pipe(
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
  getApiV2BrandAgents: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
        }),
      ),
    )
    .output(BrandAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandAgents: t.procedure
    .input(BrandAgentCreateRequestSchema)
    .output(BrandAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandAgentsBrandAgentId: t.procedure
    .input(v.object({ brand_agent_id: v.string() }))
    .output(BrandAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandAgentsBrandAgentId: t.procedure
    .input(v.object({ brand_agent_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Brands: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Traditional offset pagination page number (marked internal-only because only supported for internal/bime requests, not general public API usage)',
              ),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          assignable_from: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          include_deleted: v.boolean(),
          include: v.literal('permissions'),
        }),
      ),
    )
    .output(BrandsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Brands: t.procedure
    .input(BrandCreateRequestSchema)
    .output(BrandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandId: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(BrandResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BrandsBrandId: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        brand: v.optional(BrandObjectSchema),
      }),
    )
    .output(BrandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandsBrandId: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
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
  getApiV2BrandsBrandIdAgents: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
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
    .output(BrandAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdCheckHostMapping: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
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
    .output(HostMappingObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BrandsBrandIdLogo: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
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
    .output(BrandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandsBrandIdLogo: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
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
  getApiV2BrandsBrandIdUserMigrations: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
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
    .output(BrandUserMigrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrations: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_migration: v.object({
          direction: BrandUserMigrationDirectionSchema,
          mode: v.picklist(['manual', 'auto']),
        }),
      }),
    )
    .output(BrandUserMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationId: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
      }),
    )
    .output(BrandUserMigrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsers: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
        page: v.optional(
          v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
        status: v.optional(
          v.picklist(['not_started', 'in_progress', 'failed', 'conflicted', 'completed', 'all']),
          'not_started',
        ),
      }),
    )
    .output(BrandUserMigrationUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
        user_id: v.pipe(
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
    .output(BrandUserMigrationPreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
        user_id: v.pipe(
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
    .output(BrandUserMigrationResultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersInconsistent: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
        page: v.optional(
          v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(BrandUserMigrationInconsistenciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersMigrateMany: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
        user_ids: v.pipe(
          v.pipe(
            v.array(
              v.union([
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.maxValue(9223372036854775808n),
                ),
                v.pipe(
                  v.pipe(v.string(), v.regex(/^\s*(?:[0-9]+|-0+)\s*$/)),
                  v.description(
                    'Numeric string; the same integer bounds are enforced after coercion',
                  ),
                ),
              ]),
            ),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'One to 100 source user IDs, as integers or numeric strings. After numeric\nconversion, each ID must be between 0 and 9223372036854775807 and unique\nwithin the request. For example, [1, "01"] contains duplicate IDs and returns\n422. Missing, empty, malformed, or oversized lists return 400.\n',
          ),
        ),
      }),
    )
    .output(UserMigrationJobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersPreviewMany: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
        user_ids: v.pipe(
          v.pipe(
            v.array(
              v.union([
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.maxValue(9223372036854775808n),
                ),
                v.pipe(
                  v.pipe(v.string(), v.regex(/^\s*(?:[0-9]+|-0+)\s*$/)),
                  v.description(
                    'Numeric string; the same integer bounds are enforced after coercion',
                  ),
                ),
              ]),
            ),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'One to 100 source user IDs, as integers or numeric strings. After numeric\nconversion, each ID must be between 0 and 9223372036854775807 and unique\nwithin the request. For example, [1, "01"] contains duplicate IDs and returns\n422. Missing, empty, malformed, or oversized lists return 400.\n',
          ),
        ),
      }),
    )
    .output(UserMigrationJobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdValidations: t.procedure
    .input(
      v.object({
        brand_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        migration_id: v.string(),
      }),
    )
    .output(UserMigrationJobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsCheckHostMapping: t.procedure
    .input(v.object({ host_mapping: v.string(), subdomain: v.string() }))
    .output(HostMappingObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterMonitoredTwitterHandles: t.procedure
    .output(TwitterChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterMonitoredTwitterHandlesMonitoredTwitterHandleId: t.procedure
    .input(
      v.object({
        monitored_twitter_handle_id: v.pipe(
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
    .output(TwitterChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsTwitterTickets: t.procedure
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterTicketsCommentIdStatuses: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.optional(v.string()),
      }),
    )
    .output(TwitterChannelTwicketStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceAgentsAgentIdTicketsTicketIdDisplay: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_id: v.pipe(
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
    .output(v.pipe(v.string(), v.description('empty'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceAgentsAgentIdUsersUserIdDisplay: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_id: v.pipe(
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
    .output(v.pipe(v.string(), v.description('empty'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceTickets: t.procedure
    .input(TicketCreateVoicemailTicketRequestSchema)
    .output(TicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsWhatsappTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          integration_id: v.string(),
          is_active: v.boolean(),
          category: v.string(),
          language: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(WhatsappTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChannelsWhatsappTemplatesTemplateIdToggle: t.procedure
    .input(
      v.object({
        template_id: v.string(),
        is_active: v.pipe(
          v.boolean(),
          v.description('Whether the template should be enabled for the account'),
        ),
      }),
    )
    .output(v.partial(v.object({ whatsapp_template: WhatsappTemplateObjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsWhatsappTemplatesLanguages: t.procedure
    .input(v.partial(v.object({ integration_id: v.string() })))
    .output(WhatsappTemplateLanguagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChannelsWhatsappTemplatesToggleMany: t.procedure
    .input(
      v.object({
        is_active: v.pipe(
          v.boolean(),
          v.description('Whether the templates should be enabled for the account'),
        ),
        template_ids: v.pipe(
          v.array(v.string()),
          v.description('The WABA (WhatsApp) identifiers of the templates to update'),
        ),
      }),
    )
    .output(WhatsappTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChatFileRedactionsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        chat_id: v.pipe(
          v.string(),
          v.description('The `chat_id` in the `ChatStartedEvent` event in the ticket audit.'),
        ),
        chat_indexes: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'The array of `chat_index` in the `ChatFileAttachment` event in the ticket audit. Mandatory if `message_ids` is not used.',
            ),
          ),
        ),
        message_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The array of `message_id` in the `ChatFileAttachment` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatFileAttachment that is part of a conversation history. Mandatory if `chat_indexes` is not used.',
            ),
          ),
        ),
      }),
    )
    .output(TicketChatCommentRedactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChatRedactionsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        chat_id: v.pipe(
          v.string(),
          v.description('The `chat_id` in the `ChatStartedEvent` event in the ticket audit.'),
        ),
        chat_index: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The `chat_index` in the `ChatMessage` event in the ticket audit. Mandatory if `message_id` is not used.',
            ),
          ),
        ),
        message_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `message_id` of the `ChatMessage` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatMessage that is part of a conversation history. Mandatory if `chat_index` is not used.',
            ),
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The `message` in the `ChatMessage` event in the ticket audit. Wrap `message` with `<redact>` tags.',
          ),
        ),
      }),
    )
    .output(TicketChatCommentRedactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CommentRedactionsTicketCommentId: t.procedure
    .input(
      v.object({
        ticket_comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        external_attachment_urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Array of attachment URLs belonging to the comment to be redacted.'),
          ),
        ),
        html_body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
            ),
          ),
        ),
        ticket_id: v.pipe(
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
          v.description('The ID of the ticket.'),
        ),
      }),
    )
    .output(TicketCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CountriesJson: t.procedure
    .output(v.partial(v.object({ countries: v.array(CountryObjectSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CountriesIdJson: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ country: CountryObjectSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjects: t.procedure
    .input(v.partial(v.object({ include_ui_path: v.boolean() })))
    .output(CustomObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjects: t.procedure
    .input(CustomObjectsCreateRequestSchema)
    .output(CustomObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        include_permissions_metadata: v.optional(v.boolean()),
        include_ui_path: v.optional(v.boolean()),
      }),
    )
    .output(CustomObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(v.object({ custom_object_key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        custom_object: v.optional(CustomObjectUpdateInputSchema),
      }),
    )
    .output(CustomObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRules: t.procedure
    .input(v.object({ custom_object_key: v.string() }))
    .output(AccessRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyAccessRules: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        access_rule: v.optional(
          v.partial(
            v.object({
              conditions: v.pipe(
                v.partial(
                  v.object({
                    all: v.pipe(
                      v.array(AccessRuleConditionSchema),
                      v.description('All conditions must be true (AND logic)'),
                    ),
                    any: v.pipe(
                      v.array(AccessRuleConditionSchema),
                      v.description('Any condition can be true (OR logic)'),
                    ),
                  }),
                ),
                v.description('The conditions that define when this rule applies'),
              ),
              description: v.pipe(
                v.string(),
                v.description('A description of what this access rule does'),
                v.metadata({
                  examples: [
                    'Access rule that limits access to orders created by the current user',
                  ],
                }),
              ),
              title: v.pipe(
                v.string(),
                v.description('The title of the access rule'),
                v.metadata({ examples: ['Orders Created by Current User'] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(AccessRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(v.object({ custom_object_key: v.string(), id: v.string() }))
    .output(AccessRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(v.object({ custom_object_key: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        id: v.string(),
        access_rule: v.optional(
          v.partial(
            v.object({
              conditions: v.pipe(
                v.partial(
                  v.object({
                    all: v.pipe(
                      v.array(AccessRuleConditionSchema),
                      v.description('All conditions must be true (AND logic)'),
                    ),
                    any: v.pipe(
                      v.array(AccessRuleConditionSchema),
                      v.description('Any condition can be true (OR logic)'),
                    ),
                  }),
                ),
                v.description('The conditions that define when this rule applies'),
              ),
              description: v.pipe(
                v.string(),
                v.description('A description of what this access rule does'),
                v.metadata({ examples: ['Access rule for orders above a certain value'] }),
              ),
              title: v.pipe(
                v.string(),
                v.description('The title of the access rule'),
                v.metadata({ examples: ['High Value Orders'] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(AccessRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRulesDefinitions: t.procedure
    .input(v.object({ custom_object_key: v.string() }))
    .output(AccessRuleDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyFields: t.procedure
    .input(
      v.object({ custom_object_key: v.string(), include_standard_fields: v.optional(v.boolean()) }),
    )
    .output(CustomObjectFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyFields: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        custom_object_field: v.optional(CustomObjectFieldSchema),
      }),
    )
    .output(CustomObjectFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        custom_object_field_key_or_id: v.string(),
        include_standard_fields: v.optional(v.boolean()),
      }),
    )
    .output(CustomObjectFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(v.object({ custom_object_key: v.string(), custom_object_field_key_or_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        custom_object_field_key_or_id: v.string(),
        custom_object_field: v.optional(CustomObjectFieldUpdateInputSchema),
      }),
    )
    .output(CustomObjectFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyFieldsReorder: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        custom_object_field_ids: v.pipe(
          v.array(v.string()),
          v.description("The ids of the object's custom fields, in the desired order. Required"),
        ),
      }),
    )
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyJobs: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        job: v.optional(
          v.partial(
            v.object({
              action: v.string(),
              items: v.pipe(
                v.array(v.union([CustomObjectRecordSchema, v.string()])),
                v.description(
                  'An array of record objects for job actions that create, update, or set. An array of strings for job actions that delete.',
                ),
              ),
              unique_field_key: v.pipe(
                v.string(),
                v.description(
                  'The key of the unique field that identifies the records. Required for the `create_or_update_by_unique_field` and `delete_by_unique_field` actions.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(CustomObjectRecordsJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyLimitsFieldLimit: t.procedure
    .input(v.object({ custom_object_key: v.string() }))
    .output(CustomObjectLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyPermissionPolicies: t.procedure
    .input(v.object({ custom_object_key: v.string() }))
    .output(PermissionPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId: t.procedure
    .input(v.object({ custom_object_key: v.string(), id: v.string() }))
    .output(PermissionPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        id: v.string(),
        policy: v.optional(
          v.partial(
            v.object({
              records: v.pipe(
                v.partial(
                  v.object({
                    create: PermissionActionSchema,
                    delete: PermissionActionSchema,
                    read: PermissionActionSchema,
                    update: PermissionActionSchema,
                  }),
                ),
                v.description('Permission settings for different record operations'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(PermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        'filter[ids]': v.optional(v.string()),
        'filter[external_ids]': v.optional(v.string()),
        sort: v.optional(v.string()),
        'page[before]': v.optional(v.string()),
        'page[after]': v.optional(v.string()),
        'page[size]': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        custom_object_record: v.optional(CustomObjectRecordSchema),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        external_id: v.optional(v.string()),
        name: v.optional(v.string()),
        unique_field_value: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        external_id: v.optional(v.string()),
        name: v.optional(v.string()),
        unique_field_value: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        ),
        custom_object_record: v.optional(CustomObjectRecordSchema),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(v.object({ custom_object_key: v.string(), custom_object_record_id: v.string() }))
    .output(CustomObjectRecordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(v.object({ custom_object_key: v.string(), custom_object_record_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        custom_object_record_id: v.string(),
        custom_object_record: v.optional(
          v.pipe(
            v.union([CustomObjectRecordUpdateInputSchema, v.nullable(v.any())]),
            v.description(
              'The record attributes to update. `null` is accepted and is a no-op — the record is returned unchanged with a 200',
            ),
          ),
        ),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments: t.procedure
    .input(v.object({ custom_object_key: v.string(), record_id: v.string() }))
    .output(CustomObjectRecordAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments: t.procedure
    .input(v.object({ custom_object_key: v.string(), record_id: v.string() }))
    .output(CustomObjectRecordAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        record_id: v.string(),
        id: v.string(),
        custom_object_record_attachment: v.object({
          malware_access_override: v.pipe(
            v.boolean(),
            v.description(
              'If true, allows access to an attachment flagged as malware. If false, blocks access to such an attachment.',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      }),
    )
    .output(CustomObjectRecordAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId: t.procedure
    .input(v.object({ custom_object_key: v.string(), record_id: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdDownload: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        record_id: v.string(),
        id: v.string(),
        inline: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsAutocomplete: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        name: v.optional(v.string()),
        'page[before]': v.optional(v.string()),
        'page[after]': v.optional(v.string()),
        'page[size]': v.optional(v.pipe(v.number(), v.integer())),
        field_id: v.optional(v.string()),
        source: v.optional(v.string()),
        'filter[dynamic_values]': v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [{ ticket_brand_id: 456, ticket_fields_123: 123 }] }),
          ),
        ),
        requester_id: v.optional(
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
        assignee_id: v.optional(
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
        organization_id: v.optional(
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
    .output(CustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsCount: t.procedure
    .input(v.object({ custom_object_key: v.string() }))
    .output(
      v.partial(
        v.object({
          count: v.record(
            v.string(),
            v.partial(
              v.object({
                refreshed_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The time the last count was performed'),
                  v.metadata({ readOnly: true }),
                ),
                value: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of records at the time of the latest count operation'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsSearch: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        query: v.optional(v.string()),
        sort: v.optional(v.string()),
        'page[before]': v.optional(v.string()),
        'page[after]': v.optional(v.string()),
        'page[size]': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecordsSearch: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        query: v.optional(v.string()),
        sort: v.optional(v.string()),
        'page[before]': v.optional(v.string()),
        'page[after]': v.optional(v.string()),
        'page[size]': v.optional(v.pipe(v.number(), v.integer())),
        body: v.union([
          CustomObjectRecordsFilteredSearchRequestBasicSchema,
          CustomObjectRecordsFilteredSearchRequestComplexSchema,
        ]),
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsShowByUniqueIdentifier: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        external_id: v.optional(v.string()),
        name: v.optional(v.string()),
        unique_field_value: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        ),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        external_id: v.optional(v.string()),
        name: v.optional(v.string()),
        unique_field_value: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        ),
        custom_object_record: v.optional(CustomObjectRecordSchema),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        external_id: v.optional(v.string()),
        name: v.optional(v.string()),
        unique_field_value: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({ examples: [{ vin: '1HGCM82633A004352' }] }),
          ),
        ),
        custom_object_record: v.optional(CustomObjectRecordSchema),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggers: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        active: v.optional(v.boolean()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyTriggers: t.procedure
    .input(
      v.object({ custom_object_key: v.string(), trigger: v.optional(ObjectTriggerObjectSchema) }),
    )
    .output(ObjectTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        trigger_id: v.pipe(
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
    .output(ObjectTriggerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        trigger_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        trigger: v.optional(ObjectTriggerUpdateObjectSchema),
      }),
    )
    .output(ObjectTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        trigger_id: v.pipe(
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
  getApiV2CustomObjectsCustomObjectKeyTriggersActive: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersDefinitions: t.procedure
    .input(v.object({ custom_object_key: v.string() }))
    .output(ObjectTriggerDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyTriggersDestroyMany: t.procedure
    .input(v.object({ custom_object_key: v.string(), ids: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersSearch: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        query: v.optional(v.string()),
        filter: v.optional(v.string()),
        active: v.optional(v.boolean()),
        sort: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyTriggersUpdateMany: t.procedure
    .input(
      v.object({
        custom_object_key: v.string(),
        triggers: v.optional(v.array(ObjectTriggerBulkUpdateItemSchema)),
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsLimitsObjectLimit: t.procedure
    .output(CustomObjectLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsLimitsRecordLimit: t.procedure
    .output(CustomObjectLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomRoles: t.procedure.output(CustomRolesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2CustomRoles: t.procedure.output(CustomRoleResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      v.object({
        custom_role_id: v.pipe(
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
    .output(CustomRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      v.object({
        custom_role_id: v.pipe(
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
    .output(CustomRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      v.object({
        custom_role_id: v.pipe(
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
  putApiV2CustomStatusDefault: t.procedure
    .input(BulkUpdateDefaultCustomStatusRequestSchema)
    .output(BulkUpdateDefaultCustomStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatuses: t.procedure
    .input(
      v.partial(
        v.object({ status_categories: v.string(), active: v.boolean(), default: v.boolean() }),
      ),
    )
    .output(CustomStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomStatuses: t.procedure
    .input(CustomStatusCreateRequestSchema)
    .output(CustomStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      v.object({
        custom_status_id: v.pipe(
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
    .output(CustomStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      v.object({
        custom_status_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        custom_status: v.optional(CustomStatusUpdateInputSchema),
      }),
    )
    .output(CustomStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      v.object({
        custom_status_id: v.pipe(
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
  postApiV2CustomStatusesCustomStatusIdTicketFormStatuses: t.procedure
    .input(
      v.object({
        custom_status_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_form_status: v.optional(
          v.array(
            v.partial(
              v.object({
                ticket_form_id: v.pipe(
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
                  v.description('The id of the ticket form'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
          ),
        ),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatusesShowMany: t.procedure
    .input(v.partial(v.object({ ids: v.string() })))
    .output(CustomStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedTickets: t.procedure
    .input(
      v.partial(
        v.object({
          sort_by: v.picklist([
            'id',
            'subject',
            'deleted_at',
            'created_at',
            'updated_at',
            'status',
            'requester',
            'requester.name',
            'group',
            'assignee',
            'assignee.name',
          ]),
          sort_order: v.picklist(['asc', 'desc']),
          support_type_scope: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
        }),
      ),
    )
    .output(ListDeletedTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedTicketsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletedTicketsTicketIdRestore: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedTicketsDestroyMany: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletedTicketsRestoreMany: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsers: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1)),
          order: v.picklist(['asc', 'desc', 'ASC', 'DESC']),
        }),
      ),
    )
    .output(DeletedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsersDeletedUserId: t.procedure
    .input(
      v.object({
        deleted_user_id: v.pipe(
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
    .output(DeletedUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedUsersDeletedUserId: t.procedure
    .input(
      v.object({
        deleted_user_id: v.pipe(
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
    .output(DeletedUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsersCount: t.procedure.output(CountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2DeletionSchedules: t.procedure
    .output(v.partial(v.object({ deletion_schedules: v.array(DeletionScheduleSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DeletionSchedules: t.procedure
    .input(v.partial(v.object({ deletion_schedule: DeletionScheduleSchema })))
    .output(v.partial(v.object({ deletion_schedule: DeletionScheduleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      v.object({
        deletion_schedule_id: v.pipe(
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
    .output(v.partial(v.object({ deletion_schedule: DeletionScheduleSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      v.object({
        deletion_schedule_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        deletion_schedule: v.optional(DeletionScheduleSchema),
      }),
    )
    .output(v.partial(v.object({ deletion_schedule: DeletionScheduleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      v.object({
        deletion_schedule_id: v.pipe(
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
  getApiV2DynamicContentItems: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
        }),
      ),
    )
    .output(DynamicContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DynamicContentItems: t.procedure
    .input(DynamicContentRequestSchema)
    .output(DynamicContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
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
    .output(DynamicContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        item: DynamicContentUpdateInputSchema,
      }),
    )
    .output(DynamicContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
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
  getApiV2DynamicContentItemsDynamicContentItemIdVariants: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        sort: v.optional(v.string()),
      }),
    )
    .output(DynamicContentVariantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DynamicContentItemsDynamicContentItemIdVariants: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        variant: DynamicContentVariantInputSchema,
      }),
    )
    .output(DynamicContentVariantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        dynamic_content_variant_id: v.pipe(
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
    .output(DynamicContentVariantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        dynamic_content_variant_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        variant: v.pipe(
          v.union([DynamicContentVariantUpdateInputSchema, v.nullable(v.object({}))]),
          v.description(
            'The attributes to update. `null` is accepted and is a no-op — the variant is returned unchanged with a 200',
          ),
        ),
      }),
    )
    .output(DynamicContentVariantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        dynamic_content_variant_id: v.pipe(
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
  postApiV2DynamicContentItemsDynamicContentItemIdVariantsCreateMany: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        variants: v.pipe(
          v.pipe(v.array(DynamicContentVariantInputSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'The variants to create. The request is rejected with a 400 if the array is missing or empty, or if it holds more than 100 variants —\nthe shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are created by a background job, so each one succeeds or fails\nindependently: a variant with a missing or invalid attribute fails on its own rather than failing the request. Check the returned job\nstatus for the per-variant result\n',
          ),
        ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsUpdateMany: t.procedure
    .input(
      v.object({
        dynamic_content_item_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        variants: v.pipe(
          v.pipe(
            v.array(DynamicContentVariantBulkUpdateItemSchema),
            v.minLength(1),
            v.maxLength(100),
          ),
          v.description(
            'The variants to update, each identified by its id. The request is rejected with a 400 if the array is missing or empty, or if it holds\nmore than 100 variants — the shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are updated by a background job, so each one\nsucceeds or fails independently — check the returned job status for the per-variant result\n',
          ),
        ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsShowMany: t.procedure
    .input(v.partial(v.object({ identifiers: v.string() })))
    .output(DynamicContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotifications: t.procedure
    .input(
      v.object({
        filter: v.partial(
          v.object({
            comment_id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            notification_id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            ticket_id: v.pipe(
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
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(EmailNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotificationsNotificationId: t.procedure
    .input(
      v.object({
        notification_id: v.pipe(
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
    .output(EmailNotificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotificationsShowMany: t.procedure
    .input(
      v.partial(v.object({ ids: v.string(), comment_ids: v.string(), ticket_ids: v.string() })),
    )
    .output(EmailNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EndUsersUserIdIdentities: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        'type[]': v.optional(v.array(v.picklist(['email', 'phone_number']))),
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EndUsersUserIdIdentities: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        'type[]': v.optional(v.array(v.picklist(['email', 'phone_number']))),
        brand_id: v.optional(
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
        identity: EndUserIdentityCreateInputSchema,
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EndUsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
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
    .output(UserIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EndUsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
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
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdMakePrimary: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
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
    .output(UserIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdRequestVerification: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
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
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupMemberships: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          include: v.string(),
        }),
      ),
    )
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GroupMemberships: t.procedure
    .input(CreateGroupMembershipRequestSchema)
    .output(GroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupMembershipsGroupMembershipId: t.procedure
    .input(
      v.object({
        group_membership_id: v.pipe(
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
    .output(GroupMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupMembershipsGroupMembershipId: t.procedure
    .input(
      v.object({
        group_membership_id: v.pipe(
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
  getApiV2GroupMembershipsAssignable: t.procedure
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GroupMembershipsCreateMany: t.procedure
    .input(BulkCreateGroupMembershipsRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupMembershipsDestroyMany: t.procedure
    .input(v.partial(v.object({ ids: v.string() })))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupSlasPolicies: t.procedure.output(GroupSLAPoliciesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2GroupSlasPolicies: t.procedure
    .input(GroupSLAPolicyRequestSchema)
    .output(GroupSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(v.object({ group_sla_policy_id: v.string() }))
    .output(GroupSLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(
      v.object({
        group_sla_policy_id: v.string(),
        group_sla_policy: GroupSLAPolicyUpdateInputSchema,
      }),
    )
    .output(GroupSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(v.object({ group_sla_policy_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupSlasPoliciesDefinitions: t.procedure
    .output(GroupSLAPolicyFilterDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupSlasPoliciesReorder: t.procedure
    .input(GroupSLAPolicyReorderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Groups: t.procedure
    .input(
      v.partial(
        v.object({
          exclude_deleted: v.boolean(),
          include: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          include_boundary_indicators: v.boolean(),
          include_item_cursors: v.boolean(),
        }),
      ),
    )
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Groups: t.procedure
    .input(CreateGroupRequestSchema)
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group: v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The description of the group'),
              v.metadata({ examples: ['Handles all customer support tickets'] }),
            ),
            is_public: v.pipe(
              v.boolean(),
              v.description(
                "If true, the group is public.\nIf false, the group is private.\nYou can't change a private group to a public group\n",
              ),
              v.metadata({ examples: [true] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the group'),
              v.metadata({ examples: ['Updated Support Team'] }),
            ),
          }),
        ),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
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
  getApiV2GroupsGroupIdMemberships: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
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
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdMembershipsAssignable: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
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
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        role: v.optional(v.string()),
        'role[]': v.optional(v.array(v.string())),
        permission_set: v.optional(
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
        external_id: v.optional(v.string()),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdUsersCount: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        role: v.optional(v.string()),
        'role[]': v.optional(v.array(v.string())),
        permission_set: v.optional(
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
    .output(CountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsAssignable: t.procedure.output(GroupsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2GroupsAutocomplete: t.procedure
    .input(v.object({ name: v.string() }))
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsAvailableAgents: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
          include_boundary_indicators: v.boolean(),
          include_item_cursors: v.boolean(),
        }),
      ),
    )
    .output(AvailableAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsCount: t.procedure.output(GroupsCountObjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2GroupsDefault: t.procedure.output(GroupResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2ImportsTickets: t.procedure
    .input(
      v.partial(v.object({ archive_immediately: v.boolean(), ticket: TicketImportInputSchema })),
    )
    .output(TicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ImportsTicketsCreateMany: t.procedure
    .input(
      v.partial(
        v.object({ archive_immediately: v.boolean(), tickets: v.array(TicketImportInputSchema) }),
      ),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalIncrementalResourceSample: t.procedure
    .input(
      v.object({ start_time: v.pipe(v.number(), v.integer()), incremental_resource: v.string() }),
    )
    .output(TimeBasedExportIncrementalTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalCustomObjectsCustomObjectKeyCursor: t.procedure
    .input(
      v.object({
        start_time: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.string()),
        custom_object_key: v.string(),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          1000,
        ),
        'filter[exclude_deleted]': v.optional(v.boolean(), false),
      }),
    )
    .output(IncrementalCustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalOrganizations: t.procedure
    .input(
      v.object({
        start_time: v.pipe(v.number(), v.integer()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ExportIncrementalOrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalRoutingAttributeValues: t.procedure
    .output(IncrementalSkillBasedRoutingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalRoutingAttributes: t.procedure
    .output(IncrementalSkillBasedRoutingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalRoutingInstanceValues: t.procedure
    .output(IncrementalSkillBasedRoutingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketEvents: t.procedure
    .input(
      v.object({
        start_time: v.pipe(v.number(), v.integer()),
        support_type_scope: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    )
    .output(ExportIncrementalTicketEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketMetricEvents: t.procedure
    .input(
      v.object({
        start_time: v.pipe(v.number(), v.integer()),
        include_changes: v.optional(v.boolean()),
        exclude_deleted: v.optional(v.boolean()),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
      }),
    )
    .output(TicketMetricEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTickets: t.procedure
    .input(
      v.object({
        start_time: v.pipe(v.number(), v.integer()),
        support_type_scope: v.optional(v.string()),
      }),
    )
    .output(TimeBasedExportIncrementalTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketsCursor: t.procedure
    .input(
      v.partial(
        v.object({
          start_time: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
          support_type_scope: v.string(),
        }),
      ),
    )
    .output(CursorBasedExportIncrementalTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalUsers: t.procedure
    .input(
      v.object({
        start_time: v.pipe(v.number(), v.integer()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(TimeBasedExportIncrementalUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalUsersCursor: t.procedure
    .input(
      v.partial(
        v.object({
          start_time: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(CursorBasedExportIncrementalUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypes: t.procedure
    .output(ItamAssetTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetTypes: t.procedure
    .input(ItamAssetTypeCreateRequestSchema)
    .output(ItamAssetTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(v.object({ asset_type_id: v.string() }))
    .output(ItamAssetTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(v.object({ asset_type_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(
      v.object({
        asset_type_id: v.string(),
        asset_type: v.optional(
          v.partial(
            v.object({
              description: v.pipe(
                v.nullable(v.string()),
                v.description('A description of the asset type'),
              ),
              external_id: v.pipe(
                v.nullable(v.string()),
                v.description('An id you can use to link asset types to external data'),
              ),
              name: v.pipe(v.string(), v.description('A unique display name for the asset type')),
              photo: v.pipe(
                v.nullable(v.any()),
                v.description(
                  'Sets or removes the asset type\'s icon. Setting an icon requires a `multipart/form-data` request with a file field named `asset_type[photo][uploaded_data]` — see the "Adding a photo" code sample. Pass `null` to remove the existing icon via a normal JSON request.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(ItamAssetTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFields: t.procedure
    .input(v.object({ asset_type_id: v.string() }))
    .output(ItamAssetTypeFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFieldsAssetTypeFieldId: t.procedure
    .input(
      v.object({
        asset_type_id: v.string(),
        asset_type_field_id: v.pipe(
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
    .output(ItamAssetFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssets: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          'filter[ids]': v.string(),
          'filter[external_ids]': v.string(),
        }),
      ),
    )
    .output(ItamAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssets: t.procedure
    .input(ItamAssetCreateRequestSchema)
    .output(ItamAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(v.object({ asset_id: v.string() }))
    .output(ItamAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(v.object({ asset_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(
      v.object({
        asset_id: v.string(),
        asset: v.pipe(
          v.partial(
            v.object({
              asset_tag: v.pipe(v.nullable(v.string()), v.description('The tag for the asset')),
              asset_type_id: v.pipe(v.string(), v.description('Id of the asset type')),
              custom_field_values: v.pipe(
                v.nullable(v.any()),
                v.description(
                  "Custom asset field keys and values. Only the supplied keys are updated. The keys must be custom fields applicable to the asset's asset type. A `null` for the object itself is accepted and leaves every custom field value untouched, as is `{}`. A `null` against an individual key is the opposite - it clears that field's value, unless the field is required, in which case the update is rejected",
                ),
              ),
              external_id: v.pipe(
                v.nullable(v.string()),
                v.description('An id you can use to link an asset to external data'),
              ),
              location_id: v.pipe(
                v.nullable(v.string()),
                v.description('Id of the asset location'),
              ),
              manufacturer: v.pipe(
                v.nullable(v.string()),
                v.description("The asset's manufacturer name"),
              ),
              model: v.pipe(v.nullable(v.string()), v.description("The asset's model name")),
              name: v.pipe(
                v.string(),
                v.description('Display name for the asset. Cannot be set to an empty value'),
              ),
              notes: v.pipe(v.nullable(v.string()), v.description("The asset's notes")),
              organization_id: v.pipe(
                v.nullable(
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
                v.description('Id of the organization the asset is associated with'),
              ),
              purchase_cost: v.pipe(
                v.nullable(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                ),
                v.description("The asset's purchase cost"),
              ),
              purchase_date: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
                v.description("The asset's purchase date"),
              ),
              serial_number: v.pipe(
                v.nullable(v.string()),
                v.description("The asset's serial number"),
              ),
              status_id: v.pipe(v.string(), v.description('Id of current status of the asset')),
              user_id: v.pipe(
                v.nullable(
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
                v.description('Id of the user the asset is assigned to'),
              ),
              vendor: v.pipe(v.nullable(v.string()), v.description("The asset's vendor name")),
              warranty_expiration: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
                v.description("The asset's warranty expiration date"),
              ),
            }),
          ),
          v.description(
            'Only the supplied properties are updated. Properties omitted from the request keep their current values',
          ),
        ),
      }),
    )
    .output(ItamAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetsJobs: t.procedure
    .input(ItamAssetBulkJobRequestSchema)
    .output(ItamAssetBulkJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetsSearch: t.procedure
    .input(
      v.object({
        query: v.string(),
        sort: v.optional(v.string()),
        'page[before]': v.optional(v.string()),
        'page[after]': v.optional(v.string()),
        'page[size]': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ItamAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetsSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        sort: v.optional(v.string()),
        'page[before]': v.optional(v.string()),
        'page[after]': v.optional(v.string()),
        'page[size]': v.optional(v.pipe(v.number(), v.integer())),
        body: v.union([
          ItamAssetFilteredSearchRequestBasicSchema,
          ItamAssetFilteredSearchRequestComplexSchema,
        ]),
      }),
    )
    .output(ItamAssetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementFields: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(ItamAssetFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementFields: t.procedure
    .input(ItamAssetFieldGlobalCreateRequestSchema)
    .output(ItamAssetFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementFieldsId: t.procedure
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
    .output(ItamAssetFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementFieldsId: t.procedure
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
  patchApiV2ItAssetManagementFieldsId: t.procedure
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
        asset_type_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.picklist(['all', 'none'])]),
            v.description(
              'Array of asset type ids, "all", or "none". If "none", the field isn\'t attached to any asset type.',
            ),
          ),
        ),
        field: v.optional(ItamAssetFieldSchema),
      }),
    )
    .output(ItamAssetFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementLocations: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(ItamAssetLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementLocations: t.procedure
    .input(ItamAssetLocationCreateRequestSchema)
    .output(ItamAssetLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(v.object({ location_id: v.string() }))
    .output(ItamAssetLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(v.object({ location_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(
      v.object({
        location_id: v.string(),
        location: v.optional(
          v.partial(
            v.object({
              external_id: v.pipe(
                v.nullable(v.string()),
                v.description('An id you can use to connect a location to external data'),
              ),
              name: v.pipe(v.string(), v.description('Display name for the location')),
            }),
          ),
        ),
      }),
    )
    .output(ItamAssetLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementStatuses: t.procedure
    .output(ItamAssetStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementStatuses: t.procedure
    .input(ItamAssetStatusCreateRequestSchema)
    .output(ItamAssetStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(v.object({ status_id: v.string() }))
    .output(ItamAssetStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(v.object({ status_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(
      v.object({
        status_id: v.string(),
        status: v.optional(
          v.partial(
            v.object({
              description: v.pipe(
                v.nullable(v.string()),
                v.description('Description of the status'),
              ),
              external_id: v.pipe(
                v.nullable(v.string()),
                v.description('An id you can use to connect a status to external data'),
              ),
              name: v.pipe(v.string(), v.description('Display name for the status')),
            }),
          ),
        ),
      }),
    )
    .output(ItamAssetStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatuses: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(JobStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatusesJobStatusId: t.procedure
    .input(v.object({ job_status_id: v.string() }))
    .output(v.union([JobStatusResponseSchema, UserMigrationJobStatusResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatusesShowMany: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(JobStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Locales: t.procedure.output(LocalesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2LocalesLocaleId: t.procedure
    .input(v.object({ locale_id: v.string() }))
    .output(LocaleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocalesAgent: t.procedure.output(LocalesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2LocalesCurrent: t.procedure.output(LocaleResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2LocalesDetectBestLocale: t.procedure.output(LocaleResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2LocalesPublic: t.procedure.output(LocalesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Macros: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.string(),
          access: v.string(),
          active: v.boolean(),
          category: v.pipe(v.number(), v.integer()),
          group_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          only_viewable: v.boolean(),
          sort_by: v.string(),
          sort_order: v.string(),
          sort: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
        }),
      ),
    )
    .output(MacrosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Macros: t.procedure
    .input(v.partial(v.object({ macro: MacroInputSchema })))
    .output(v.partial(v.object({ macro: MacroObjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMacroId: t.procedure
    .input(
      v.object({
        macro_id: v.pipe(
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
    .output(MacroResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2MacrosMacroId: t.procedure
    .input(
      v.object({
        macro_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        macro: v.optional(MacroInputSchema),
      }),
    )
    .output(v.partial(v.object({ macro: MacroObjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MacrosMacroId: t.procedure
    .input(
      v.object({
        macro_id: v.pipe(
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
  getApiV2MacrosMacroIdApply: t.procedure
    .input(
      v.object({
        macro_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        normalize_comment: v.optional(v.boolean()),
      }),
    )
    .output(MacroApplyTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMacroIdAttachments: t.procedure
    .input(
      v.object({
        macro_id: v.pipe(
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
    .output(MacroAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MacrosMacroIdAttachments: t.procedure
    .input(
      v.object({
        macro_id: v.pipe(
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
    .output(MacroAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosActions: t.procedure
    .output(v.partial(v.object({ actions: v.array(v.any()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosActive: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.string(),
          access: v.string(),
          category: v.pipe(v.number(), v.integer()),
          group_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sort_by: v.string(),
          sort_order: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
        }),
      ),
    )
    .output(MacrosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MacrosAttachments: t.procedure.output(MacroAttachmentResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2MacrosAttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        attachment_id: v.pipe(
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
    .output(MacroAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosAttachmentsAttachmentIdContent: t.procedure
    .input(
      v.object({
        attachment_id: v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosCategories: t.procedure.output(MacroCategoriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2MacrosDefinitions: t.procedure
    .output(
      v.partial(v.object({ definitions: v.partial(v.object({ actions: v.array(v.any()) })) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MacrosDestroyMany: t.procedure
    .input(
      v.object({
        ids: v.array(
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
  getApiV2MacrosGroups: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
        }),
      ),
    )
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMostUsed: t.procedure.output(MostUsedMacrosResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2MacrosNew: t.procedure
    .input(
      v.object({
        macro_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_id: v.pipe(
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
    .output(MacroResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosSearch: t.procedure
    .input(
      v.object({
        include: v.optional(v.string()),
        access: v.optional(v.string()),
        active: v.optional(v.boolean()),
        category: v.optional(v.pipe(v.number(), v.integer())),
        group_id: v.optional(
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
        only_viewable: v.optional(v.boolean()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        query: v.string(),
      }),
    )
    .output(MacrosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2MacrosUpdateMany: t.procedure
    .input(MacroUpdateManyInputSchema)
    .output(MacrosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClients: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    )
    .output(OAuthClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OauthClients: t.procedure.output(OauthClientResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2OauthClientsOauthClientId: t.procedure
    .input(
      v.object({
        oauth_client_id: v.pipe(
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
    .output(OauthClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OauthClientsOauthClientId: t.procedure
    .input(
      v.object({
        oauth_client_id: v.pipe(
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
    .output(OauthClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthClientsOauthClientId: t.procedure
    .input(
      v.object({
        oauth_client_id: v.pipe(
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
  putApiV2OauthClientsOauthClientIdGenerateSecret: t.procedure
    .input(
      v.object({
        oauth_client_id: v.pipe(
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
    .output(OauthClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClients: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    )
    .output(GlobalClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClientsGlobalClientId: t.procedure
    .input(
      v.object({
        global_client_id: v.pipe(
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
    .output(GlobalClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClientsTokenSummary: t.procedure
    .input(
      v.partial(
        v.object({
          global_client_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          include_expired: v.boolean(),
        }),
      ),
    )
    .output(GlobalClientsTokenSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthTokens: t.procedure
    .input(
      v.partial(
        v.object({
          client_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          global_client_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          all: v.boolean(),
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    )
    .output(OAuthTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthTokensOauthTokenId: t.procedure
    .input(
      v.object({
        oauth_token_id: v.pipe(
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
    .output(OAuthTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthTokensOauthTokenId: t.procedure
    .input(
      v.object({
        oauth_token_id: v.pipe(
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
  getApiV2OauthTokensCurrent: t.procedure.output(OAuthTokenResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2OauthTokensCurrent: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2OauthTokensDeleteMany: t.procedure
    .input(OAuthTokensDeleteManyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationFields: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          resolve_dc: v.boolean(),
        }),
      ),
    )
    .output(OrganizationFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationFields: t.procedure
    .input(OrganizationFieldRequestSchema)
    .output(OrganizationFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      v.object({
        organization_field_id: v.union([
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
          v.string(),
        ]),
      }),
    )
    .output(OrganizationFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      v.object({
        organization_field_id: v.union([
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
          v.string(),
        ]),
        organization_field: v.optional(OrganizationFieldUpdateInputSchema),
      }),
    )
    .output(OrganizationFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      v.object({
        organization_field_id: v.union([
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
          v.string(),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationFieldsReorder: t.procedure
    .input(OrganizationFieldsReorderRequestSchema)
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMemberships: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          include: v.string(),
        }),
      ),
    )
    .output(OrganizationMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationMemberships: t.procedure
    .input(OrganizationMembershipRequestSchema)
    .output(OrganizationMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      v.object({
        organization_membership_id: v.pipe(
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
    .output(OrganizationMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      v.object({
        organization_membership_id: v.pipe(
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
  postApiV2OrganizationMembershipsCreateMany: t.procedure
    .input(OrganizationMembershipCreateManyRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationMembershipsDestroyMany: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.array(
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
      ),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMergesOrganizationMergeId: t.procedure
    .input(v.object({ organization_merge_id: v.string() }))
    .output(OrganizationMergeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationSubscriptions: t.procedure
    .output(OrganizationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationSubscriptions: t.procedure
    .input(OrganizationSubscriptionCreateRequestSchema)
    .output(OrganizationSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationSubscriptionsOrganizationSubscriptionId: t.procedure
    .input(
      v.object({
        organization_subscription_id: v.pipe(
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
    .output(OrganizationSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationSubscriptionsOrganizationSubscriptionId: t.procedure
    .input(
      v.object({
        organization_subscription_id: v.pipe(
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
  getApiV2Organizations: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          include_boundary_indicators: v.boolean(),
          include_item_cursors: v.boolean(),
        }),
      ),
    )
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Organizations: t.procedure
    .input(CreateOrganizationRequestSchema)
    .output(OrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
        include_boundary_indicators: v.optional(v.boolean()),
        include_item_cursors: v.optional(v.boolean()),
      }),
    )
    .output(OrganizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization: v.optional(OrganizationUpdateInputSchema),
      }),
    )
    .output(OrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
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
  postApiV2OrganizationsOrganizationIdMerge: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_merge: v.optional(
          v.partial(
            v.object({
              winner_id: v.pipe(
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
                v.description('The id of the winning organization.'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(OrganizationMergeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdMerges: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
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
    .output(OrganizationMergeListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdOrganizationMemberships: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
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
    .output(OrganizationMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdRelated: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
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
    .output(OrganizationsRelatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdRequests: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
      }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdSubscriptions: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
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
    .output(OrganizationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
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
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        safe_update: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.nullable(v.array(v.string())), v.string()]),
            v.description(
              'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
            ),
            v.metadata({ examples: [['customer']] }),
          ),
        ),
        updated_stamp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        via: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  author_zrn: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
                    ),
                    v.metadata({ writeOnly: true }),
                  ),
                  channel: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.nullable(v.array(v.string())), v.string()]),
            v.description(
              'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
            ),
            v.metadata({ examples: [['important']] }),
          ),
        ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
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
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTickets: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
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
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTicketsCount: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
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
    .output(
      v.partial(
        v.object({
          count: v.partial(
            v.object({
              refreshed_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              value: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdUsers: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        role: v.optional(v.string()),
        'role[]': v.optional(v.array(v.string())),
        permission_set: v.optional(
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
        external_id: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['id', 'name', 'created_at', 'updated_at'])),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdUsersCount: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        role: v.optional(v.string()),
        'role[]': v.optional(v.array(v.string())),
        permission_set: v.optional(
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
    .output(CountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsAutocomplete: t.procedure
    .input(
      v.object({
        name: v.string(),
        field_id: v.optional(v.string()),
        source: v.optional(v.string()),
        include_boundary_indicators: v.optional(v.boolean()),
        include_item_cursors: v.optional(v.boolean()),
      }),
    )
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsCount: t.procedure
    .input(
      v.partial(
        v.object({ include_boundary_indicators: v.boolean(), include_item_cursors: v.boolean() }),
      ),
    )
    .output(CountOrganizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsCreateMany: t.procedure
    .input(CreateManyOrganizationsRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsCreateOrUpdate: t.procedure
    .input(CreateOrUpdateOrganizationRequestSchema)
    .output(OrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsDestroyMany: t.procedure
    .input(v.partial(v.object({ ids: v.string(), external_ids: v.string() })))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsSearch: t.procedure
    .input(v.partial(v.object({ external_id: v.pipe(v.number(), v.integer()), name: v.string() })))
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsShowMany: t.procedure
    .input(v.partial(v.object({ ids: v.string(), external_ids: v.string() })))
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsUpdateMany: t.procedure
    .input(
      v.object({
        ids: v.optional(v.string()),
        external_ids: v.optional(v.string()),
        body: v.union([OrganizationBulkUpdateRequestSchema, OrganizationBatchUpdateRequestSchema]),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Problems: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          include_boundary_indicators: v.boolean(),
          include_item_cursors: v.boolean(),
        }),
      ),
    )
    .output(ListTicketProblemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProblemsAutocomplete: t.procedure
    .input(v.partial(v.object({ text: v.string() })))
    .output(ListTicketProblemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PushNotificationDevicesDestroyMany: t.procedure
    .input(PushNotificationDevicesRequestSchema)
    .output(v.pipe(v.string(), v.description('empty'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Queues: t.procedure.output(QueuesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Queues: t.procedure
    .input(QueueRequestSchema)
    .output(QueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2QueuesQueueId: t.procedure
    .input(v.object({ queue_id: v.string() }))
    .output(QueueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2QueuesQueueId: t.procedure
    .input(v.object({ queue_id: v.string(), queue: QueueUpdateInputSchema }))
    .output(QueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2QueuesQueueId: t.procedure.input(v.object({ queue_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2QueuesDefinitions: t.procedure.output(DefinitionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV2QueuesOrder: t.procedure.input(QueuesReorderRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2RecipientAddresses: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          include: v.string(),
        }),
      ),
    )
    .output(SupportAddressesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RecipientAddresses: t.procedure.output(SupportAddressResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      v.object({
        support_address_id: v.pipe(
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
    .output(SupportAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      v.object({
        support_address_id: v.pipe(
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
    .output(SupportAddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      v.object({
        support_address_id: v.pipe(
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
  putApiV2RecipientAddressesSupportAddressIdVerify: t.procedure
    .input(
      v.object({
        support_address_id: v.pipe(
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
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RelationshipsDefinitionsTargetType: t.procedure
    .input(v.object({ target_type: v.string(), source_type: v.optional(v.string()) }))
    .output(RelationshipFilterDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RemoteAuthentications: t.procedure
    .input(
      v.partial(
        v.object({
          brand_id: v.pipe(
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
    .output(RemoteAuthenticationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Requests: t.procedure
    .input(
      v.partial(
        v.object({
          sort_by: v.string(),
          sort_order: v.string(),
          status: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
        }),
      ),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Requests: t.procedure
    .input(RequestCreateRequestSchema)
    .output(RequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestId: t.procedure
    .input(
      v.object({
        request_id: v.pipe(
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
    .output(RequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RequestsRequestId: t.procedure
    .input(
      v.object({
        request_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        request: v.optional(RequestUpdateInputSchema),
      }),
    )
    .output(RequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestIdComments: t.procedure
    .input(
      v.object({
        request_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        since: v.optional(v.string()),
        role: v.optional(v.string()),
      }),
    )
    .output(TicketCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestIdCommentsTicketCommentId: t.procedure
    .input(
      v.object({
        request_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_comment_id: v.pipe(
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
    .output(TicketCommentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsCcd: t.procedure
    .input(v.partial(v.object({ sort_by: v.string(), sort_order: v.string() })))
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsOpen: t.procedure
    .input(v.partial(v.object({ sort_by: v.string(), sort_order: v.string() })))
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsSearch: t.procedure
    .input(v.partial(v.object({ query: v.string() })))
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsSolved: t.procedure
    .input(v.partial(v.object({ sort_by: v.string(), sort_order: v.string() })))
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ResourceCollections: t.procedure
    .input(v.partial(v.object({ per_page: v.pipe(v.number(), v.integer(), v.minValue(1)) })))
    .output(ResourceCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ResourceCollections: t.procedure.output(JobStatusResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      v.object({
        resource_collection_id: v.pipe(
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
    .output(ResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      v.object({
        resource_collection_id: v.pipe(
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
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      v.object({
        resource_collection_id: v.pipe(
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
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAgentsUserIdInstanceValues: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(SkillBasedRoutingAttributeValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAgentsUserIdInstanceValues: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attribute_value_ids: v.pipe(
          v.array(v.string()),
          v.description('The IDs of the attribute values to set for the agent'),
        ),
      }),
    )
    .output(SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAgentsInstanceValues: t.procedure
    .input(
      v.object({
        'filter[agent_ids]': v.string(),
        'page[before]': v.optional(v.string()),
        'page[after]': v.optional(v.string()),
        'page[size]': v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
      }),
    )
    .output(ManySkillBasedRoutingAttributeValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAgentsInstanceValuesJobs: t.procedure
    .input(BulkSkillBasedRoutingAttributeValuesRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributes: t.procedure
    .input(v.partial(v.object({ include: v.string() })))
    .output(SkillBasedRoutingAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAttributes: t.procedure
    .output(SkillBasedRoutingAttributeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeId: t.procedure
    .input(v.object({ attribute_id: v.string() }))
    .output(SkillBasedRoutingAttributeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RoutingAttributesAttributeId: t.procedure
    .input(v.object({ attribute_id: v.string() }))
    .output(SkillBasedRoutingAttributeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RoutingAttributesAttributeId: t.procedure
    .input(v.object({ attribute_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeIdValues: t.procedure
    .input(v.object({ attribute_id: v.string() }))
    .output(SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAttributesAttributeIdValues: t.procedure
    .input(v.object({ attribute_id: v.string() }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(v.object({ attribute_id: v.string(), attribute_value_id: v.string() }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(v.object({ attribute_id: v.string(), attribute_value_id: v.string() }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(v.object({ attribute_id: v.string(), attribute_value_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(v.object({ attribute_id: v.string(), attribute_value_id: v.string() }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesDefinitions: t.procedure
    .output(SkillBasedRoutingAttributeDefinitionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingRequirementsFulfilled: t.procedure
    .input(
      v.object({
        ticket_ids: v.pipe(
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
    .output(SkillBasedRoutingTicketFulfilledResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingTicketsTicketIdInstanceValues: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(SkillBasedRoutingAttributeValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingTicketsTicketIdInstanceValues: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attribute_value_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'The ids of the attribute values to assign. Each id must be a valid UUID. Sending `null`,\n`[]`, or omitting this field entirely clears every attribute value\ncurrently assigned. There is no way to leave the existing set unchanged while calling this endpoint\n',
            ),
          ),
        ),
      }),
    )
    .output(SkillBasedRoutingAttributeValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatings: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
        }),
      ),
    )
    .output(SatisfactionRatingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatingsSatisfactionRatingId: t.procedure
    .input(
      v.object({
        satisfaction_rating_id: v.pipe(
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
    .output(SatisfactionRatingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatingsCount: t.procedure
    .output(SatisfactionRatingsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionReasons: t.procedure.output(SatisfactionReasonsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2SatisfactionReasonsSatisfactionReasonId: t.procedure
    .input(
      v.object({
        satisfaction_reason_id: v.pipe(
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
    .output(SatisfactionReasonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SavedSearches: t.procedure.output(SavedSearchesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2SavedSearches: t.procedure
    .input(SavedSearchInputSchema)
    .output(SavedSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SavedSearchesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        filters: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A JSON-stringified array of filter field IDs to persist alongside the search. Optional.',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name given by the agent to the saved search. Must be 255 characters or less.',
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description('The search query string. Must be 2000 characters or less.'),
        ),
        type: v.pipe(
          v.picklist(['ticket', 'user', 'organization', 'side_conversation', 'article']),
          v.description('The type of object the search applies to'),
        ),
      }),
    )
    .output(SavedSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SavedSearchesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Search: t.procedure
    .input(
      v.object({
        query: v.string(),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        brand_id: v.optional(
          v.union([
            v.literal('all'),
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
          ]),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SearchCount: t.procedure
    .input(
      v.object({
        query: v.string(),
        brand_id: v.optional(
          v.union([
            v.literal('all'),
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
          ]),
        ),
      }),
    )
    .output(SearchCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SearchExport: t.procedure
    .input(
      v.object({
        query: v.string(),
        'page[size]': v.optional(v.pipe(v.number(), v.integer())),
        'page[after]': v.optional(v.string()),
        'filter[type]': v.string(),
        include: v.optional(v.string()),
      }),
    )
    .output(SearchExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SecuritySettings: t.procedure
    .input(
      v.partial(
        v.object({
          brand_id: v.pipe(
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
    .output(SecuritySettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Sessions: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    )
    .output(SessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingAgreements: t.procedure.output(SharingAgreementsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2SharingAgreements: t.procedure
    .input(SharingAgreementCreateRequestSchema)
    .output(SharingAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      v.object({
        sharing_agreement_id: v.pipe(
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
    .output(SharingAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      v.object({
        sharing_agreement_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sharing_agreement: SharingAgreementUpdateInputSchema,
      }),
    )
    .output(SharingAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      v.object({
        sharing_agreement_id: v.pipe(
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
  getApiV2Skips: t.procedure
    .input(v.partial(v.object({ sort_order: v.picklist(['asc', 'desc']) })))
    .output(TicketSkipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Skips: t.procedure
    .input(
      v.object({
        sort_order: v.optional(v.picklist(['asc', 'desc'])),
        skip: v.object({
          reason: v.optional(
            v.pipe(
              v.string(),
              v.description('Reason for skipping the ticket'),
              v.metadata({ examples: ['I have no idea.'] }),
            ),
          ),
          ticket_id: v.pipe(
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
            v.description('ID of the ticket to skip'),
            v.metadata({ examples: [123] }),
          ),
        }),
      }),
    )
    .output(TicketSkipCreationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SlasPolicies: t.procedure.output(SLAPoliciesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2SlasPolicies: t.procedure
    .input(SLAPolicyRequestSchema)
    .output(SLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      v.object({
        sla_policy_id: v.pipe(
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
    .output(SLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      v.object({
        sla_policy_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sla_policy: SLAPolicyUpdateInputSchema,
      }),
    )
    .output(SLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      v.object({
        sla_policy_id: v.pipe(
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
  getApiV2SlasPoliciesDefinitions: t.procedure
    .output(SLAPolicyFilterDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SlasPoliciesReorder: t.procedure
    .input(SLAPoliciesReorderRequestSchema)
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuspendedTickets: t.procedure
    .input(
      v.partial(
        v.object({
          sort_by: v.string(),
          sort_order: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
        }),
      ),
    )
    .output(SuspendedTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuspendedTicketsId: t.procedure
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
    .output(SuspendedTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SuspendedTicketsId: t.procedure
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
  putApiV2SuspendedTicketsIdRecover: t.procedure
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
    .output(RecoverSuspendedTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SuspendedTicketsAttachments: t.procedure
    .output(SuspendedTicketsAttachmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SuspendedTicketsBulkRecover: t.procedure
    .input(
      v.object({
        ids: v.pipe(v.string(), v.metadata({ examples: ['1,2,3'] })),
        author: v.optional(
          v.partial(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address to identify the author'),
              ),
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
                v.description('User ID to set as the author of recovered tickets'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SuspendedTicketsDestroyMany: t.procedure
    .input(v.object({ ids: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SuspendedTicketsExport: t.procedure
    .output(SuspendedTicketsExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SuspendedTicketsRecoverMany: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(RecoverSuspendedTicketsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
        }),
      ),
    )
    .output(TagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TagsCount: t.procedure.output(TagCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TargetFailures: t.procedure.output(TargetFailuresResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TargetFailuresTargetFailureId: t.procedure
    .input(
      v.object({
        target_failure_id: v.pipe(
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
    .output(TargetFailureResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Targets: t.procedure.output(TargetsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Targets: t.procedure.output(TargetResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TargetsTargetId: t.procedure
    .input(
      v.object({
        target_id: v.pipe(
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
    .output(TargetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TargetsTargetId: t.procedure
    .input(
      v.object({
        target_id: v.pipe(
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
    .output(TargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TargetsTargetId: t.procedure
    .input(
      v.object({
        target_id: v.pipe(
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
  getApiV2TaskListTemplates: t.procedure.output(TaskListTemplatesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2TaskListTemplates: t.procedure
    .input(TaskListTemplateCreateRequestSchema)
    .output(TaskListTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(v.object({ task_list_template_id: v.string() }))
    .output(TaskListTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(
      v.object({
        task_list_template_id: v.string(),
        task_list_template: v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('The new description of the task list template'),
            ),
            is_active: v.pipe(
              v.boolean(),
              v.description('The new active status of the task list template'),
            ),
            is_required: v.pipe(
              v.boolean(),
              v.description('Whether the task list template is required'),
            ),
            name: v.pipe(v.string(), v.description('The new name of the task list template')),
            tasks: v.pipe(
              v.array(
                v.union([
                  v.pipe(
                    v.object({
                      _destroy: v.pipe(v.literal(true), v.description('If true, deletes the task')),
                      id: v.pipe(
                        v.string(),
                        v.description('The id of the task to delete from a task list template'),
                      ),
                    }),
                    v.description('Delete an existing task'),
                  ),
                  v.pipe(
                    v.object({
                      description: v.optional(
                        v.pipe(v.string(), v.description('The new description of the task')),
                      ),
                      id: v.pipe(v.string(), v.description('The id of the task to update')),
                      name: v.optional(
                        v.pipe(v.string(), v.description('The new name of the task')),
                      ),
                      position: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The new position of the task within the task list template',
                          ),
                        ),
                      ),
                      required: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the task is required when an agent adds the task list to a ticket',
                          ),
                        ),
                      ),
                    }),
                    v.description('Update an existing task'),
                  ),
                  v.pipe(
                    v.object({
                      description: v.optional(
                        v.pipe(v.string(), v.description('The description of the task')),
                      ),
                      name: v.pipe(v.string(), v.description('The name of the task')),
                      position: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The position of the task within the task list template'),
                        ),
                      ),
                      required: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the task is required when an agent adds the task list to a ticket',
                          ),
                        ),
                      ),
                    }),
                    v.description('Create a new task'),
                  ),
                ]),
              ),
              v.description('Tasks to create, update, or delete for the template'),
            ),
          }),
        ),
      }),
    )
    .output(TaskListTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(v.object({ task_list_template_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListTemplatesTaskListTemplateIdTasks: t.procedure
    .input(v.object({ task_list_template_id: v.string() }))
    .output(TasksByTaskListTemplateIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListId: t.procedure
    .input(v.object({ task_list_id: v.string() }))
    .output(TaskListInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListsTaskListId: t.procedure
    .input(
      v.object({
        task_list_id: v.string(),
        task_list: v.optional(
          v.partial(
            v.object({
              description: v.pipe(v.string(), v.description('The description of the task list')),
              name: v.pipe(v.string(), v.description('The name of the task list')),
            }),
          ),
        ),
      }),
    )
    .output(TaskListInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListsTaskListId: t.procedure
    .input(v.object({ task_list_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListIdTaskItems: t.procedure
    .input(v.object({ task_list_id: v.string() }))
    .output(TaskItemInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TaskListsTaskListIdTaskItems: t.procedure
    .input(
      v.object({
        task_list_id: v.string(),
        task_item: v.optional(
          v.object({
            description: v.optional(
              v.pipe(v.string(), v.description('The description of the task item')),
            ),
            name: v.pipe(v.string(), v.description('The name of the task item')),
          }),
        ),
      }),
    )
    .output(TaskItemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(v.object({ task_list_id: v.string(), task_item_id: v.string() }))
    .output(TaskItemInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(
      v.object({
        task_list_id: v.string(),
        task_item_id: v.string(),
        task_item: v.optional(
          v.partial(
            v.object({
              completed: v.pipe(
                v.boolean(),
                v.description(
                  'If true, marks the task item as complete. The response returns the completion status in `is_completed`',
                ),
              ),
              description: v.pipe(v.string(), v.description('The description of the task item')),
              name: v.pipe(v.string(), v.description('The name of the task item')),
            }),
          ),
        ),
      }),
    )
    .output(TaskItemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(v.object({ task_list_id: v.string(), task_item_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketAudits: t.procedure
    .input(
      v.partial(
        v.object({
          'page[before]': v.string(),
          'page[after]': v.string(),
          'page[size]': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(TicketAuditsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketContentPins: t.procedure
    .input(v.partial(v.object({ ticket_id: v.string() })))
    .output(
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of content pins for the ticket.'),
          ),
          ticket_content_pins: v.array(TicketContentPinSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketContentPins: t.procedure
    .input(
      v.partial(
        v.object({
          ticket_content_pin: v.object({
            content_id: v.pipe(v.string(), v.description('The id of the content to pin')),
            content_type: v.pipe(v.string(), v.description('The type of content being pinned.')),
            locale: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The locale for the content pin. This is required only for articles.',
                ),
              ),
            ),
            ticket_id: v.pipe(
              v.string(),
              v.description('The id of the ticket to which the content pin will be added'),
            ),
          }),
        }),
      ),
    )
    .output(v.partial(v.object({ ticket_content_pin: TicketContentPinSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketContentPinsContentPinId: t.procedure
    .input(v.object({ content_pin_id: v.string() }))
    .output(v.partial(v.object({ ticket_content_pin: TicketContentPinSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFields: t.procedure
    .input(
      v.partial(
        v.object({
          locale: v.string(),
          creator: v.boolean(),
          active_forms_count: v.boolean(),
          only_system_fields: v.boolean(),
          include_anonymous_availability: v.boolean(),
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
          include_boundary_indicators: v.boolean(),
          include_item_cursors: v.boolean(),
        }),
      ),
    )
    .output(TicketFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFields: t.procedure
    .input(TicketFieldRequestSchema)
    .output(TicketFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      v.object({
        ticket_field_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        creator: v.optional(v.boolean()),
      }),
    )
    .output(TicketFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      v.object({
        ticket_field_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        creator: v.optional(v.boolean()),
        ticket_field: TicketFieldUpdateInputSchema,
      }),
    )
    .output(TicketFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      v.object({
        ticket_field_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        creator: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldIdOptions: t.procedure
    .input(
      v.object({
        ticket_field_id: v.pipe(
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
    .output(CustomFieldOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFieldsTicketFieldIdOptions: t.procedure
    .input(
      v.object({
        ticket_field_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        custom_field_option: v.object({
          id: v.optional(
            v.pipe(
              v.nullable(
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
              v.description(
                'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
              ),
            ),
          ),
          name: v.pipe(v.string(), v.description('The display name of the option')),
          position: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The position of the option in the list. Defaults to the last position when omitted on create',
              ),
            ),
          ),
          value: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
              ),
            ),
          ),
        }),
      }),
    )
    .output(CustomFieldOptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId: t.procedure
    .input(
      v.object({
        ticket_field_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_field_option_id: v.pipe(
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
    .output(CustomFieldOptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId: t.procedure
    .input(
      v.object({
        ticket_field_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_field_option_id: v.pipe(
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
  getApiV2TicketFieldsCount: t.procedure.output(TicketFieldCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2TicketFieldsReorder: t.procedure
    .input(
      v.object({
        ticket_field_ids: v.pipe(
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
          v.description(
            'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
          ),
        ),
      }),
    )
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsShowMany: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.string(),
          keys: v.string(),
          creator: v.boolean(),
          exclude_sub_selection_options: v.boolean(),
        }),
      ),
    )
    .output(TicketFieldsShowManyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormStatuses: t.procedure
    .input(
      v.partial(
        v.object({
          ticket_form_id: v.string(),
          filter: v.partial(
            v.object({
              custom_status_id: v.pipe(
                v.string(),
                v.description('Filter by custom status ID (comma-separated)'),
              ),
              id: v.pipe(v.string(), v.description('Filter by status ID (comma-separated)')),
            }),
          ),
        }),
      ),
    )
    .output(TicketFormStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormStatusesShowMany: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(TicketFormStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketForms: t.procedure
    .input(
      v.partial(
        v.object({
          active: v.boolean(),
          end_user_visible: v.boolean(),
          fallback_to_default: v.boolean(),
          form_type: v.picklist(['standard', 'service_catalog', 'all']),
          associated_to_brand: v.boolean(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          include_boundary_indicators: v.boolean(),
          include_item_cursors: v.boolean(),
          locale: v.string(),
        }),
      ),
    )
    .output(TicketFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketForms: t.procedure
    .input(TicketFormRequestSchema)
    .output(TicketFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsTicketFormId: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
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
    .output(TicketFormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormId: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_form: TicketFormUpdateInputSchema,
      }),
    )
    .output(TicketFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormId: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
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
  postApiV2TicketFormsTicketFormIdClone: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        prepend_clone_title: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "If true, the copy's name is the source form's name prefixed with a localized \"Copy of\" label. If false, null or\nomitted, the copy keeps the source form's name verbatim\n",
            ),
          ),
        ),
      }),
    )
    .output(TicketFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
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
    .output(TicketFormStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_form_status: v.array(TicketFormStatusesUpdateParamsSchema),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_form_status: v.array(TicketFormStatusesCreateParamsSchema),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.optional(v.pipe(v.array(v.string()), v.description('List of ids to delete'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_form_status_id: v.string(),
        ticket_form_status: v.partial(
          v.object({
            _destroy: v.pipe(v.string(), v.description('Set to `"1"` to delete the association.')),
            custom_status_id: v.pipe(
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
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId: t.procedure
    .input(
      v.object({
        ticket_form_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_form_status_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsReorder: t.procedure
    .input(ReorderTicketFormsRequestSchema)
    .output(TicketFormsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsShowMany: t.procedure
    .input(
      v.object({
        ids: v.string(),
        include_boundary_indicators: v.optional(v.boolean()),
        include_item_cursors: v.optional(v.boolean()),
        active: v.optional(v.boolean()),
        end_user_visible: v.optional(v.boolean()),
        fallback_to_default: v.optional(v.boolean()),
        associated_to_brand: v.optional(v.boolean()),
      }),
    )
    .output(TicketFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketMetrics: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          sort: v.string(),
        }),
      ),
    )
    .output(TicketMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketMetricsTicketMetricId: t.procedure
    .input(v.object({ ticket_metric_id: v.string() }))
    .output(TicketMetricsByTicketMetricIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tickets: t.procedure
    .input(
      v.partial(
        v.object({
          external_id: v.string(),
          sort_by: v.picklist([
            'id',
            'subject',
            'deleted_at',
            'created_at',
            'updated_at',
            'status',
            'requester',
            'requester.name',
            'group',
            'assignee',
            'assignee.name',
          ]),
          sort_order: v.picklist(['asc', 'desc']),
          support_type_scope: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          include: v.string(),
        }),
      ),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Tickets: t.procedure
    .input(
      v.object({
        include: v.optional(v.string()),
        system_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description('System metadata for the request, typically set by internal clients'),
          ),
        ),
        ticket: TicketObjectSchema,
      }),
    )
    .output(TicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
        reduced_payload_size: v.optional(v.boolean()),
        remove_duplicate_fields: v.optional(v.boolean()),
      }),
    )
    .output(TicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        system_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description('System metadata for the request, typically set by internal clients'),
          ),
        ),
        ticket: v.optional(TicketObjectSchema),
      }),
    )
    .output(TicketUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
  getApiV2TicketsTicketIdAudits: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        sort: v.optional(v.string()),
        include: v.optional(v.string()),
        include_boundary_indicators: v.optional(v.boolean()),
        include_item_cursors: v.optional(v.boolean()),
        filter_events: v.optional(v.array(v.string())),
        sort_order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(TicketAuditsResponseNoneCursorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdAuditsTicketAuditId: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_audit_id: v.pipe(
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
    .output(TicketAuditResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdAuditsTicketAuditIdMakePrivate: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_audit_id: v.pipe(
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
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdAuditsCount: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(TicketAuditsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdCollaborators: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(ListTicketCollaboratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdComments: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include_inline_images: v.optional(v.boolean()),
        include: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        sort_order: v.optional(v.picklist(['asc', 'desc'])),
        sort: v.optional(v.picklist(['created_at', '-created_at'])),
        page: v.optional(
          v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(TicketCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsCommentIdAttachmentsAttachmentIdRedact: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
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
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsTicketCommentIdMakePrivate: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_comment_id: v.pipe(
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
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsTicketCommentIdRedact: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        text: v.pipe(
          v.string(),
          v.description('The word or string to permanently redact from the comment'),
        ),
      }),
    )
    .output(TicketCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdCommentsCount: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(TicketCommentsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdConversationLog: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(
          v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .output(ConversationLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdEmailCcs: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(ListTicketEmailCCsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdFollowers: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(ListTicketFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdGroupSlasPolicyMetrics: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(
      v.partial(
        v.object({
          policy_metrics: v.array(
            v.partial(
              v.object({
                breach_at: v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                days: v.pipe(v.number(), v.integer()),
                hours: v.pipe(v.number(), v.integer()),
                metric: v.string(),
                minutes: v.pipe(v.number(), v.integer()),
                stage: v.string(),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdIncidents: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(ListTicketIncidentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMacrosMacroIdApply: t.procedure
    .input(
      v.object({
        macro_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        normalize_comment: v.optional(v.boolean()),
      }),
    )
    .output(MacroApplyTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdMarkAsSpam: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(v.pipe(v.string(), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdMerge: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('Ids of tickets to merge into the target ticket'),
        ),
        source_comment: v.optional(
          v.pipe(v.string(), v.description('Private comment to add to the source ticket')),
        ),
        source_comment_is_public: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether comment in source tickets are public or private'),
          ),
        ),
        target_comment: v.optional(
          v.pipe(v.string(), v.description('Private comment to add to the target ticket')),
        ),
        target_comment_is_public: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether comment in target ticket is public or private'),
          ),
        ),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMetricEvents: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(
      v.record(
        v.string(),
        v.array(
          v.partial(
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
              instance_id: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              metric: v.string(),
              ticket_id: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              time: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              type: v.string(),
            }),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMetrics: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(TicketMetricsByTicketMetricIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdParentTicketTasks: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(ParentTicketTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdRelated: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(TicketRelatedInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdSatisfactionRating: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        satisfaction_rating: SatisfactionRatingInputSchema,
      }),
    )
    .output(SatisfactionRatingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdSkips: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(TicketSkipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdSlasPolicyMetrics: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(
      v.partial(
        v.object({
          policy_metrics: v.array(
            v.partial(
              v.object({
                breach_at: v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                days: v.pipe(v.number(), v.integer()),
                hours: v.pipe(v.number(), v.integer()),
                metric: v.string(),
                minutes: v.pipe(v.number(), v.integer()),
                stage: v.string(),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTags: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdTags: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        safe_update: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.nullable(v.array(v.string())), v.string()]),
            v.description(
              'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
            ),
            v.metadata({ examples: [['customer']] }),
          ),
        ),
        updated_stamp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        via: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  author_zrn: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
                    ),
                    v.metadata({ writeOnly: true }),
                  ),
                  channel: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTags: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.nullable(v.array(v.string())), v.string()]),
            v.description(
              'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
            ),
            v.metadata({ examples: [['important']] }),
          ),
        ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketIdTags: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tags: v.optional(v.string()),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskItemsTaskItemIdSubticket: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        task_item_id: v.string(),
        subticket: v.object({
          assignee_id: v.optional(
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
              v.description('The id of the assignee'),
            ),
          ),
          comment: v.object({
            body: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('The first comment body'),
            ),
            public: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether the first comment is public. Defaults to false.'),
              ),
            ),
          }),
          requester_id: v.optional(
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
              v.description('The id of the requester. Defaults to the current user when omitted.'),
            ),
          ),
          status: v.optional(
            v.pipe(
              v.picklist(['new', 'open', 'pending', 'hold']),
              v.description(
                'The initial status of the subticket. Supported values are new, open, pending, and hold.',
              ),
            ),
          ),
          subject: v.pipe(v.string(), v.description('The subject of the subticket')),
        }),
      }),
    )
    .output(SubticketCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        task_item_id: v.string(),
      }),
    )
    .output(TaskObjectLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        task_item_id: v.string(),
        link: v.object({
          linked_object_id: v.pipe(
            v.string(),
            v.description('The id of the existing ticket to link'),
          ),
          object_type: v.pipe(
            v.literal('Ticket'),
            v.description('The object type to link. The only supported value is Ticket.'),
          ),
        }),
      }),
    )
    .output(TaskObjectLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksTaskObjectLinkId: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        task_item_id: v.string(),
        task_object_link_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTaskLists: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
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
    .output(TaskListByTicketIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskLists: t.procedure
    .input(
      v.object({
        ticket_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        task_list: v.optional(
          v.pipe(
            v.partial(
              v.object({
                description: v.pipe(
                  v.string(),
                  v.description('The description of the custom task list.'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    'The name of the custom task list. Required if `task_list_template_id` is not provided.',
                  ),
                ),
                task_list_template_id: v.pipe(
                  v.string(),
                  v.description(
                    'The id of the task list template to attach to the ticket. Required if not creating a custom task list.',
                  ),
                ),
              }),
            ),
            v.description(
              'To create a task list from a template, provide `task_list_template_id`.\nTo create a custom task list without a template, provide `name` (and optionally `description`).\n',
            ),
          ),
        ),
      }),
    )
    .output(TaskListCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsAutocomplete: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          support_type_scope: v.string(),
          field_id: v.string(),
          source: v.string(),
        }),
      ),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsCount: t.procedure
    .output(
      v.partial(
        v.object({
          count: v.partial(
            v.object({
              refreshed_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              value: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsCreateMany: t.procedure
    .input(TicketsCreateRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsDestroyMany: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsMarkManyAsSpam: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsMessagingConversationsConversationIdTicket: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.metadata({ examples: ['f82db38d3dbf67fe2d1e1233'] })),
      }),
    )
    .output(TicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsRecent: t.procedure.output(TicketsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TicketsShowMany: t.procedure
    .input(v.object({ ids: v.string(), include: v.optional(v.string()) }))
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsUpdateMany: t.procedure
    .input(v.object({ ids: v.optional(v.string()), body: TicketsUpdateRequestSchema }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggerCategories: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.string(),
              before: v.string(),
              size: v.pipe(v.number(), v.integer()),
            }),
          ),
          sort: v.picklist([
            'position',
            '-position',
            'name',
            '-name',
            'created_at',
            '-created_at',
            'updated_at',
            '-updated_at',
          ]),
          include: v.literal('rule_counts'),
        }),
      ),
    )
    .output(v.intersect([TriggerCategoriesResponseSchema, PaginationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggerCategories: t.procedure
    .input(
      v.partial(
        v.object({
          trigger_category: v.object({
            name: v.string(),
            position: v.optional(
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
        }),
      ),
    )
    .output(TriggerCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(v.object({ trigger_category_id: v.string() }))
    .output(TriggerCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(v.object({ trigger_category_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(
      v.object({
        trigger_category_id: v.string(),
        trigger_category: v.optional(TriggerCategoryRequestSchema),
      }),
    )
    .output(TriggerCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggerCategoriesJobs: t.procedure
    .input(BatchJobRequestSchema)
    .output(BatchJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Triggers: t.procedure
    .input(
      v.partial(
        v.object({
          active: v.boolean(),
          sort: v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          category_id: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          include: v.string(),
        }),
      ),
    )
    .output(TriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Triggers: t.procedure
    .input(TriggerWithCategoryRequestSchema)
    .output(TriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerId: t.procedure
    .input(
      v.object({
        trigger_id: v.pipe(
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
    .output(TriggerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TriggersTriggerId: t.procedure
    .input(
      v.object({
        trigger_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        trigger: v.optional(TriggerUpdateObjectSchema),
      }),
    )
    .output(TriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TriggersTriggerId: t.procedure
    .input(
      v.object({
        trigger_id: v.pipe(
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
  getApiV2TriggersTriggerIdRevisions: t.procedure
    .input(
      v.object({
        trigger_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1000),
        cursor: v.optional(v.string()),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        include: v.optional(v.string()),
      }),
    )
    .output(TriggerRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerIdRevisionsTriggerRevisionId: t.procedure
    .input(
      v.object({
        trigger_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        trigger_revision_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(TriggerRevisionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersActive: t.procedure
    .input(
      v.partial(
        v.object({
          sort: v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          category_id: v.string(),
        }),
      ),
    )
    .output(TriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersDefinitions: t.procedure.output(TriggerDefinitionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2TriggersDestroyMany: t.procedure.input(v.object({ ids: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TriggersLimits: t.procedure.output(TriggerLimitsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2TriggersReorder: t.procedure.input(TriggerReorderRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TriggersSearch: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          filter: v.string(),
          active: v.boolean(),
          sort: v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          include: v.string(),
        }),
      ),
    )
    .output(TriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TriggersUpdateMany: t.procedure
    .input(TriggerBulkUpdateRequestSchema)
    .output(TriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggersValidate: t.procedure
    .input(
      v.partial(
        v.object({
          fail_on_validate: v.pipe(
            v.boolean(),
            v.description(
              'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
            ),
          ),
          trigger: TriggerObjectSchema,
        }),
      ),
    )
    .output(TriggerValidationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Uploads: t.procedure
    .input(v.object({ filename: v.string() }))
    .output(AttachmentUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UploadsToken: t.procedure.input(v.object({ token: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UserFields: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          resolve_dc: v.boolean(),
        }),
      ),
    )
    .output(UserFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserFields: t.procedure
    .input(UserFieldRequestSchema)
    .output(UserFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldId: t.procedure
    .input(
      v.object({
        user_field_id: v.union([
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
          v.string(),
        ]),
      }),
    )
    .output(UserFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UserFieldsUserFieldId: t.procedure
    .input(
      v.object({
        user_field_id: v.union([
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
          v.string(),
        ]),
        user_field: UserFieldUpdateInputSchema,
      }),
    )
    .output(UserFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserFieldsUserFieldId: t.procedure
    .input(
      v.object({
        user_field_id: v.union([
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
          v.string(),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldIdOptions: t.procedure
    .input(
      v.object({
        user_field_id: v.union([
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
          v.string(),
        ]),
      }),
    )
    .output(CustomFieldOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserFieldsUserFieldIdOptions: t.procedure
    .input(
      v.object({
        user_field_id: v.union([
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
          v.string(),
        ]),
        custom_field_option: UserFieldOptionCreateOrUpdateInputSchema,
      }),
    )
    .output(CustomFieldOptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldIdOptionsUserFieldOptionId: t.procedure
    .input(
      v.object({
        user_field_id: v.union([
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
          v.string(),
        ]),
        user_field_option_id: v.pipe(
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
    .output(CustomFieldOptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserFieldsUserFieldIdOptionsUserFieldOptionId: t.procedure
    .input(
      v.object({
        user_field_id: v.union([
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
          v.string(),
        ]),
        user_field_option_id: v.pipe(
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
  putApiV2UserFieldsReorder: t.procedure
    .input(UserFieldsReorderRequestSchema)
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsShowMany: t.procedure
    .input(v.partial(v.object({ keys: v.string() })))
    .output(UserFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure
    .input(
      v.partial(
        v.object({
          role: v.string(),
          'role[]': v.array(v.string()),
          permission_set: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          external_id: v.string(),
          include: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sort: v.string(),
          include_boundary_indicators: v.boolean(),
          include_item_cursors: v.boolean(),
          brand_id: v.union([
            v.literal('all'),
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
          ]),
        }),
      ),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Users: t.procedure
    .input(UserRequestSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.intersect([
          UserUpdateInputSchema,
          v.partial(
            v.looseObject({
              separation: v.pipe(
                v.union([
                  UserBrandSeparationInputSchema,
                  v.pipe(
                    v.object({ scope: v.literal('account') }),
                    v.check(
                      (input) =>
                        typeof input !== 'object' || input === null || Array.isArray(input),
                    ),
                  ),
                ]),
                v.description(
                  'Requested separation scope for single-user Update only. Requires full\nbrand user separation and customer-directed migrations. The source\nmust be an active account-scoped end user with no confirmed brand\ninteractions, including with the destination; comment interactions\ncan also prevent a move. The destination must be active and accept\nseparated users. Identity and external-ID ownership must not conflict\nwith the proposed values, including other changes in this request.\nThe caller needs edit permission in both scopes. The update preserves\nthe user ID, finishes synchronously, and returns the normal user, not\na migration or job. No migration_id is needed. Brand-to-account and\nbrand-to-brand moves are unsupported. Repeating the current scope is\nan ordinary update. Supplying brand_id can infer scope: brand.\nIneligible moves return 422; permission failures return 403. If Search\nor side conversations cannot check eligibility, retry after 503.\nOrdinary updates remain available independently of this capability.\n',
                ),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdBrandAgents: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(BrandAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdBrandAgentsBrandAgentId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        brand_agent_id: v.string(),
      }),
    )
    .output(BrandAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdClone: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.object({ separation: UserBrandSeparationInputSchema }),
      }),
    )
    .output(AdHocUserMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdComplianceDeletionStatuses: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        application: v.optional(v.string()),
      }),
    )
    .output(ComplianceDeletionStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdEntitlementsFull: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(UserEntitlementsFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupMemberships: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        include: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdGroupMemberships: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group_membership: v.pipe(
          v.object({
            default: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  "If true, tickets assigned directly to the agent will assume this membership's group",
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
            group_id: v.pipe(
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
              v.description('The id of a group'),
              v.metadata({ examples: [88] }),
            ),
          }),
          v.description(
            'Group membership object. Note that user_id is derived from the URL path parameter and should not be included in the request body',
          ),
        ),
      }),
    )
    .output(GroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupMembershipsGroupMembershipId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group_membership_id: v.pipe(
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
    .output(GroupMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdGroupMembershipsGroupMembershipId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group_membership_id: v.pipe(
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
  putApiV2UsersUserIdGroupMembershipsGroupMembershipIdMakeDefault: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        group_membership_id: v.pipe(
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
    .output(GroupMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroups: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        exclude_deleted: v.optional(v.boolean()),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        sort: v.optional(v.string()),
        include_boundary_indicators: v.optional(v.boolean()),
        include_item_cursors: v.optional(v.boolean()),
      }),
    )
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupsCount: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(GroupsCountObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdIdentities: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.optional(
          v.array(
            v.picklist([
              'agent_forwarding',
              'any_channel',
              'email',
              'facebook',
              'foreign',
              'messaging',
              'microsoft',
              'phone_number',
              'sdk',
              'twitter',
            ]),
          ),
        ),
        page: v.optional(
          v.partial(
            v.object({
              after: v.pipe(
                v.string(),
                v.description('Cursor token for fetching next page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              before: v.pipe(
                v.string(),
                v.description('Cursor token for fetching previous page'),
                v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
              ),
              size: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
        sort: v.optional(v.string()),
        include_boundary_indicators: v.optional(v.boolean()),
        include_item_cursors: v.optional(v.boolean()),
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdIdentities: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        brand_id: v.optional(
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
        identity: UserIdentityCreateInputSchema,
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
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
    .output(UserIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        identity: v.optional(
          v.pipe(
            v.union([UserIdentityUpdateInputSchema, v.nullable(v.null())]),
            v.description(
              'The attributes to change. An explicit null is accepted and is a complete no-op: the whole update\nbranch is skipped, so unlike `{}` it does not unverify and re-mail a non-primary email identity of\nthe account owner.\n',
            ),
          ),
        ),
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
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
  putApiV2UsersUserIdIdentitiesUserIdentityIdMakePrimary: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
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
    .output(UserIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityIdRequestVerification: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        brand_id: v.optional(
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
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityIdVerify: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_identity_id: v.pipe(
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
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdMerge: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.object({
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
            v.description('ID of the selected destination user'),
          ),
        }),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdMoveReferences: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        brand: v.optional(
          v.pipe(
            v.partial(
              v.object({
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
                    'ID of an active brand in the account, not the account-scope ID zero',
                  ),
                ),
              }),
            ),
            v.description(
              'Selects the brand whose references move. Explicit selection is recommended.\nIf brand.id is omitted, the API uses the source brand for a brand-to-account\nmove, otherwise the destination brand. When the destination is brand-scoped,\nthis must identify that same brand.\n',
            ),
          ),
        ),
        user: v.object({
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
            v.description('ID of the existing destination user in the account'),
          ),
        }),
      }),
    )
    .output(UserMoveReferencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationMemberships: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include: v.optional(v.string()),
      }),
    )
    .output(OrganizationMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdOrganizationMemberships: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_membership: UserOrganizationMembershipInputSchema,
      }),
    )
    .output(OrganizationMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_membership_id: v.pipe(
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
    .output(OrganizationMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_membership_id: v.pipe(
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
  putApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdMakeDefault: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_membership_id: v.pipe(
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
    .output(OrganizationMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationSubscriptions: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(OrganizationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizations: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        sort: v.optional(v.string()),
        include_boundary_indicators: v.optional(v.boolean()),
        include_item_cursors: v.optional(v.boolean()),
      }),
    )
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdOrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_id: v.pipe(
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
  putApiV2UsersUserIdOrganizationsOrganizationIdMakeDefault: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        organization_id: v.pipe(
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
    .output(OrganizationMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationsCount: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(CountOrganizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdPassword: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        brand_id: v.optional(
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
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdPassword: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdPasswordRequirements: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(UserPasswordRequirementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdRelated: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(UserRelatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdRequests: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSessions: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(SessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSessions: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
  getApiV2UsersUserIdSessionsSessionId: t.procedure
    .input(
      v.object({
        session_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_id: v.pipe(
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
    .output(SessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSessionsSessionId: t.procedure
    .input(
      v.object({
        session_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_id: v.pipe(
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
  getApiV2UsersUserIdSkips: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(TicketSkipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSuspension: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(SuspensionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdSuspension: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        suspension: v.partial(
          v.object({
            additional_comments: v.pipe(v.string(), v.metadata({ examples: ['Updated comments'] })),
            reason: v.pipe(
              v.picklist([
                'abusive_language',
                'uncooperative',
                'impersonating_others',
                'extended_leave',
                'parental_time_off',
                'sabbatical',
                'other_reason',
              ]),
              v.metadata({ examples: ['impersonating_others'] }),
            ),
            suspended_channels: v.pipe(
              v.pipe(v.array(v.picklist(['all', 'messaging'])), v.length(1)),
              v.description(
                'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
              ),
              v.metadata({ examples: [['all']] }),
            ),
          }),
        ),
      }),
    )
    .output(SuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdSuspension: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        suspension: v.partial(
          v.object({
            additional_comments: v.pipe(
              v.string(),
              v.metadata({ examples: ['User was impersonating other users'] }),
            ),
            reason: v.pipe(
              v.picklist([
                'abusive_language',
                'uncooperative',
                'impersonating_others',
                'extended_leave',
                'parental_time_off',
                'sabbatical',
                'other_reason',
              ]),
              v.metadata({ examples: ['impersonating_others'] }),
            ),
            suspended_by_actor_zrn: v.pipe(
              v.string(),
              v.description(
                "The Zendesk resource name (ZRN) of the system actor creating the suspension, such as the messaging trigger subsystem. Only usable by system users; agents don't set this.",
              ),
              v.metadata({ examples: ['zen:messaging_trigger:01JP2MNHBYTVW6B6V973VPHZ5C'] }),
            ),
            suspended_channels: v.pipe(
              v.pipe(v.array(v.picklist(['all', 'messaging'])), v.length(1)),
              v.description(
                'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
              ),
              v.metadata({ examples: [['all']] }),
            ),
          }),
        ),
      }),
    )
    .output(SuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSuspension: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
  getApiV2UsersUserIdTags: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdTags: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        safe_update: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.nullable(v.array(v.string())), v.string()]),
            v.description(
              'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
            ),
            v.metadata({ examples: [['customer']] }),
          ),
        ),
        updated_stamp: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        via: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  author_zrn: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
                    ),
                    v.metadata({ writeOnly: true }),
                  ),
                  channel: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdTags: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.nullable(v.array(v.string())), v.string()]),
            v.description(
              'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
            ),
            v.metadata({ examples: [['important']] }),
          ),
        ),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdTags: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsAssigned: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsAssignedCount: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(
      v.partial(
        v.object({
          count: v.partial(
            v.object({
              refreshed_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              value: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsCcd: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsCcdCount: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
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
    .output(
      v.partial(
        v.object({
          count: v.partial(
            v.object({
              refreshed_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              value: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsFollowed: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort_by: v.optional(
          v.picklist([
            'id',
            'subject',
            'deleted_at',
            'created_at',
            'updated_at',
            'status',
            'requester',
            'requester.name',
            'group',
            'assignee',
            'assignee.name',
          ]),
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc'])),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        exclude_archived: v.optional(v.boolean()),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsRequested: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort_by: v.optional(
          v.picklist([
            'id',
            'subject',
            'deleted_at',
            'created_at',
            'updated_at',
            'status',
            'requester',
            'requester.name',
            'group',
            'assignee',
            'assignee.name',
          ]),
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc'])),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        include: v.optional(v.string()),
        exclude_archived: v.optional(v.boolean()),
        exclude_count: v.optional(v.boolean()),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersAutocomplete: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          phone: v.string(),
          filter: v.picklist(['assignable', 'requester']),
          field_id: v.string(),
          source: v.string(),
          include: v.string(),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          brand_id: v.union([
            v.literal('all'),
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
          ]),
        }),
      ),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersAutocomplete: t.procedure
    .input(
      v.partial(
        v.object({
          include: v.string(),
          filter: v.string(),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          brand_id: v.pipe(
            v.union([
              v.literal('all'),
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
            ]),
            v.description(
              'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
            ),
          ),
          field_id: v.pipe(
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
            v.description('Field ID for lookup relationship autocomplete'),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name to search for the user'),
            v.metadata({ examples: ['gil'] }),
          ),
          phone: v.pipe(v.string(), v.description('The phone number to search for the user')),
          source: v.pipe(v.string(), v.description('Source for lookup relationship autocomplete')),
        }),
      ),
    )
    .output(UsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCount: t.procedure
    .input(
      v.partial(
        v.object({
          role: v.string(),
          'role[]': v.array(v.string()),
          permission_set: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          brand_id: v.union([
            v.literal('all'),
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
          ]),
        }),
      ),
    )
    .output(CountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersCreateMany: t.procedure
    .input(UsersRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersCreateOrUpdate: t.procedure
    .input(UserRequestSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersCreateOrUpdateMany: t.procedure
    .input(UsersRequestSchema)
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersDestroyMany: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.string(),
          external_ids: v.string(),
          brand_id: v.union([
            v.literal('0'),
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
          ]),
        }),
      ),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersLogoutMany: t.procedure
    .input(v.partial(v.object({ ids: v.string() })))
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMe: t.procedure
    .input(v.partial(v.object({ include: v.string() })))
    .output(CurrentUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersMeLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeOauthClients: t.procedure.output(OAuthClientsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeSession: t.procedure.output(SessionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeSessionRenew: t.procedure.output(RenewSessionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeSettings: t.procedure.output(UserSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2UsersMeSettings: t.procedure
    .input(UserSettingsUpdateRequestSchema)
    .output(UserSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersRequestCreate: t.procedure
    .input(UserRequestSchema)
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersSearch: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          query: v.string(),
          external_id: v.string(),
          brand_id: v.union([
            v.literal('all'),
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
          ]),
          include: v.string(),
        }),
      ),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersShowMany: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.string(),
          external_ids: v.string(),
          include_deleted: v.boolean(),
          brand_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          include: v.string(),
        }),
      ),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUpdateMany: t.procedure
    .input(
      v.object({
        ids: v.optional(v.string()),
        external_ids: v.optional(v.string()),
        brand_id: v.optional(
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
        body: v.union([UserUpdateRequestSchema, UsersRequestSchema]),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Views: t.procedure
    .input(
      v.partial(
        v.object({
          access: v.string(),
          active: v.boolean(),
          group_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sort: v.string(),
          sort_by: v.string(),
          sort_order: v.string(),
          page: v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1)),
        }),
      ),
    )
    .output(ViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Views: t.procedure
    .input(ViewRequestSchema)
    .output(ViewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewId: t.procedure
    .input(
      v.object({
        view_id: v.union([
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
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
        include: v.optional(v.string()),
      }),
    )
    .output(ViewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ViewsViewId: t.procedure
    .input(
      v.object({
        view_id: v.union([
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
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
        view: ViewUpdateInputSchema,
      }),
    )
    .output(ViewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ViewsViewId: t.procedure
    .input(
      v.object({
        view_id: v.union([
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
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdCount: t.procedure
    .input(
      v.object({
        view_id: v.union([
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
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
      }),
    )
    .output(ViewCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdExecute: t.procedure
    .input(
      v.object({
        view_id: v.union([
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
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        include: v.optional(v.string()),
        exclude: v.optional(v.string()),
        group_by: v.optional(v.string()),
      }),
    )
    .output(ViewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdExport: t.procedure
    .input(
      v.object({
        view_id: v.pipe(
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
    .output(ViewExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdTickets: t.procedure
    .input(
      v.object({
        view_id: v.union([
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
          v.picklist(['incoming', 'my', 'my_groups']),
        ]),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsActive: t.procedure
    .input(
      v.partial(
        v.object({
          access: v.string(),
          group_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          sort_by: v.string(),
          sort_order: v.string(),
        }),
      ),
    )
    .output(ViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsCompact: t.procedure.output(ViewsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2ViewsCount: t.procedure.output(ViewsCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2ViewsCountMany: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(ViewCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsDefinitions: t.procedure
    .output(
      v.partial(
        v.object({
          definitions: v.partial(
            v.object({
              conditions_all: v.array(v.any()),
              conditions_any: v.array(v.any()),
              groupables: v.array(v.any()),
              output: v.array(v.any()),
              sortables: v.array(v.any()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ViewsDestroyMany: t.procedure.input(v.object({ ids: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2ViewsPreview: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Traditional offset pagination page number (non-negative integer)'),
              v.metadata({ examples: [1] }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  after: v.pipe(
                    v.string(),
                    v.description('Cursor token for next page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  before: v.pipe(
                    v.string(),
                    v.description('Cursor token for previous page'),
                    v.metadata({ examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'] }),
                  ),
                  size: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1)),
                    v.description('Number of records per page'),
                    v.metadata({ examples: [50] }),
                  ),
                }),
              ),
              v.description('Cursor pagination parameters (JSON:API style)'),
            ),
          ]),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        include: v.optional(v.string()),
        exclude: v.optional(v.string()),
        _include_archive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Internal. Whether archived tickets are included in the preview. Defaults to false',
            ),
          ),
        ),
        paginate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, the preview results are paginated using the `page` and `per_page` query parameters',
            ),
          ),
        ),
        view: ViewPreviewInputSchema,
      }),
    )
    .output(ViewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ViewsPreviewCount: t.procedure
    .input(ViewPreviewCountRequestSchema)
    .output(ViewCountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsSearch: t.procedure
    .input(
      v.object({
        query: v.string(),
        access: v.optional(v.string()),
        active: v.optional(v.boolean()),
        group_id: v.optional(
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
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        include: v.optional(v.string()),
      }),
    )
    .output(ViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsShowMany: t.procedure
    .input(v.object({ ids: v.string(), active: v.optional(v.boolean()) }))
    .output(ViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ViewsUpdateMany: t.procedure.output(ViewsResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Workspaces: t.procedure.output(WorkspaceResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Workspaces: t.procedure
    .input(v.partial(v.object({ workspace: WorkspaceInputSchema })))
    .output(v.partial(v.object({ workspace: WorkspaceObjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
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
    .output(v.partial(v.object({ workspace: WorkspaceObjectSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workspace: v.optional(WorkspaceInputSchema),
      }),
    )
    .output(v.partial(v.object({ workspace: WorkspaceObjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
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
  deleteApiV2WorkspacesDestroyMany: t.procedure
    .input(
      v.object({
        ids: v.array(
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
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2WorkspacesReorder: t.procedure
    .input(v.partial(v.object({ ids: v.array(v.number()) })))
    .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
