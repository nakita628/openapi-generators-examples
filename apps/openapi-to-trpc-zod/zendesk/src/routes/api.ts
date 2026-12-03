import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        target_type: z.string(),
        target_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        source_type: z.string(),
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
    .input(z.object({ authenticity_token: z.string().exactOptional() }))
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
    .input(z.object({ subdomain: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Activities: t.procedure
    .input(
      z.object({
        since: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        sort: z.string().exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(ActivitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesActivityId: t.procedure
    .input(
      z.object({
        activity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AnyChannelPush: t.procedure
    .output(ChannelFrameworkPushResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AnyChannelValidateToken: t.procedure
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApiTokens: t.procedure
    .input(z.object({ include_users: z.boolean().exactOptional() }))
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
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        api_token: z.object({
          active: z
            .boolean()
            .meta({
              description:
                'If set to false, deactivates the token so it can no longer authenticate API requests',
              examples: [false],
            })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: 'The description of the token that displays in the Admin Center',
              examples: ['token 2'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(ApiTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApiTokensId: t.procedure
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
  postApiV2ApprovalClarificationFlowMessages: t.procedure
    .input(
      z.object({
        approval_request_id: z
          .string()
          .meta({
            description: 'The id of the approval request to add the message to',
            examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
          }),
        message: z
          .string()
          .meta({
            description: 'The content of the message',
            examples: ['Can you clarify the budget line?'],
          }),
        raw: z
          .any()
          .nullable()
          .meta({
            description: 'Slack rich-text blocks for the message. Only used when `via` is `SLACK`',
          })
          .exactOptional(),
        via: z
          .enum(['SUPPORT', 'SLACK', ''])
          .nullable()
          .meta({
            description:
              'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
          })
          .exactOptional(),
      }),
    )
    .output(ApprovalClarificationFlowMessagesShowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalClarificationFlowMessagesApprovalRequestId: t.procedure
    .input(z.object({ approval_request_id: z.string() }))
    .output(ApprovalClarificationFlowMessagesShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequests: t.procedure
    .input(
      z.object({
        'filter[status]': z.string().exactOptional(),
        'filter[assignee_user_id]': z.string().exactOptional(),
        'filter[assignee_group_id]': z.string().exactOptional(),
        before_cursor: z.string().exactOptional(),
        after_cursor: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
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
    .input(z.object({ workflow_instance_id: z.string(), id: z.string() }))
    .output(ApprovalRequestShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsIdDecision: t.procedure
    .input(
      z.object({
        workflow_instance_id: z.string(),
        id: z.string(),
        notes: z
          .string()
          .meta({ description: 'Optional notes to record with the decision' })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
          }),
      }),
    )
    .output(ApprovalRequestShowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdWithdraw: t.procedure
    .input(
      z.object({
        workflow_instance_id: z.string(),
        withdrawn_reason: z
          .string()
          .meta({ description: 'Reason provided for withdrawing the approval request(s)' }),
      }),
    )
    .output(ApprovalWorkflowInstanceWithdrawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AttachmentsAttachmentId: t.procedure
    .input(
      z.object({
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AttachmentsAttachmentId: t.procedure
    .input(
      z.object({
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment: AttachmentUpdateInputSchema.exactOptional(),
      }),
    )
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AttachmentsAttachmentId: t.procedure
    .input(
      z.object({
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuditLogs: t.procedure
    .input(
      z.object({
        'ids[]': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        'filter[source_type]': z.string().exactOptional(),
        'filter[source_id]': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        'filter[actor_id]': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        'filter[ip_address]': z.string().exactOptional(),
        'filter[created_at]': z.string().exactOptional(),
        'filter[action]': z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
      }),
    )
    .output(AuditLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuditLogsAuditLogId: t.procedure
    .input(
      z.object({
        audit_log_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AuditLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuditLogsExport: t.procedure
    .input(
      z.object({
        'filter[source_type]': z.string().exactOptional(),
        'filter[source_id]': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        'filter[actor_id]': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        'filter[ip_address]': z.string().exactOptional(),
        'filter[created_at]': z.string().exactOptional(),
        'filter[action]': z.string().exactOptional(),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutocompleteTags: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AutocompleteTags: t.procedure
    .input(z.object({ name: z.string().exactOptional(), per_page: z.int().min(1).exactOptional() }))
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Automations: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        include: z.string().exactOptional(),
      }),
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
      z.object({
        automation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AutomationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AutomationsAutomationId: t.procedure
    .input(
      z.object({
        automation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        automation: AutomationUpdateInputSchema,
      }),
    )
    .output(AutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AutomationsAutomationId: t.procedure
    .input(
      z.object({
        automation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutomationsSearch: t.procedure
    .input(
      z.object({
        query: z.string(),
        active: z.boolean().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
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
      z.object({
        bookmark_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandAgents: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
      }),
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
    .input(z.object({ brand_agent_id: z.string() }))
    .output(BrandAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandAgentsBrandAgentId: t.procedure
    .input(z.object({ brand_agent_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Brands: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description:
                  'Traditional offset pagination page number (marked internal-only because only supported for internal/bime requests, not general public API usage)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        assignable_from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        include_deleted: z.boolean().exactOptional(),
        include: z.literal('permissions').exactOptional(),
      }),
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
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include: z.string().exactOptional(),
      }),
    )
    .output(BrandResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BrandsBrandId: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        brand: BrandObjectSchema.exactOptional(),
      }),
    )
    .output(BrandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandsBrandId: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdAgents: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(BrandAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdCheckHostMapping: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(HostMappingObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BrandsBrandIdLogo: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(BrandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandsBrandIdLogo: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrations: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(BrandUserMigrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrations: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_migration: z.object({
          direction: BrandUserMigrationDirectionSchema,
          mode: z.enum(['manual', 'auto']),
        }),
      }),
    )
    .output(BrandUserMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationId: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        migration_id: z.string(),
      }),
    )
    .output(BrandUserMigrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsers: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        migration_id: z.string(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        status: z
          .enum(['not_started', 'in_progress', 'failed', 'conflicted', 'completed', 'all'])
          .default('not_started')
          .exactOptional(),
      }),
    )
    .output(BrandUserMigrationUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        migration_id: z.string(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(BrandUserMigrationPreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        migration_id: z.string(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(BrandUserMigrationResultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersInconsistent: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        migration_id: z.string(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(BrandUserMigrationInconsistenciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersMigrateMany: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        migration_id: z.string(),
        user_ids: z
          .array(
            z.xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().max(9223372036854775808n)),
              z
                .string()
                .regex(/^\s*(?:[0-9]+|-0+)\s*$/)
                .meta({
                  description:
                    'Numeric string; the same integer bounds are enforced after coercion',
                }),
            ]),
          )
          .min(1)
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'One to 100 source user IDs, as integers or numeric strings. After numeric\nconversion, each ID must be between 0 and 9223372036854775807 and unique\nwithin the request. For example, [1, "01"] contains duplicate IDs and returns\n422. Missing, empty, malformed, or oversized lists return 400.\n',
          }),
      }),
    )
    .output(UserMigrationJobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersPreviewMany: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        migration_id: z.string(),
        user_ids: z
          .array(
            z.xor([
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().max(9223372036854775808n)),
              z
                .string()
                .regex(/^\s*(?:[0-9]+|-0+)\s*$/)
                .meta({
                  description:
                    'Numeric string; the same integer bounds are enforced after coercion',
                }),
            ]),
          )
          .min(1)
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'One to 100 source user IDs, as integers or numeric strings. After numeric\nconversion, each ID must be between 0 and 9223372036854775807 and unique\nwithin the request. For example, [1, "01"] contains duplicate IDs and returns\n422. Missing, empty, malformed, or oversized lists return 400.\n',
          }),
      }),
    )
    .output(UserMigrationJobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdValidations: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        migration_id: z.string(),
      }),
    )
    .output(UserMigrationJobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsCheckHostMapping: t.procedure
    .input(z.object({ host_mapping: z.string(), subdomain: z.string() }))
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
      z.object({
        monitored_twitter_handle_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TwitterChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsTwitterTickets: t.procedure
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterTicketsCommentIdStatuses: t.procedure
    .input(
      z.object({
        comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ids: z.string().exactOptional(),
      }),
    )
    .output(TwitterChannelTwicketStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceAgentsAgentIdTicketsTicketIdDisplay: t.procedure
    .input(
      z.object({
        agent_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string().meta({ description: 'empty', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceAgentsAgentIdUsersUserIdDisplay: t.procedure
    .input(
      z.object({
        agent_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string().meta({ description: 'empty', examples: [''] }))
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
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        integration_id: z.string().exactOptional(),
        is_active: z.boolean().exactOptional(),
        category: z.string().exactOptional(),
        language: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(WhatsappTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChannelsWhatsappTemplatesTemplateIdToggle: t.procedure
    .input(
      z.object({
        template_id: z.string(),
        is_active: z
          .boolean()
          .meta({ description: 'Whether the template should be enabled for the account' }),
      }),
    )
    .output(z.object({ whatsapp_template: WhatsappTemplateObjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsWhatsappTemplatesLanguages: t.procedure
    .input(z.object({ integration_id: z.string().exactOptional() }))
    .output(WhatsappTemplateLanguagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChannelsWhatsappTemplatesToggleMany: t.procedure
    .input(
      z.object({
        is_active: z
          .boolean()
          .meta({ description: 'Whether the templates should be enabled for the account' }),
        template_ids: z
          .array(z.string())
          .meta({ description: 'The WABA (WhatsApp) identifiers of the templates to update' }),
      }),
    )
    .output(WhatsappTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChatFileRedactionsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        chat_id: z
          .string()
          .meta({
            description: 'The `chat_id` in the `ChatStartedEvent` event in the ticket audit.',
          }),
        chat_indexes: z
          .array(z.int())
          .meta({
            description:
              'The array of `chat_index` in the `ChatFileAttachment` event in the ticket audit. Mandatory if `message_ids` is not used.',
          })
          .exactOptional(),
        message_ids: z
          .array(z.string())
          .meta({
            description:
              'The array of `message_id` in the `ChatFileAttachment` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatFileAttachment that is part of a conversation history. Mandatory if `chat_indexes` is not used.',
          })
          .exactOptional(),
      }),
    )
    .output(TicketChatCommentRedactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChatRedactionsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        chat_id: z
          .string()
          .meta({
            description: 'The `chat_id` in the `ChatStartedEvent` event in the ticket audit.',
          }),
        chat_index: z
          .int()
          .meta({
            description:
              'The `chat_index` in the `ChatMessage` event in the ticket audit. Mandatory if `message_id` is not used.',
          })
          .exactOptional(),
        message_id: z
          .string()
          .meta({
            description:
              'The `message_id` of the `ChatMessage` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatMessage that is part of a conversation history. Mandatory if `chat_index` is not used.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The `message` in the `ChatMessage` event in the ticket audit. Wrap `message` with `<redact>` tags.',
          }),
      }),
    )
    .output(TicketChatCommentRedactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CommentRedactionsTicketCommentId: t.procedure
    .input(
      z.object({
        ticket_comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        external_attachment_urls: z
          .array(z.string())
          .meta({
            description: 'Array of attachment URLs belonging to the comment to be redacted.',
          })
          .exactOptional(),
        html_body: z
          .string()
          .meta({
            description:
              'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
          })
          .exactOptional(),
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the ticket.' }),
      }),
    )
    .output(TicketCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CountriesJson: t.procedure
    .output(z.object({ countries: z.array(CountryObjectSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CountriesIdJson: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ country: CountryObjectSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjects: t.procedure
    .input(z.object({ include_ui_path: z.boolean().exactOptional() }))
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
      z.object({
        custom_object_key: z.string(),
        include_permissions_metadata: z.boolean().exactOptional(),
        include_ui_path: z.boolean().exactOptional(),
      }),
    )
    .output(CustomObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(z.object({ custom_object_key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        custom_object: CustomObjectUpdateInputSchema.exactOptional(),
      }),
    )
    .output(CustomObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRules: t.procedure
    .input(z.object({ custom_object_key: z.string() }))
    .output(AccessRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyAccessRules: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        access_rule: z
          .object({
            conditions: z
              .object({
                all: z
                  .array(AccessRuleConditionSchema)
                  .meta({ description: 'All conditions must be true (AND logic)' })
                  .exactOptional(),
                any: z
                  .array(AccessRuleConditionSchema)
                  .meta({ description: 'Any condition can be true (OR logic)' })
                  .exactOptional(),
              })
              .meta({ description: 'The conditions that define when this rule applies' })
              .exactOptional(),
            description: z
              .string()
              .meta({
                description: 'A description of what this access rule does',
                examples: ['Access rule that limits access to orders created by the current user'],
              })
              .exactOptional(),
            title: z
              .string()
              .meta({
                description: 'The title of the access rule',
                examples: ['Orders Created by Current User'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(AccessRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(z.object({ custom_object_key: z.string(), id: z.string() }))
    .output(AccessRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(z.object({ custom_object_key: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        id: z.string(),
        access_rule: z
          .object({
            conditions: z
              .object({
                all: z
                  .array(AccessRuleConditionSchema)
                  .meta({ description: 'All conditions must be true (AND logic)' })
                  .exactOptional(),
                any: z
                  .array(AccessRuleConditionSchema)
                  .meta({ description: 'Any condition can be true (OR logic)' })
                  .exactOptional(),
              })
              .meta({ description: 'The conditions that define when this rule applies' })
              .exactOptional(),
            description: z
              .string()
              .meta({
                description: 'A description of what this access rule does',
                examples: ['Access rule for orders above a certain value'],
              })
              .exactOptional(),
            title: z
              .string()
              .meta({
                description: 'The title of the access rule',
                examples: ['High Value Orders'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(AccessRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRulesDefinitions: t.procedure
    .input(z.object({ custom_object_key: z.string() }))
    .output(AccessRuleDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyFields: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        include_standard_fields: z.boolean().exactOptional(),
      }),
    )
    .output(CustomObjectFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyFields: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        custom_object_field: CustomObjectFieldSchema.exactOptional(),
      }),
    )
    .output(CustomObjectFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        custom_object_field_key_or_id: z.string(),
        include_standard_fields: z.boolean().exactOptional(),
      }),
    )
    .output(CustomObjectFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(z.object({ custom_object_key: z.string(), custom_object_field_key_or_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        custom_object_field_key_or_id: z.string(),
        custom_object_field: CustomObjectFieldUpdateInputSchema.exactOptional(),
      }),
    )
    .output(CustomObjectFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyFieldsReorder: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        custom_object_field_ids: z
          .array(z.string())
          .meta({
            description: "The ids of the object's custom fields, in the desired order. Required",
          }),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyJobs: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        job: z
          .object({
            action: z.string().exactOptional(),
            items: z
              .array(z.xor([CustomObjectRecordSchema, z.string()]))
              .meta({
                description:
                  'An array of record objects for job actions that create, update, or set. An array of strings for job actions that delete.',
              })
              .exactOptional(),
            unique_field_key: z
              .string()
              .meta({
                description:
                  'The key of the unique field that identifies the records. Required for the `create_or_update_by_unique_field` and `delete_by_unique_field` actions.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(CustomObjectRecordsJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyLimitsFieldLimit: t.procedure
    .input(z.object({ custom_object_key: z.string() }))
    .output(CustomObjectLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyPermissionPolicies: t.procedure
    .input(z.object({ custom_object_key: z.string() }))
    .output(PermissionPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId: t.procedure
    .input(z.object({ custom_object_key: z.string(), id: z.string() }))
    .output(PermissionPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        id: z.string(),
        policy: z
          .object({
            records: z
              .object({
                create: PermissionActionSchema.exactOptional(),
                delete: PermissionActionSchema.exactOptional(),
                read: PermissionActionSchema.exactOptional(),
                update: PermissionActionSchema.exactOptional(),
              })
              .meta({ description: 'Permission settings for different record operations' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(PermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        'filter[ids]': z.string().exactOptional(),
        'filter[external_ids]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z.int().exactOptional(),
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        custom_object_record: CustomObjectRecordSchema.exactOptional(),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
        custom_object_record: CustomObjectRecordSchema.exactOptional(),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(z.object({ custom_object_key: z.string(), custom_object_record_id: z.string() }))
    .output(CustomObjectRecordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(z.object({ custom_object_key: z.string(), custom_object_record_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        custom_object_record_id: z.string(),
        custom_object_record: z
          .union([CustomObjectRecordUpdateInputSchema, z.any().nullable()])
          .meta({
            description:
              'The record attributes to update. `null` is accepted and is a no-op — the record is returned unchanged with a 200',
          })
          .exactOptional(),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments: t.procedure
    .input(z.object({ custom_object_key: z.string(), record_id: z.string() }))
    .output(CustomObjectRecordAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments: t.procedure
    .input(z.object({ custom_object_key: z.string(), record_id: z.string() }))
    .output(CustomObjectRecordAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        record_id: z.string(),
        id: z.string(),
        custom_object_record_attachment: z.object({
          malware_access_override: z
            .boolean()
            .meta({
              description:
                'If true, allows access to an attachment flagged as malware. If false, blocks access to such an attachment.',
              examples: [true],
            }),
        }),
      }),
    )
    .output(CustomObjectRecordAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId: t.procedure
    .input(z.object({ custom_object_key: z.string(), record_id: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdDownload: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        record_id: z.string(),
        id: z.string(),
        inline: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsAutocomplete: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        name: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z.int().exactOptional(),
        field_id: z.string().exactOptional(),
        source: z.string().exactOptional(),
        'filter[dynamic_values]': z
          .record(z.string(), z.int())
          .meta({ examples: [{ ticket_brand_id: 456, ticket_fields_123: 123 }] })
          .exactOptional(),
        requester_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        assignee_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsCount: t.procedure
    .input(z.object({ custom_object_key: z.string() }))
    .output(
      z.object({
        count: z
          .record(
            z.string(),
            z.object({
              refreshed_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time the last count was performed', readOnly: true })
                .exactOptional(),
              value: z
                .int()
                .meta({
                  description: 'Number of records at the time of the latest count operation',
                  readOnly: true,
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsSearch: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z.int().exactOptional(),
      }),
    )
    .output(CustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecordsSearch: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z.int().exactOptional(),
        body: z.union([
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
      z.object({
        custom_object_key: z.string(),
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
        custom_object_record: CustomObjectRecordSchema.exactOptional(),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        external_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        unique_field_value: z
          .record(z.string(), z.string())
          .meta({ examples: [{ vin: '1HGCM82633A004352' }] })
          .exactOptional(),
        custom_object_record: CustomObjectRecordSchema.exactOptional(),
      }),
    )
    .output(CustomObjectRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggers: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        active: z.boolean().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyTriggers: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        trigger: ObjectTriggerObjectSchema.exactOptional(),
      }),
    )
    .output(ObjectTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        trigger_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ObjectTriggerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        trigger_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        trigger: ObjectTriggerUpdateObjectSchema.exactOptional(),
      }),
    )
    .output(ObjectTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        trigger_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersActive: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersDefinitions: t.procedure
    .input(z.object({ custom_object_key: z.string() }))
    .output(ObjectTriggerDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyTriggersDestroyMany: t.procedure
    .input(z.object({ custom_object_key: z.string(), ids: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersSearch: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        query: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(ObjectTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyTriggersUpdateMany: t.procedure
    .input(
      z.object({
        custom_object_key: z.string(),
        triggers: z.array(ObjectTriggerBulkUpdateItemSchema).exactOptional(),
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
      z.object({
        custom_role_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CustomRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      z.object({
        custom_role_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CustomRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      z.object({
        custom_role_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        status_categories: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        default: z.boolean().exactOptional(),
      }),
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
      z.object({
        custom_status_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CustomStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      z.object({
        custom_status_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        custom_status: CustomStatusUpdateInputSchema.exactOptional(),
      }),
    )
    .output(CustomStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      z.object({
        custom_status_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomStatusesCustomStatusIdTicketFormStatuses: t.procedure
    .input(
      z.object({
        custom_status_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_form_status: z
          .array(
            z.object({
              ticket_form_id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'The id of the ticket form', examples: [1] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatusesShowMany: t.procedure
    .input(z.object({ ids: z.string().exactOptional() }))
    .output(CustomStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedTickets: t.procedure
    .input(
      z.object({
        sort_by: z
          .enum([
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
          ])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        support_type_scope: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
      }),
    )
    .output(ListDeletedTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedTicketsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletedTicketsTicketIdRestore: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedTicketsDestroyMany: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletedTicketsRestoreMany: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsers: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        limit: z.int().min(1).exactOptional(),
        order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(DeletedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsersDeletedUserId: t.procedure
    .input(
      z.object({
        deleted_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DeletedUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedUsersDeletedUserId: t.procedure
    .input(
      z.object({
        deleted_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(z.object({ deletion_schedules: z.array(DeletionScheduleSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DeletionSchedules: t.procedure
    .input(z.object({ deletion_schedule: DeletionScheduleSchema.exactOptional() }))
    .output(z.object({ deletion_schedule: DeletionScheduleSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      z.object({
        deletion_schedule_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ deletion_schedule: DeletionScheduleSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      z.object({
        deletion_schedule_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        deletion_schedule: DeletionScheduleSchema.exactOptional(),
      }),
    )
    .output(z.object({ deletion_schedule: DeletionScheduleSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      z.object({
        deletion_schedule_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItems: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
      }),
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
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DynamicContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        item: DynamicContentUpdateInputSchema,
      }),
    )
    .output(DynamicContentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsDynamicContentItemIdVariants: t.procedure
    .input(
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(DynamicContentVariantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DynamicContentItemsDynamicContentItemIdVariants: t.procedure
    .input(
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        variant: DynamicContentVariantInputSchema,
      }),
    )
    .output(DynamicContentVariantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        dynamic_content_variant_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DynamicContentVariantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        dynamic_content_variant_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        variant: z
          .union([DynamicContentVariantUpdateInputSchema, z.object({}).nullable()])
          .meta({
            description:
              'The attributes to update. `null` is accepted and is a no-op — the variant is returned unchanged with a 200',
          }),
      }),
    )
    .output(DynamicContentVariantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        dynamic_content_variant_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DynamicContentItemsDynamicContentItemIdVariantsCreateMany: t.procedure
    .input(
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        variants: z
          .array(DynamicContentVariantInputSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'The variants to create. The request is rejected with a 400 if the array is missing or empty, or if it holds more than 100 variants —\nthe shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are created by a background job, so each one succeeds or fails\nindependently: a variant with a missing or invalid attribute fails on its own rather than failing the request. Check the returned job\nstatus for the per-variant result\n',
          }),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsUpdateMany: t.procedure
    .input(
      z.object({
        dynamic_content_item_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        variants: z
          .array(DynamicContentVariantBulkUpdateItemSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'The variants to update, each identified by its id. The request is rejected with a 400 if the array is missing or empty, or if it holds\nmore than 100 variants — the shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are updated by a background job, so each one\nsucceeds or fails independently — check the returned job status for the per-variant result\n',
          }),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsShowMany: t.procedure
    .input(z.object({ identifiers: z.string().exactOptional() }))
    .output(DynamicContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotifications: t.procedure
    .input(
      z.object({
        filter: z.object({
          comment_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          notification_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          ticket_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
        }),
        per_page: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(EmailNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotificationsNotificationId: t.procedure
    .input(
      z.object({
        notification_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(EmailNotificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotificationsShowMany: t.procedure
    .input(
      z.object({
        ids: z.string().exactOptional(),
        comment_ids: z.string().exactOptional(),
        ticket_ids: z.string().exactOptional(),
      }),
    )
    .output(EmailNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EndUsersUserIdIdentities: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        'type[]': z.array(z.enum(['email', 'phone_number'])).exactOptional(),
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EndUsersUserIdIdentities: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        'type[]': z.array(z.enum(['email', 'phone_number'])).exactOptional(),
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        identity: EndUserIdentityCreateInputSchema,
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EndUsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EndUsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdMakePrimary: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdRequestVerification: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupMemberships: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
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
      z.object({
        group_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GroupMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupMembershipsGroupMembershipId: t.procedure
    .input(
      z.object({
        group_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .input(z.object({ ids: z.string().exactOptional() }))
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
    .input(z.object({ group_sla_policy_id: z.string() }))
    .output(GroupSLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(
      z.object({
        group_sla_policy_id: z.string(),
        group_sla_policy: GroupSLAPolicyUpdateInputSchema,
      }),
    )
    .output(GroupSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(z.object({ group_sla_policy_id: z.string() }))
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
      z.object({
        exclude_deleted: z.boolean().exactOptional(),
        include: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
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
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include: z.string().exactOptional(),
      }),
    )
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group: z.object({
          description: z
            .string()
            .meta({
              description: 'The description of the group',
              examples: ['Handles all customer support tickets'],
            })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({
              description:
                "If true, the group is public.\nIf false, the group is private.\nYou can't change a private group to a public group\n",
              examples: [true],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the group', examples: ['Updated Support Team'] })
            .exactOptional(),
        }),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdMemberships: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdMembershipsAssignable: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdUsers: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        role: z.string().exactOptional(),
        'role[]': z.array(z.string()).exactOptional(),
        permission_set: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        external_id: z.string().exactOptional(),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdUsersCount: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        role: z.string().exactOptional(),
        'role[]': z.array(z.string()).exactOptional(),
        permission_set: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
    .input(z.object({ name: z.string() }))
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsAvailableAgents: t.procedure
    .input(
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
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
      z.object({
        archive_immediately: z.boolean().exactOptional(),
        ticket: TicketImportInputSchema.exactOptional(),
      }),
    )
    .output(TicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ImportsTicketsCreateMany: t.procedure
    .input(
      z.object({
        archive_immediately: z.boolean().exactOptional(),
        tickets: z.array(TicketImportInputSchema).exactOptional(),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalIncrementalResourceSample: t.procedure
    .input(z.object({ start_time: z.int(), incremental_resource: z.string() }))
    .output(TimeBasedExportIncrementalTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalCustomObjectsCustomObjectKeyCursor: t.procedure
    .input(
      z.object({
        start_time: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        custom_object_key: z.string(),
        per_page: z.int().min(1).max(1000).default(1000).exactOptional(),
        'filter[exclude_deleted]': z.boolean().default(false).exactOptional(),
      }),
    )
    .output(IncrementalCustomObjectRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalOrganizations: t.procedure
    .input(z.object({ start_time: z.int(), per_page: z.int().exactOptional() }))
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
      z.object({
        start_time: z.int(),
        support_type_scope: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(ExportIncrementalTicketEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketMetricEvents: t.procedure
    .input(
      z.object({
        start_time: z.int(),
        include_changes: z.boolean().exactOptional(),
        exclude_deleted: z.boolean().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
      }),
    )
    .output(TicketMetricEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTickets: t.procedure
    .input(z.object({ start_time: z.int(), support_type_scope: z.string().exactOptional() }))
    .output(TimeBasedExportIncrementalTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketsCursor: t.procedure
    .input(
      z.object({
        start_time: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        support_type_scope: z.string().exactOptional(),
      }),
    )
    .output(CursorBasedExportIncrementalTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalUsers: t.procedure
    .input(z.object({ start_time: z.int(), per_page: z.int().exactOptional() }))
    .output(TimeBasedExportIncrementalUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalUsersCursor: t.procedure
    .input(
      z.object({
        start_time: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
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
    .input(z.object({ asset_type_id: z.string() }))
    .output(ItamAssetTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(z.object({ asset_type_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(
      z.object({
        asset_type_id: z.string(),
        asset_type: z
          .object({
            description: z
              .string()
              .nullable()
              .meta({ description: 'A description of the asset type' })
              .exactOptional(),
            external_id: z
              .string()
              .nullable()
              .meta({ description: 'An id you can use to link asset types to external data' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'A unique display name for the asset type' })
              .exactOptional(),
            photo: z
              .any()
              .nullable()
              .meta({
                description:
                  'Sets or removes the asset type\'s icon. Setting an icon requires a `multipart/form-data` request with a file field named `asset_type[photo][uploaded_data]` — see the "Adding a photo" code sample. Pass `null` to remove the existing icon via a normal JSON request.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ItamAssetTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFields: t.procedure
    .input(z.object({ asset_type_id: z.string() }))
    .output(ItamAssetTypeFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFieldsAssetTypeFieldId: t.procedure
    .input(
      z.object({
        asset_type_id: z.string(),
        asset_type_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ItamAssetFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssets: t.procedure
    .input(
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        'filter[ids]': z.string().exactOptional(),
        'filter[external_ids]': z.string().exactOptional(),
      }),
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
    .input(z.object({ asset_id: z.string() }))
    .output(ItamAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(z.object({ asset_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(
      z.object({
        asset_id: z.string(),
        asset: z
          .object({
            asset_tag: z
              .string()
              .nullable()
              .meta({ description: 'The tag for the asset' })
              .exactOptional(),
            asset_type_id: z.string().meta({ description: 'Id of the asset type' }).exactOptional(),
            custom_field_values: z
              .any()
              .nullable()
              .meta({
                description:
                  "Custom asset field keys and values. Only the supplied keys are updated. The keys must be custom fields applicable to the asset's asset type. A `null` for the object itself is accepted and leaves every custom field value untouched, as is `{}`. A `null` against an individual key is the opposite - it clears that field's value, unless the field is required, in which case the update is rejected",
              })
              .exactOptional(),
            external_id: z
              .string()
              .nullable()
              .meta({ description: 'An id you can use to link an asset to external data' })
              .exactOptional(),
            location_id: z
              .string()
              .nullable()
              .meta({ description: 'Id of the asset location' })
              .exactOptional(),
            manufacturer: z
              .string()
              .nullable()
              .meta({ description: "The asset's manufacturer name" })
              .exactOptional(),
            model: z
              .string()
              .nullable()
              .meta({ description: "The asset's model name" })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Display name for the asset. Cannot be set to an empty value' })
              .exactOptional(),
            notes: z.string().nullable().meta({ description: "The asset's notes" }).exactOptional(),
            organization_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'Id of the organization the asset is associated with' })
              .exactOptional(),
            purchase_cost: z
              .float32()
              .nullable()
              .meta({ description: "The asset's purchase cost" })
              .exactOptional(),
            purchase_date: z.iso
              .date()
              .nullable()
              .meta({ description: "The asset's purchase date" })
              .exactOptional(),
            serial_number: z
              .string()
              .nullable()
              .meta({ description: "The asset's serial number" })
              .exactOptional(),
            status_id: z
              .string()
              .meta({ description: 'Id of current status of the asset' })
              .exactOptional(),
            user_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .nullable()
              .meta({ description: 'Id of the user the asset is assigned to' })
              .exactOptional(),
            vendor: z
              .string()
              .nullable()
              .meta({ description: "The asset's vendor name" })
              .exactOptional(),
            warranty_expiration: z.iso
              .date()
              .nullable()
              .meta({ description: "The asset's warranty expiration date" })
              .exactOptional(),
          })
          .meta({
            description:
              'Only the supplied properties are updated. Properties omitted from the request keep their current values',
          }),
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
      z.object({
        query: z.string(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z.int().exactOptional(),
      }),
    )
    .output(ItamAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetsSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z.int().exactOptional(),
        body: z.union([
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
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ItamAssetFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementFieldsId: t.procedure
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
  patchApiV2ItAssetManagementFieldsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        asset_type_ids: z
          .xor([z.array(z.string()), z.enum(['all', 'none'])])
          .meta({
            description:
              'Array of asset type ids, "all", or "none". If "none", the field isn\'t attached to any asset type.',
          })
          .exactOptional(),
        field: ItamAssetFieldSchema.exactOptional(),
      }),
    )
    .output(ItamAssetFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementLocations: t.procedure
    .input(
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
    .input(z.object({ location_id: z.string() }))
    .output(ItamAssetLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(z.object({ location_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(
      z.object({
        location_id: z.string(),
        location: z
          .object({
            external_id: z
              .string()
              .nullable()
              .meta({ description: 'An id you can use to connect a location to external data' })
              .exactOptional(),
            name: z.string().meta({ description: 'Display name for the location' }).exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ status_id: z.string() }))
    .output(ItamAssetStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(z.object({ status_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(
      z.object({
        status_id: z.string(),
        status: z
          .object({
            description: z
              .string()
              .nullable()
              .meta({ description: 'Description of the status' })
              .exactOptional(),
            external_id: z
              .string()
              .nullable()
              .meta({ description: 'An id you can use to connect a status to external data' })
              .exactOptional(),
            name: z.string().meta({ description: 'Display name for the status' }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(ItamAssetStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatuses: t.procedure
    .input(
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(JobStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatusesJobStatusId: t.procedure
    .input(z.object({ job_status_id: z.string() }))
    .output(z.union([JobStatusResponseSchema, UserMigrationJobStatusResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatusesShowMany: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(JobStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Locales: t.procedure.output(LocalesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2LocalesLocaleId: t.procedure
    .input(z.object({ locale_id: z.string() }))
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
      z.object({
        include: z.string().exactOptional(),
        access: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        category: z.int().exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        only_viewable: z.boolean().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
      }),
    )
    .output(MacrosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Macros: t.procedure
    .input(z.object({ macro: MacroInputSchema.exactOptional() }))
    .output(z.object({ macro: MacroObjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMacroId: t.procedure
    .input(
      z.object({
        macro_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(MacroResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2MacrosMacroId: t.procedure
    .input(
      z.object({
        macro_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        macro: MacroInputSchema.exactOptional(),
      }),
    )
    .output(z.object({ macro: MacroObjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MacrosMacroId: t.procedure
    .input(
      z.object({
        macro_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMacroIdApply: t.procedure
    .input(
      z.object({
        macro_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        normalize_comment: z.boolean().exactOptional(),
      }),
    )
    .output(MacroApplyTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMacroIdAttachments: t.procedure
    .input(
      z.object({
        macro_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(MacroAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MacrosMacroIdAttachments: t.procedure
    .input(
      z.object({
        macro_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(MacroAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosActions: t.procedure
    .output(z.object({ actions: z.array(z.any()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosActive: t.procedure
    .input(
      z.object({
        include: z.string().exactOptional(),
        access: z.string().exactOptional(),
        category: z.int().exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
      }),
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
      z.object({
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(MacroAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosAttachmentsAttachmentIdContent: t.procedure
    .input(
      z.object({
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        definitions: z.object({ actions: z.array(z.any()).exactOptional() }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MacrosDestroyMany: t.procedure
    .input(
      z.object({
        ids: z.array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosGroups: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
      }),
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
      z.object({
        macro_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(MacroResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosSearch: t.procedure
    .input(
      z.object({
        include: z.string().exactOptional(),
        access: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        category: z.int().exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        only_viewable: z.boolean().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        query: z.string(),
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
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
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
      z.object({
        oauth_client_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OauthClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OauthClientsOauthClientId: t.procedure
    .input(
      z.object({
        oauth_client_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OauthClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthClientsOauthClientId: t.procedure
    .input(
      z.object({
        oauth_client_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OauthClientsOauthClientIdGenerateSecret: t.procedure
    .input(
      z.object({
        oauth_client_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OauthClientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClients: t.procedure
    .input(
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(GlobalClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClientsGlobalClientId: t.procedure
    .input(
      z.object({
        global_client_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GlobalClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClientsTokenSummary: t.procedure
    .input(
      z.object({
        global_client_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        include_expired: z.boolean().exactOptional(),
      }),
    )
    .output(GlobalClientsTokenSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthTokens: t.procedure
    .input(
      z.object({
        client_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        global_client_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        all: z.boolean().exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(OAuthTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthTokensOauthTokenId: t.procedure
    .input(
      z.object({
        oauth_token_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OAuthTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthTokensOauthTokenId: t.procedure
    .input(
      z.object({
        oauth_token_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        resolve_dc: z.boolean().exactOptional(),
      }),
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
      z.object({
        organization_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      }),
    )
    .output(OrganizationFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      z.object({
        organization_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
        organization_field: OrganizationFieldUpdateInputSchema.exactOptional(),
      }),
    )
    .output(OrganizationFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      z.object({
        organization_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationFieldsReorder: t.procedure
    .input(OrganizationFieldsReorderRequestSchema)
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMemberships: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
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
      z.object({
        organization_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      z.object({
        organization_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMergesOrganizationMergeId: t.procedure
    .input(z.object({ organization_merge_id: z.string() }))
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
      z.object({
        organization_subscription_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationSubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationSubscriptionsOrganizationSubscriptionId: t.procedure
    .input(
      z.object({
        organization_subscription_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Organizations: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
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
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
    )
    .output(OrganizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsOrganizationId: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        organization: OrganizationUpdateInputSchema.exactOptional(),
      }),
    )
    .output(OrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsOrganizationId: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsOrganizationIdMerge: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        organization_merge: z
          .object({
            winner_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The id of the winning organization.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationMergeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdMerges: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationMergeListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdOrganizationMemberships: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdRelated: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationsRelatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdRequests: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdSubscriptions: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        safe_update: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
            writeOnly: true,
          })
          .exactOptional(),
        tags: z
          .xor([z.array(z.string()).nullable(), z.string()])
          .meta({
            description:
              'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
            examples: [['customer']],
          })
          .exactOptional(),
        updated_stamp: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
            writeOnly: true,
          })
          .exactOptional(),
        via: z
          .object({
            author_zrn: z
              .string()
              .nullable()
              .meta({
                description:
                  'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
                writeOnly: true,
              })
              .exactOptional(),
            channel: z
              .string()
              .nullable()
              .meta({
                description:
                  'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tags: z
          .xor([z.array(z.string()).nullable(), z.string()])
          .meta({
            description:
              'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
            examples: [['important']],
          })
          .exactOptional(),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTickets: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTicketsCount: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        count: z
          .object({
            refreshed_at: z.iso.datetime({ offset: true }).exactOptional(),
            value: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdUsers: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        role: z.string().exactOptional(),
        'role[]': z.array(z.string()).exactOptional(),
        permission_set: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        external_id: z.string().exactOptional(),
        sort_by: z.enum(['id', 'name', 'created_at', 'updated_at']).exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdUsersCount: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        role: z.string().exactOptional(),
        'role[]': z.array(z.string()).exactOptional(),
        permission_set: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(CountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsAutocomplete: t.procedure
    .input(
      z.object({
        name: z.string(),
        field_id: z.string().exactOptional(),
        source: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
    )
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsCount: t.procedure
    .input(
      z.object({
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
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
    .input(z.object({ ids: z.string().exactOptional(), external_ids: z.string().exactOptional() }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsSearch: t.procedure
    .input(z.object({ external_id: z.int().exactOptional(), name: z.string().exactOptional() }))
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsShowMany: t.procedure
    .input(z.object({ ids: z.string().exactOptional(), external_ids: z.string().exactOptional() }))
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsUpdateMany: t.procedure
    .input(
      z.object({
        ids: z.string().exactOptional(),
        external_ids: z.string().exactOptional(),
        body: z.union([OrganizationBulkUpdateRequestSchema, OrganizationBatchUpdateRequestSchema]),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Problems: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
    )
    .output(ListTicketProblemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProblemsAutocomplete: t.procedure
    .input(z.object({ text: z.string().exactOptional() }))
    .output(ListTicketProblemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PushNotificationDevicesDestroyMany: t.procedure
    .input(PushNotificationDevicesRequestSchema)
    .output(z.string().meta({ description: 'empty', examples: [''] }))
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
    .input(z.object({ queue_id: z.string() }))
    .output(QueueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2QueuesQueueId: t.procedure
    .input(z.object({ queue_id: z.string(), queue: QueueUpdateInputSchema }))
    .output(QueueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2QueuesQueueId: t.procedure.input(z.object({ queue_id: z.string() })).mutation(() => {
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
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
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
      z.object({
        support_address_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SupportAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      z.object({
        support_address_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SupportAddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      z.object({
        support_address_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RecipientAddressesSupportAddressIdVerify: t.procedure
    .input(
      z.object({
        support_address_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RelationshipsDefinitionsTargetType: t.procedure
    .input(z.object({ target_type: z.string(), source_type: z.string().exactOptional() }))
    .output(RelationshipFilterDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RemoteAuthentications: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(RemoteAuthenticationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Requests: t.procedure
    .input(
      z.object({
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        status: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
      }),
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
      z.object({
        request_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(RequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RequestsRequestId: t.procedure
    .input(
      z.object({
        request_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        request: RequestUpdateInputSchema.exactOptional(),
      }),
    )
    .output(RequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestIdComments: t.procedure
    .input(
      z.object({
        request_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        since: z.string().exactOptional(),
        role: z.string().exactOptional(),
      }),
    )
    .output(TicketCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestIdCommentsTicketCommentId: t.procedure
    .input(
      z.object({
        request_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketCommentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsCcd: t.procedure
    .input(
      z.object({ sort_by: z.string().exactOptional(), sort_order: z.string().exactOptional() }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsOpen: t.procedure
    .input(
      z.object({ sort_by: z.string().exactOptional(), sort_order: z.string().exactOptional() }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsSearch: t.procedure
    .input(z.object({ query: z.string().exactOptional() }))
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsSolved: t.procedure
    .input(
      z.object({ sort_by: z.string().exactOptional(), sort_order: z.string().exactOptional() }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ResourceCollections: t.procedure
    .input(z.object({ per_page: z.int().min(1).exactOptional() }))
    .output(ResourceCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ResourceCollections: t.procedure.output(JobStatusResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      z.object({
        resource_collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      z.object({
        resource_collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      z.object({
        resource_collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAgentsUserIdInstanceValues: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SkillBasedRoutingAttributeValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAgentsUserIdInstanceValues: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attribute_value_ids: z
          .array(z.string())
          .meta({ description: 'The IDs of the attribute values to set for the agent' }),
      }),
    )
    .output(SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAgentsInstanceValues: t.procedure
    .input(
      z.object({
        'filter[agent_ids]': z.string(),
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z.int32().min(1).max(100).exactOptional(),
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
    .input(z.object({ include: z.string().exactOptional() }))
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
    .input(z.object({ attribute_id: z.string() }))
    .output(SkillBasedRoutingAttributeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RoutingAttributesAttributeId: t.procedure
    .input(z.object({ attribute_id: z.string() }))
    .output(SkillBasedRoutingAttributeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RoutingAttributesAttributeId: t.procedure
    .input(z.object({ attribute_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeIdValues: t.procedure
    .input(z.object({ attribute_id: z.string() }))
    .output(SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAttributesAttributeIdValues: t.procedure
    .input(z.object({ attribute_id: z.string() }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(z.object({ attribute_id: z.string(), attribute_value_id: z.string() }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(z.object({ attribute_id: z.string(), attribute_value_id: z.string() }))
    .output(SkillBasedRoutingAttributeValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(z.object({ attribute_id: z.string(), attribute_value_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(z.object({ attribute_id: z.string(), attribute_value_id: z.string() }))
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
      z.object({
        ticket_ids: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SkillBasedRoutingTicketFulfilledResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingTicketsTicketIdInstanceValues: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SkillBasedRoutingAttributeValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingTicketsTicketIdInstanceValues: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attribute_value_ids: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'The ids of the attribute values to assign. Each id must be a valid UUID. Sending `null`,\n`[]`, or omitting this field entirely clears every attribute value\ncurrently assigned. There is no way to leave the existing set unchanged while calling this endpoint\n',
          })
          .exactOptional(),
      }),
    )
    .output(SkillBasedRoutingAttributeValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatings: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(SatisfactionRatingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatingsSatisfactionRatingId: t.procedure
    .input(
      z.object({
        satisfaction_rating_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        satisfaction_reason_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        id: z.string(),
        filters: z
          .string()
          .meta({
            description:
              'A JSON-stringified array of filter field IDs to persist alongside the search. Optional.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name given by the agent to the saved search. Must be 255 characters or less.',
          }),
        query: z
          .string()
          .meta({ description: 'The search query string. Must be 2000 characters or less.' }),
        type: z
          .enum(['ticket', 'user', 'organization', 'side_conversation', 'article'])
          .meta({ description: 'The type of object the search applies to' }),
      }),
    )
    .output(SavedSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SavedSearchesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2Search: t.procedure
    .input(
      z.object({
        query: z.string(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        brand_id: z
          .xor([
            z.literal('all'),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SearchCount: t.procedure
    .input(
      z.object({
        query: z.string(),
        brand_id: z
          .xor([
            z.literal('all'),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .exactOptional(),
      }),
    )
    .output(SearchCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SearchExport: t.procedure
    .input(
      z.object({
        query: z.string(),
        'page[size]': z.int().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'filter[type]': z.string(),
        include: z.string().exactOptional(),
      }),
    )
    .output(SearchExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SecuritySettings: t.procedure
    .input(
      z.object({
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(SecuritySettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Sessions: t.procedure
    .input(
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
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
      z.object({
        sharing_agreement_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SharingAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      z.object({
        sharing_agreement_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sharing_agreement: SharingAgreementUpdateInputSchema,
      }),
    )
    .output(SharingAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      z.object({
        sharing_agreement_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Skips: t.procedure
    .input(z.object({ sort_order: z.enum(['asc', 'desc']).exactOptional() }))
    .output(TicketSkipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Skips: t.procedure
    .input(
      z.object({
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        skip: z.object({
          reason: z
            .string()
            .meta({ description: 'Reason for skipping the ticket', examples: ['I have no idea.'] })
            .exactOptional(),
          ticket_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the ticket to skip', examples: [123] }),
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
      z.object({
        sla_policy_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      z.object({
        sla_policy_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sla_policy: SLAPolicyUpdateInputSchema,
      }),
    )
    .output(SLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      z.object({
        sla_policy_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuspendedTickets: t.procedure
    .input(
      z.object({
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
      }),
    )
    .output(SuspendedTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuspendedTicketsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SuspendedTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SuspendedTicketsId: t.procedure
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
  putApiV2SuspendedTicketsIdRecover: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        ids: z.string().meta({ examples: ['1,2,3'] }),
        author: z
          .object({
            email: z
              .email()
              .meta({ description: 'Email address to identify the author' })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'User ID to set as the author of recovered tickets' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SuspendedTicketsDestroyMany: t.procedure
    .input(z.object({ ids: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SuspendedTicketsExport: t.procedure
    .output(SuspendedTicketsExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SuspendedTicketsRecoverMany: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(RecoverSuspendedTicketsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
      }),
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
      z.object({
        target_failure_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        target_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TargetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TargetsTargetId: t.procedure
    .input(
      z.object({
        target_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TargetsTargetId: t.procedure
    .input(
      z.object({
        target_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .input(z.object({ task_list_template_id: z.string() }))
    .output(TaskListTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(
      z.object({
        task_list_template_id: z.string(),
        task_list_template: z.object({
          description: z
            .string()
            .meta({ description: 'The new description of the task list template' })
            .exactOptional(),
          is_active: z
            .boolean()
            .meta({ description: 'The new active status of the task list template' })
            .exactOptional(),
          is_required: z
            .boolean()
            .meta({ description: 'Whether the task list template is required' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The new name of the task list template' })
            .exactOptional(),
          tasks: z
            .array(
              z.union([
                z
                  .object({
                    _destroy: z.literal(true).meta({ description: 'If true, deletes the task' }),
                    id: z
                      .string()
                      .meta({
                        description: 'The id of the task to delete from a task list template',
                      }),
                  })
                  .meta({ description: 'Delete an existing task' }),
                z
                  .object({
                    description: z
                      .string()
                      .meta({ description: 'The new description of the task' })
                      .exactOptional(),
                    id: z.string().meta({ description: 'The id of the task to update' }),
                    name: z
                      .string()
                      .meta({ description: 'The new name of the task' })
                      .exactOptional(),
                    position: z
                      .int()
                      .meta({
                        description: 'The new position of the task within the task list template',
                      })
                      .exactOptional(),
                    required: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the task is required when an agent adds the task list to a ticket',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Update an existing task' }),
                z
                  .object({
                    description: z
                      .string()
                      .meta({ description: 'The description of the task' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'The name of the task' }),
                    position: z
                      .int()
                      .meta({
                        description: 'The position of the task within the task list template',
                      })
                      .exactOptional(),
                    required: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the task is required when an agent adds the task list to a ticket',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Create a new task' }),
              ]),
            )
            .meta({ description: 'Tasks to create, update, or delete for the template' })
            .exactOptional(),
        }),
      }),
    )
    .output(TaskListTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(z.object({ task_list_template_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListTemplatesTaskListTemplateIdTasks: t.procedure
    .input(z.object({ task_list_template_id: z.string() }))
    .output(TasksByTaskListTemplateIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListId: t.procedure
    .input(z.object({ task_list_id: z.string() }))
    .output(TaskListInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListsTaskListId: t.procedure
    .input(
      z.object({
        task_list_id: z.string(),
        task_list: z
          .object({
            description: z
              .string()
              .meta({ description: 'The description of the task list' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of the task list' }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(TaskListInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListsTaskListId: t.procedure
    .input(z.object({ task_list_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListIdTaskItems: t.procedure
    .input(z.object({ task_list_id: z.string() }))
    .output(TaskItemInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TaskListsTaskListIdTaskItems: t.procedure
    .input(
      z.object({
        task_list_id: z.string(),
        task_item: z
          .object({
            description: z
              .string()
              .meta({ description: 'The description of the task item' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of the task item' }),
          })
          .exactOptional(),
      }),
    )
    .output(TaskItemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(z.object({ task_list_id: z.string(), task_item_id: z.string() }))
    .output(TaskItemInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(
      z.object({
        task_list_id: z.string(),
        task_item_id: z.string(),
        task_item: z
          .object({
            completed: z
              .boolean()
              .meta({
                description:
                  'If true, marks the task item as complete. The response returns the completion status in `is_completed`',
              })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the task item' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of the task item' }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(TaskItemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(z.object({ task_list_id: z.string(), task_item_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketAudits: t.procedure
    .input(
      z.object({
        'page[before]': z.string().exactOptional(),
        'page[after]': z.string().exactOptional(),
        'page[size]': z.int().exactOptional(),
      }),
    )
    .output(TicketAuditsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketContentPins: t.procedure
    .input(z.object({ ticket_id: z.string().exactOptional() }))
    .output(
      z.object({
        count: z
          .int()
          .meta({ description: 'Total number of content pins for the ticket.' })
          .exactOptional(),
        ticket_content_pins: z.array(TicketContentPinSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketContentPins: t.procedure
    .input(
      z.object({
        ticket_content_pin: z
          .object({
            content_id: z.string().meta({ description: 'The id of the content to pin' }),
            content_type: z.string().meta({ description: 'The type of content being pinned.' }),
            locale: z
              .string()
              .meta({
                description: 'The locale for the content pin. This is required only for articles.',
              })
              .exactOptional(),
            ticket_id: z
              .string()
              .meta({ description: 'The id of the ticket to which the content pin will be added' }),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ticket_content_pin: TicketContentPinSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketContentPinsContentPinId: t.procedure
    .input(z.object({ content_pin_id: z.string() }))
    .output(z.object({ ticket_content_pin: TicketContentPinSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFields: t.procedure
    .input(
      z.object({
        locale: z.string().exactOptional(),
        creator: z.boolean().exactOptional(),
        active_forms_count: z.boolean().exactOptional(),
        only_system_fields: z.boolean().exactOptional(),
        include_anonymous_availability: z.boolean().exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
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
      z.object({
        ticket_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        creator: z.boolean().exactOptional(),
      }),
    )
    .output(TicketFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      z.object({
        ticket_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        creator: z.boolean().exactOptional(),
        ticket_field: TicketFieldUpdateInputSchema,
      }),
    )
    .output(TicketFieldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      z.object({
        ticket_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        creator: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldIdOptions: t.procedure
    .input(
      z.object({
        ticket_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CustomFieldOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFieldsTicketFieldIdOptions: t.procedure
    .input(
      z.object({
        ticket_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        custom_field_option: z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .meta({
              description:
                'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The display name of the option' }),
          position: z
            .int()
            .meta({
              description:
                'The position of the option in the list. Defaults to the last position when omitted on create',
            })
            .exactOptional(),
          value: z
            .string()
            .meta({
              description:
                'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
            })
            .exactOptional(),
        }),
      }),
    )
    .output(CustomFieldOptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId: t.procedure
    .input(
      z.object({
        ticket_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_field_option_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CustomFieldOptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId: t.procedure
    .input(
      z.object({
        ticket_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_field_option_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        ticket_field_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
          }),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsShowMany: t.procedure
    .input(
      z.object({
        ids: z.string().exactOptional(),
        keys: z.string().exactOptional(),
        creator: z.boolean().exactOptional(),
        exclude_sub_selection_options: z.boolean().exactOptional(),
      }),
    )
    .output(TicketFieldsShowManyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormStatuses: t.procedure
    .input(
      z.object({
        ticket_form_id: z.string().exactOptional(),
        filter: z
          .object({
            custom_status_id: z
              .string()
              .meta({ description: 'Filter by custom status ID (comma-separated)' })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'Filter by status ID (comma-separated)' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormStatusesShowMany: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(TicketFormStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketForms: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        end_user_visible: z.boolean().exactOptional(),
        fallback_to_default: z.boolean().exactOptional(),
        form_type: z.enum(['standard', 'service_catalog', 'all']).exactOptional(),
        associated_to_brand: z.boolean().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
        locale: z.string().exactOptional(),
      }),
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
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketFormResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormId: t.procedure
    .input(
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_form: TicketFormUpdateInputSchema,
      }),
    )
    .output(TicketFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormId: t.procedure
    .input(
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFormsTicketFormIdClone: t.procedure
    .input(
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        prepend_clone_title: z
          .boolean()
          .nullable()
          .meta({
            description:
              "If true, the copy's name is the source form's name prefixed with a localized \"Copy of\" label. If false, null or\nomitted, the copy keeps the source form's name verbatim\n",
          })
          .exactOptional(),
      }),
    )
    .output(TicketFormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_form_status: z.array(TicketFormStatusesUpdateParamsSchema),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_form_status: z.array(TicketFormStatusesCreateParamsSchema),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z.array(z.string()).meta({ description: 'List of ids to delete' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId: t.procedure
    .input(
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_form_status_id: z.string(),
        ticket_form_status: z.object({
          _destroy: z
            .string()
            .meta({ description: 'Set to `"1"` to delete the association.' })
            .exactOptional(),
          custom_status_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
        }),
      }),
    )
    .output(TicketFormStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId: t.procedure
    .input(
      z.object({
        ticket_form_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_form_status_id: z.string(),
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
      z.object({
        ids: z.string(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
        active: z.boolean().exactOptional(),
        end_user_visible: z.boolean().exactOptional(),
        fallback_to_default: z.boolean().exactOptional(),
        associated_to_brand: z.boolean().exactOptional(),
      }),
    )
    .output(TicketFormsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketMetrics: t.procedure
    .input(
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(TicketMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketMetricsTicketMetricId: t.procedure
    .input(z.object({ ticket_metric_id: z.string() }))
    .output(TicketMetricsByTicketMetricIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tickets: t.procedure
    .input(
      z.object({
        external_id: z.string().exactOptional(),
        sort_by: z
          .enum([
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
          ])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        support_type_scope: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Tickets: t.procedure
    .input(
      z.object({
        include: z.string().exactOptional(),
        system_metadata: z
          .any()
          .meta({
            description: 'System metadata for the request, typically set by internal clients',
          })
          .exactOptional(),
        ticket: TicketObjectSchema,
      }),
    )
    .output(TicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include: z.string().exactOptional(),
        reduced_payload_size: z.boolean().exactOptional(),
        remove_duplicate_fields: z.boolean().exactOptional(),
      }),
    )
    .output(TicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        system_metadata: z
          .any()
          .meta({
            description: 'System metadata for the request, typically set by internal clients',
          })
          .exactOptional(),
        ticket: TicketObjectSchema.exactOptional(),
      }),
    )
    .output(TicketUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdAudits: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        sort: z.string().exactOptional(),
        include: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
        filter_events: z.array(z.string()).exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(TicketAuditsResponseNoneCursorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdAuditsTicketAuditId: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_audit_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketAuditResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdAuditsTicketAuditIdMakePrivate: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_audit_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdAuditsCount: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketAuditsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdCollaborators: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ListTicketCollaboratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdComments: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_inline_images: z.boolean().exactOptional(),
        include: z.string().exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        sort: z.enum(['created_at', '-created_at']).exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(TicketCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsCommentIdAttachmentsAttachmentIdRedact: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsTicketCommentIdMakePrivate: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsTicketCommentIdRedact: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        text: z
          .string()
          .meta({ description: 'The word or string to permanently redact from the comment' }),
      }),
    )
    .output(TicketCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdCommentsCount: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketCommentsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdConversationLog: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(ConversationLogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdEmailCcs: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ListTicketEmailCCsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdFollowers: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ListTicketFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdGroupSlasPolicyMetrics: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        policy_metrics: z
          .array(
            z.object({
              breach_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              days: z.int().exactOptional(),
              hours: z.int().exactOptional(),
              metric: z.string().exactOptional(),
              minutes: z.int().exactOptional(),
              stage: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdIncidents: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ListTicketIncidentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMacrosMacroIdApply: t.procedure
    .input(
      z.object({
        macro_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        normalize_comment: z.boolean().exactOptional(),
      }),
    )
    .output(MacroApplyTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdMarkAsSpam: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string().meta({ examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdMerge: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ids: z
          .array(z.int())
          .meta({ description: 'Ids of tickets to merge into the target ticket' }),
        source_comment: z
          .string()
          .meta({ description: 'Private comment to add to the source ticket' })
          .exactOptional(),
        source_comment_is_public: z
          .boolean()
          .meta({ description: 'Whether comment in source tickets are public or private' })
          .exactOptional(),
        target_comment: z
          .string()
          .meta({ description: 'Private comment to add to the target ticket' })
          .exactOptional(),
        target_comment_is_public: z
          .boolean()
          .meta({ description: 'Whether comment in target ticket is public or private' })
          .exactOptional(),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMetricEvents: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.record(
        z.string(),
        z.array(
          z.object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            instance_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            metric: z.string().exactOptional(),
            ticket_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            time: z.iso.datetime({ offset: true }).exactOptional(),
            type: z.string().exactOptional(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMetrics: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketMetricsByTicketMetricIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdParentTicketTasks: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ParentTicketTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdRelated: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketRelatedInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdSatisfactionRating: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        satisfaction_rating: SatisfactionRatingInputSchema,
      }),
    )
    .output(SatisfactionRatingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdSkips: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(TicketSkipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdSlasPolicyMetrics: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        policy_metrics: z
          .array(
            z.object({
              breach_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              days: z.int().exactOptional(),
              hours: z.int().exactOptional(),
              metric: z.string().exactOptional(),
              minutes: z.int().exactOptional(),
              stage: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTags: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdTags: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        safe_update: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
            writeOnly: true,
          })
          .exactOptional(),
        tags: z
          .xor([z.array(z.string()).nullable(), z.string()])
          .meta({
            description:
              'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
            examples: [['customer']],
          })
          .exactOptional(),
        updated_stamp: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
            writeOnly: true,
          })
          .exactOptional(),
        via: z
          .object({
            author_zrn: z
              .string()
              .nullable()
              .meta({
                description:
                  'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
                writeOnly: true,
              })
              .exactOptional(),
            channel: z
              .string()
              .nullable()
              .meta({
                description:
                  'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTags: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tags: z
          .xor([z.array(z.string()).nullable(), z.string()])
          .meta({
            description:
              'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
            examples: [['important']],
          })
          .exactOptional(),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketIdTags: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tags: z.string().exactOptional(),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskItemsTaskItemIdSubticket: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        task_item_id: z.string(),
        subticket: z.object({
          assignee_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The id of the assignee' })
            .exactOptional(),
          comment: z.object({
            body: z.string().max(1000).meta({ description: 'The first comment body' }),
            public: z
              .boolean()
              .meta({ description: 'Whether the first comment is public. Defaults to false.' })
              .exactOptional(),
          }),
          requester_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The id of the requester. Defaults to the current user when omitted.',
            })
            .exactOptional(),
          status: z
            .enum(['new', 'open', 'pending', 'hold'])
            .meta({
              description:
                'The initial status of the subticket. Supported values are new, open, pending, and hold.',
            })
            .exactOptional(),
          subject: z.string().meta({ description: 'The subject of the subticket' }),
        }),
      }),
    )
    .output(SubticketCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        task_item_id: z.string(),
      }),
    )
    .output(TaskObjectLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        task_item_id: z.string(),
        link: z.object({
          linked_object_id: z
            .string()
            .meta({ description: 'The id of the existing ticket to link' }),
          object_type: z
            .literal('Ticket')
            .meta({ description: 'The object type to link. The only supported value is Ticket.' }),
        }),
      }),
    )
    .output(TaskObjectLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksTaskObjectLinkId: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        task_item_id: z.string(),
        task_object_link_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTaskLists: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TaskListByTicketIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskLists: t.procedure
    .input(
      z.object({
        ticket_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        task_list: z
          .object({
            description: z
              .string()
              .meta({ description: 'The description of the custom task list.' })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  'The name of the custom task list. Required if `task_list_template_id` is not provided.',
              })
              .exactOptional(),
            task_list_template_id: z
              .string()
              .meta({
                description:
                  'The id of the task list template to attach to the ticket. Required if not creating a custom task list.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'To create a task list from a template, provide `task_list_template_id`.\nTo create a custom task list without a template, provide `name` (and optionally `description`).\n',
          })
          .exactOptional(),
      }),
    )
    .output(TaskListCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsAutocomplete: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        support_type_scope: z.string().exactOptional(),
        field_id: z.string().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsCount: t.procedure
    .output(
      z.object({
        count: z
          .object({
            refreshed_at: z.iso.datetime({ offset: true }).exactOptional(),
            value: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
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
    .input(z.object({ ids: z.string() }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsMarkManyAsSpam: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsMessagingConversationsConversationIdTicket: t.procedure
    .input(
      z.object({ conversation_id: z.string().meta({ examples: ['f82db38d3dbf67fe2d1e1233'] }) }),
    )
    .output(TicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsRecent: t.procedure.output(TicketsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2TicketsShowMany: t.procedure
    .input(z.object({ ids: z.string(), include: z.string().exactOptional() }))
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsUpdateMany: t.procedure
    .input(z.object({ ids: z.string().exactOptional(), body: TicketsUpdateRequestSchema }))
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggerCategories: t.procedure
    .input(
      z.object({
        page: z
          .object({
            after: z.string().exactOptional(),
            before: z.string().exactOptional(),
            size: z.int().exactOptional(),
          })
          .exactOptional(),
        sort: z
          .enum([
            'position',
            '-position',
            'name',
            '-name',
            'created_at',
            '-created_at',
            'updated_at',
            '-updated_at',
          ])
          .exactOptional(),
        include: z.literal('rule_counts').exactOptional(),
      }),
    )
    .output(z.intersection(TriggerCategoriesResponseSchema, PaginationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggerCategories: t.procedure
    .input(
      z.object({
        trigger_category: z
          .object({
            name: z.string(),
            position: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(TriggerCategoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(z.object({ trigger_category_id: z.string() }))
    .output(TriggerCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(z.object({ trigger_category_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(
      z.object({
        trigger_category_id: z.string(),
        trigger_category: TriggerCategoryRequestSchema.exactOptional(),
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
      z.object({
        active: z.boolean().exactOptional(),
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        category_id: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        include: z.string().exactOptional(),
      }),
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
      z.object({
        trigger_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TriggerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TriggersTriggerId: t.procedure
    .input(
      z.object({
        trigger_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        trigger: TriggerUpdateObjectSchema.exactOptional(),
      }),
    )
    .output(TriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TriggersTriggerId: t.procedure
    .input(
      z.object({
        trigger_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerIdRevisions: t.procedure
    .input(
      z.object({
        trigger_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z.int().min(1).max(1000).default(1000).exactOptional(),
        cursor: z.string().exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(TriggerRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerIdRevisionsTriggerRevisionId: t.procedure
    .input(
      z.object({
        trigger_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        trigger_revision_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include: z.string().exactOptional(),
      }),
    )
    .output(TriggerRevisionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersActive: t.procedure
    .input(
      z.object({
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        category_id: z.string().exactOptional(),
      }),
    )
    .output(TriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersDefinitions: t.procedure.output(TriggerDefinitionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2TriggersDestroyMany: t.procedure.input(z.object({ ids: z.string() })).mutation(() => {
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
      z.object({
        query: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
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
      z.object({
        fail_on_validate: z
          .boolean()
          .meta({
            description:
              'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
          })
          .exactOptional(),
        trigger: TriggerObjectSchema.exactOptional(),
      }),
    )
    .output(TriggerValidationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Uploads: t.procedure
    .input(z.object({ filename: z.string() }))
    .output(AttachmentUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UploadsToken: t.procedure.input(z.object({ token: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UserFields: t.procedure
    .input(
      z.object({
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        resolve_dc: z.boolean().exactOptional(),
      }),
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
      z.object({
        user_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      }),
    )
    .output(UserFieldResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UserFieldsUserFieldId: t.procedure
    .input(
      z.object({
        user_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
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
      z.object({
        user_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldIdOptions: t.procedure
    .input(
      z.object({
        user_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      }),
    )
    .output(CustomFieldOptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserFieldsUserFieldIdOptions: t.procedure
    .input(
      z.object({
        user_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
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
      z.object({
        user_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
        user_field_option_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CustomFieldOptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserFieldsUserFieldIdOptionsUserFieldOptionId: t.procedure
    .input(
      z.object({
        user_field_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
        user_field_option_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UserFieldsReorder: t.procedure
    .input(UserFieldsReorderRequestSchema)
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsShowMany: t.procedure
    .input(z.object({ keys: z.string().exactOptional() }))
    .output(UserFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure
    .input(
      z.object({
        role: z.string().exactOptional(),
        'role[]': z.array(z.string()).exactOptional(),
        permission_set: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        external_id: z.string().exactOptional(),
        include: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
        brand_id: z
          .xor([
            z.literal('all'),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .exactOptional(),
      }),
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
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include: z.string().exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user: z.intersection(
          UserUpdateInputSchema,
          z.looseObject({
            separation: z
              .xor([
                UserBrandSeparationInputSchema,
                z
                  .object({ scope: z.literal('account') })
                  .refine((val) => typeof val !== 'object' || val === null || Array.isArray(val)),
              ])
              .meta({
                description:
                  'Requested separation scope for single-user Update only. Requires full\nbrand user separation and customer-directed migrations. The source\nmust be an active account-scoped end user with no confirmed brand\ninteractions, including with the destination; comment interactions\ncan also prevent a move. The destination must be active and accept\nseparated users. Identity and external-ID ownership must not conflict\nwith the proposed values, including other changes in this request.\nThe caller needs edit permission in both scopes. The update preserves\nthe user ID, finishes synchronously, and returns the normal user, not\na migration or job. No migration_id is needed. Brand-to-account and\nbrand-to-brand moves are unsupported. Repeating the current scope is\nan ordinary update. Supplying brand_id can infer scope: brand.\nIneligible moves return 422; permission failures return 403. If Search\nor side conversations cannot check eligibility, retry after 503.\nOrdinary updates remain available independently of this capability.\n',
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdBrandAgents: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(BrandAgentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdBrandAgentsBrandAgentId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        brand_agent_id: z.string(),
      }),
    )
    .output(BrandAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdClone: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user: z.object({ separation: UserBrandSeparationInputSchema }),
      }),
    )
    .output(AdHocUserMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdComplianceDeletionStatuses: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        application: z.string().exactOptional(),
      }),
    )
    .output(ComplianceDeletionStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdEntitlementsFull: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserEntitlementsFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupMemberships: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        include: z.string().exactOptional(),
        per_page: z.int().min(1).exactOptional(),
      }),
    )
    .output(GroupMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdGroupMemberships: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_membership: z
          .object({
            default: z
              .boolean()
              .meta({
                description:
                  "If true, tickets assigned directly to the agent will assume this membership's group",
                examples: [false],
              })
              .exactOptional(),
            group_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The id of a group', examples: [88] }),
          })
          .meta({
            description:
              'Group membership object. Note that user_id is derived from the URL path parameter and should not be included in the request body',
          }),
      }),
    )
    .output(GroupMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupMembershipsGroupMembershipId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GroupMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdGroupMembershipsGroupMembershipId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdGroupMembershipsGroupMembershipIdMakeDefault: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GroupMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroups: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        exclude_deleted: z.boolean().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
    )
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupsCount: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GroupsCountObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdIdentities: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        type: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        page: z
          .object({
            after: z
              .string()
              .meta({
                description: 'Cursor token for fetching next page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            before: z
              .string()
              .meta({
                description: 'Cursor token for fetching previous page',
                examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
              })
              .exactOptional(),
            size: z
              .int()
              .min(1)
              .meta({ description: 'Number of records per page', examples: [100] })
              .exactOptional(),
          })
          .exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdIdentities: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        identity: UserIdentityCreateInputSchema,
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        identity: z
          .union([UserIdentityUpdateInputSchema, z.literal(null).nullable()])
          .meta({
            description:
              'The attributes to change. An explicit null is accepted and is a complete no-op: the whole update\nbranch is skipped, so unlike `{}` it does not unverify and re-mail a non-primary email identity of\nthe account owner.\n',
          })
          .exactOptional(),
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityIdMakePrimary: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityIdRequestVerification: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityIdVerify: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_identity_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdMerge: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user: z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the selected destination user' }),
        }),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdMoveReferences: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        brand: z
          .object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'ID of an active brand in the account, not the account-scope ID zero',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Selects the brand whose references move. Explicit selection is recommended.\nIf brand.id is omitted, the API uses the source brand for a brand-to-account\nmove, otherwise the destination brand. When the destination is brand-scoped,\nthis must identify that same brand.\n',
          })
          .exactOptional(),
        user: z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the existing destination user in the account' }),
        }),
      }),
    )
    .output(UserMoveReferencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationMemberships: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include: z.string().exactOptional(),
      }),
    )
    .output(OrganizationMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdOrganizationMemberships: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        organization_membership: UserOrganizationMembershipInputSchema,
      }),
    )
    .output(OrganizationMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        organization_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        organization_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdMakeDefault: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        organization_membership_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationSubscriptions: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizations: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        sort: z.string().exactOptional(),
        include_boundary_indicators: z.boolean().exactOptional(),
        include_item_cursors: z.boolean().exactOptional(),
      }),
    )
    .output(OrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdOrganizationsOrganizationId: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdOrganizationsOrganizationIdMakeDefault: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        organization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(OrganizationMembershipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationsCount: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CountOrganizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdPassword: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdPassword: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdPasswordRequirements: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserPasswordRequirementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdRelated: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserRelatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdRequests: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(RequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSessions: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSessions: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSessionsSessionId: t.procedure
    .input(
      z.object({
        session_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSessionsSessionId: t.procedure
    .input(
      z.object({
        session_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSkips: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(TicketSkipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSuspension: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SuspensionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdSuspension: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        suspension: z.object({
          additional_comments: z
            .string()
            .meta({ examples: ['Updated comments'] })
            .exactOptional(),
          reason: z
            .enum([
              'abusive_language',
              'uncooperative',
              'impersonating_others',
              'extended_leave',
              'parental_time_off',
              'sabbatical',
              'other_reason',
            ])
            .meta({ examples: ['impersonating_others'] })
            .exactOptional(),
          suspended_channels: z
            .array(z.enum(['all', 'messaging']))
            .length(1)
            .meta({
              description:
                'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
              examples: [['all']],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(SuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdSuspension: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        suspension: z.object({
          additional_comments: z
            .string()
            .meta({ examples: ['User was impersonating other users'] })
            .exactOptional(),
          reason: z
            .enum([
              'abusive_language',
              'uncooperative',
              'impersonating_others',
              'extended_leave',
              'parental_time_off',
              'sabbatical',
              'other_reason',
            ])
            .meta({ examples: ['impersonating_others'] })
            .exactOptional(),
          suspended_by_actor_zrn: z
            .string()
            .meta({
              description:
                "The Zendesk resource name (ZRN) of the system actor creating the suspension, such as the messaging trigger subsystem. Only usable by system users; agents don't set this.",
              examples: ['zen:messaging_trigger:01JP2MNHBYTVW6B6V973VPHZ5C'],
            })
            .exactOptional(),
          suspended_channels: z
            .array(z.enum(['all', 'messaging']))
            .length(1)
            .meta({
              description:
                'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
              examples: [['all']],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(SuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSuspension: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTags: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdTags: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        safe_update: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
            writeOnly: true,
          })
          .exactOptional(),
        tags: z
          .xor([z.array(z.string()).nullable(), z.string()])
          .meta({
            description:
              'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
            examples: [['customer']],
          })
          .exactOptional(),
        updated_stamp: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
            writeOnly: true,
          })
          .exactOptional(),
        via: z
          .object({
            author_zrn: z
              .string()
              .nullable()
              .meta({
                description:
                  'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
                writeOnly: true,
              })
              .exactOptional(),
            channel: z
              .string()
              .nullable()
              .meta({
                description:
                  'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdTags: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        tags: z
          .xor([z.array(z.string()).nullable(), z.string()])
          .meta({
            description:
              'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
            examples: [['important']],
          })
          .exactOptional(),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdTags: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TagsByObjectIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsAssigned: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsAssignedCount: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        count: z
          .object({
            refreshed_at: z.iso.datetime({ offset: true }).exactOptional(),
            value: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsCcd: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsCcdCount: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        count: z
          .object({
            refreshed_at: z.iso.datetime({ offset: true }).exactOptional(),
            value: z.int().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsFollowed: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort_by: z
          .enum([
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
          ])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        exclude_archived: z.boolean().exactOptional(),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsRequested: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort_by: z
          .enum([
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
          ])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        include: z.string().exactOptional(),
        exclude_archived: z.boolean().exactOptional(),
        exclude_count: z.boolean().exactOptional(),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersAutocomplete: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        filter: z.enum(['assignable', 'requester']).exactOptional(),
        field_id: z.string().exactOptional(),
        source: z.string().exactOptional(),
        include: z.string().exactOptional(),
        per_page: z.int().min(1).max(100).exactOptional(),
        brand_id: z
          .xor([
            z.literal('all'),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .exactOptional(),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersAutocomplete: t.procedure
    .input(
      z.object({
        include: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        per_page: z.int().min(1).max(100).exactOptional(),
        brand_id: z
          .xor([
            z.literal('all'),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .meta({
            description:
              'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
          })
          .exactOptional(),
        field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Field ID for lookup relationship autocomplete' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name to search for the user', examples: ['gil'] })
          .exactOptional(),
        phone: z
          .string()
          .meta({ description: 'The phone number to search for the user' })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'Source for lookup relationship autocomplete' })
          .exactOptional(),
      }),
    )
    .output(UsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCount: t.procedure
    .input(
      z.object({
        role: z.string().exactOptional(),
        'role[]': z.array(z.string()).exactOptional(),
        permission_set: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        brand_id: z
          .xor([
            z.literal('all'),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .exactOptional(),
      }),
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
      z.object({
        ids: z.string().exactOptional(),
        external_ids: z.string().exactOptional(),
        brand_id: z
          .xor([
            z.literal('0'),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .exactOptional(),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersLogoutMany: t.procedure
    .input(z.object({ ids: z.string().exactOptional() }))
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMe: t.procedure
    .input(z.object({ include: z.string().exactOptional() }))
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
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersSearch: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        query: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        brand_id: z
          .xor([
            z.literal('all'),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersShowMany: t.procedure
    .input(
      z.object({
        ids: z.string().exactOptional(),
        external_ids: z.string().exactOptional(),
        include_deleted: z.boolean().exactOptional(),
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUpdateMany: t.procedure
    .input(
      z.object({
        ids: z.string().exactOptional(),
        external_ids: z.string().exactOptional(),
        brand_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        body: z.xor([UserUpdateRequestSchema, UsersRequestSchema]),
      }),
    )
    .output(JobStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Views: t.procedure
    .input(
      z.object({
        access: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        sort: z.string().exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
      }),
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
      z.object({
        view_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
        include: z.string().exactOptional(),
      }),
    )
    .output(ViewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ViewsViewId: t.procedure
    .input(
      z.object({
        view_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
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
      z.object({
        view_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdCount: t.procedure
    .input(
      z.object({
        view_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
      }),
    )
    .output(ViewCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdExecute: t.procedure
    .input(
      z.object({
        view_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        group_by: z.string().exactOptional(),
      }),
    )
    .output(ViewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdExport: t.procedure
    .input(
      z.object({
        view_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ViewExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdTickets: t.procedure
    .input(
      z.object({
        view_id: z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.enum(['incoming', 'my', 'my_groups']),
        ]),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
    )
    .output(TicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsActive: t.procedure
    .input(
      z.object({
        access: z.string().exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
      }),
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
    .input(z.object({ ids: z.string() }))
    .output(ViewCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsDefinitions: t.procedure
    .output(
      z.object({
        definitions: z
          .object({
            conditions_all: z.array(z.any()).exactOptional(),
            conditions_any: z.array(z.any()).exactOptional(),
            groupables: z.array(z.any()).exactOptional(),
            output: z.array(z.any()).exactOptional(),
            sortables: z.array(z.any()).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ViewsDestroyMany: t.procedure.input(z.object({ ids: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2ViewsPreview: t.procedure
    .input(
      z.object({
        page: z
          .xor([
            z
              .int()
              .meta({
                description: 'Traditional offset pagination page number (non-negative integer)',
                examples: [1],
              }),
            z
              .object({
                after: z
                  .string()
                  .meta({
                    description: 'Cursor token for next page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({
                    description: 'Cursor token for previous page',
                    examples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  })
                  .exactOptional(),
                size: z
                  .int()
                  .min(1)
                  .meta({ description: 'Number of records per page', examples: [50] })
                  .exactOptional(),
              })
              .meta({ description: 'Cursor pagination parameters (JSON:API style)' }),
          ])
          .exactOptional(),
        per_page: z.int().min(1).exactOptional(),
        include: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        _include_archive: z
          .boolean()
          .meta({
            description:
              'Internal. Whether archived tickets are included in the preview. Defaults to false',
          })
          .exactOptional(),
        paginate: z
          .boolean()
          .meta({
            description:
              'When true, the preview results are paginated using the `page` and `per_page` query parameters',
          })
          .exactOptional(),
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
      z.object({
        query: z.string(),
        access: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        sort_by: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    )
    .output(ViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsShowMany: t.procedure
    .input(z.object({ ids: z.string(), active: z.boolean().exactOptional() }))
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
    .input(z.object({ workspace: WorkspaceInputSchema.exactOptional() }))
    .output(z.object({ workspace: WorkspaceObjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      z.object({
        workspace_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ workspace: WorkspaceObjectSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      z.object({
        workspace_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workspace: WorkspaceInputSchema.exactOptional(),
      }),
    )
    .output(z.object({ workspace: WorkspaceObjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      z.object({
        workspace_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2WorkspacesDestroyMany: t.procedure
    .input(
      z.object({
        ids: z.array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        ),
      }),
    )
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2WorkspacesReorder: t.procedure
    .input(z.object({ ids: z.array(z.number()).exactOptional() }))
    .output(z.string().meta({ description: 'Empty response', examples: [''] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
