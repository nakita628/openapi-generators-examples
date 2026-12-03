import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_type: Schema.String,
          target_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          field_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          source_type: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReverseLookupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountEmailSettings: t.procedure
    .output(Schema.toStandardSchemaV1(EmailSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AccountEmailSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEmailSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(EmailSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ authenticity_token: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AccountSettings: t.procedure
    .input(Schema.toStandardSchemaV1(AccountSettingsUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Accounts: t.procedure
    .input(Schema.toStandardSchemaV1(TrialAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(TrialAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAvailable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subdomain: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Activities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          sort: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesActivityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ActivityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ActivitiesCount: t.procedure
    .output(Schema.toStandardSchemaV1(ActivitiesCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AnyChannelChannelbackReportError: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AnyChannelPush: t.procedure
    .output(Schema.toStandardSchemaV1(ChannelFrameworkPushResultsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AnyChannelValidateToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApiTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_users: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiTokensResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApiTokens: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApiTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ApiTokensId: t.procedure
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
          api_token: Schema.Struct({
            active: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If set to false, deactivates the token so it can no longer authenticate API requests',
                jsonSchemaExamples: [false],
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the token that displays in the Admin Center',
                jsonSchemaExamples: ['token 2'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ApiTokensId: t.procedure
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
  postApiV2ApprovalClarificationFlowMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approval_request_id: Schema.String.annotate({
            description: 'The id of the approval request to add the message to',
            jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
          }),
          message: Schema.String.annotate({
            description: 'The content of the message',
            jsonSchemaExamples: ['Can you clarify the budget line?'],
          }),
          raw: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Slack rich-text blocks for the message. Only used when `via` is `SLACK`',
            }),
          ),
          via: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['SUPPORT', 'SLACK', ''])).annotate({
              description:
                'The channel the message is sent through. Defaults to `SUPPORT` when omitted or blank',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalClarificationFlowMessagesShowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalClarificationFlowMessagesApprovalRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ approval_request_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApprovalClarificationFlowMessagesShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[status]': Schema.optionalKey(Schema.String),
          'filter[assignee_user_id]': Schema.optionalKey(Schema.String),
          'filter[assignee_group_id]': Schema.optionalKey(Schema.String),
          before_cursor: Schema.optionalKey(Schema.String),
          after_cursor: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalRequestsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ApprovalRequests: t.procedure
    .input(Schema.toStandardSchemaV1(ApprovalRequestCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ApprovalRequestCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow_instance_id: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalRequestShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsIdDecision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_instance_id: Schema.String,
          id: Schema.String,
          notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional notes to record with the decision' }),
          ),
          status: Schema.String.annotate({
            description:
              'The decision to record. Case-insensitive; the server normalizes the value. Canonical values are pending, active, approved, rejected, withdrawn.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalRequestShowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdWithdraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_instance_id: Schema.String,
          withdrawn_reason: Schema.String.annotate({
            description: 'Reason provided for withdrawing the approval request(s)',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApprovalWorkflowInstanceWithdrawResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(AttachmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          attachment: Schema.optionalKey(AttachmentUpdateInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2AuditLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ids[]': Schema.optionalKey(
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
          'filter[source_type]': Schema.optionalKey(Schema.String),
          'filter[source_id]': Schema.optionalKey(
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
          'filter[actor_id]': Schema.optionalKey(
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
          'filter[ip_address]': Schema.optionalKey(Schema.String),
          'filter[created_at]': Schema.optionalKey(Schema.String),
          'filter[action]': Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AuditLogsAuditLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audit_log_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(AuditLogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AuditLogsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[source_type]': Schema.optionalKey(Schema.String),
          'filter[source_id]': Schema.optionalKey(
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
          'filter[actor_id]': Schema.optionalKey(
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
          'filter[ip_address]': Schema.optionalKey(Schema.String),
          'filter[created_at]': Schema.optionalKey(Schema.String),
          'filter[action]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutocompleteTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AutocompleteTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Automations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Automations: t.procedure
    .input(Schema.toStandardSchemaV1(AutomationRequestSchema))
    .output(Schema.toStandardSchemaV1(AutomationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AutomationsAutomationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(AutomationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AutomationsAutomationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          automation: AutomationUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AutomationsAutomationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2AutomationsActive: t.procedure
    .output(Schema.toStandardSchemaV1(AutomationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AutomationsDestroyMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AutomationsUpdateMany: t.procedure
    .input(Schema.toStandardSchemaV1(AutomationsUpdateManyRequestSchema))
    .output(Schema.toStandardSchemaV1(AutomationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Bookmarks: t.procedure
    .output(Schema.toStandardSchemaV1(BookmarksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Bookmarks: t.procedure
    .input(Schema.toStandardSchemaV1(BookmarkCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BookmarkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BookmarksBookmarkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2BrandAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandAgentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandAgents: t.procedure
    .input(Schema.toStandardSchemaV1(BrandAgentCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BrandAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandAgentsBrandAgentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ brand_agent_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BrandAgentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandAgentsBrandAgentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ brand_agent_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Brands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Traditional offset pagination page number (marked internal-only because only supported for internal/bime requests, not general public API usage)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          assignable_from: Schema.optionalKey(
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
          include_deleted: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literal('permissions')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Brands: t.procedure
    .input(Schema.toStandardSchemaV1(BrandCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BrandResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BrandsBrandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          brand: Schema.optionalKey(BrandObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandsBrandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2BrandsBrandIdAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(BrandAgentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdCheckHostMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(HostMappingObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2BrandsBrandIdLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(BrandResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2BrandsBrandIdLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2BrandsBrandIdUserMigrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(BrandUserMigrationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_migration: Schema.Struct({
            direction: BrandUserMigrationDirectionSchema,
            mode: Schema.Literals(['manual', 'auto']),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandUserMigrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          migration_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandUserMigrationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          migration_id: Schema.String,
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          status: Schema.Literals([
            'not_started',
            'in_progress',
            'failed',
            'conflicted',
            'completed',
            'all',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('not_started'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandUserMigrationUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          migration_id: Schema.String,
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(BrandUserMigrationPreviewResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          migration_id: Schema.String,
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(BrandUserMigrationResultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersInconsistent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          migration_id: Schema.String,
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandUserMigrationInconsistenciesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersMigrateMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          migration_id: Schema.String,
          user_ids: Schema.Array(
            Schema.Union([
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
                  Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                ),
              Schema.String.check(Schema.isPattern(/^\s*(?:[0-9]+|-0+)\s*$/)).annotate({
                description: 'Numeric string; the same integer bounds are enforced after coercion',
              }),
            ]),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique())
            .annotate({
              description:
                'One to 100 source user IDs, as integers or numeric strings. After numeric\nconversion, each ID must be between 0 and 9223372036854775807 and unique\nwithin the request. For example, [1, "01"] contains duplicate IDs and returns\n422. Missing, empty, malformed, or oversized lists return 400.\n',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserMigrationJobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersPreviewMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          migration_id: Schema.String,
          user_ids: Schema.Array(
            Schema.Union([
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
                  Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
                ),
              Schema.String.check(Schema.isPattern(/^\s*(?:[0-9]+|-0+)\s*$/)).annotate({
                description: 'Numeric string; the same integer bounds are enforced after coercion',
              }),
            ]),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique())
            .annotate({
              description:
                'One to 100 source user IDs, as integers or numeric strings. After numeric\nconversion, each ID must be between 0 and 9223372036854775807 and unique\nwithin the request. For example, [1, "01"] contains duplicate IDs and returns\n422. Missing, empty, malformed, or oversized lists return 400.\n',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserMigrationJobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2BrandsBrandIdUserMigrationsMigrationIdValidations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          migration_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserMigrationJobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BrandsCheckHostMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ host_mapping: Schema.String, subdomain: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HostMappingObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterMonitoredTwitterHandles: t.procedure
    .output(Schema.toStandardSchemaV1(TwitterChannelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterMonitoredTwitterHandlesMonitoredTwitterHandleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitored_twitter_handle_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TwitterChannelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsTwitterTickets: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsTwitterTicketsCommentIdStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TwitterChannelTwicketStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceAgentsAgentIdTicketsTicketIdDisplay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'empty', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceAgentsAgentIdUsersUserIdDisplay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'empty', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ChannelsVoiceTickets: t.procedure
    .input(Schema.toStandardSchemaV1(TicketCreateVoicemailTicketRequestSchema))
    .output(Schema.toStandardSchemaV1(TicketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsWhatsappTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          integration_id: Schema.optionalKey(Schema.String),
          is_active: Schema.optionalKey(Schema.Boolean),
          category: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsappTemplatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChannelsWhatsappTemplatesTemplateIdToggle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          is_active: Schema.Boolean.annotate({
            description: 'Whether the template should be enabled for the account',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ whatsapp_template: Schema.optionalKey(WhatsappTemplateObjectSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ChannelsWhatsappTemplatesLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsappTemplateLanguagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChannelsWhatsappTemplatesToggleMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_active: Schema.Boolean.annotate({
            description: 'Whether the templates should be enabled for the account',
          }),
          template_ids: Schema.Array(Schema.String).annotate({
            description: 'The WABA (WhatsApp) identifiers of the templates to update',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsappTemplatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChatFileRedactionsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          chat_id: Schema.String.annotate({
            description: 'The `chat_id` in the `ChatStartedEvent` event in the ticket audit.',
          }),
          chat_indexes: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The array of `chat_index` in the `ChatFileAttachment` event in the ticket audit. Mandatory if `message_ids` is not used.',
            }),
          ),
          message_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The array of `message_id` in the `ChatFileAttachment` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatFileAttachment that is part of a conversation history. Mandatory if `chat_indexes` is not used.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketChatCommentRedactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ChatRedactionsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          chat_id: Schema.String.annotate({
            description: 'The `chat_id` in the `ChatStartedEvent` event in the ticket audit.',
          }),
          chat_index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The `chat_index` in the `ChatMessage` event in the ticket audit. Mandatory if `message_id` is not used.',
            }),
          ),
          message_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The `message_id` of the `ChatMessage` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatMessage that is part of a conversation history. Mandatory if `chat_index` is not used.',
            }),
          ),
          text: Schema.String.annotate({
            description:
              'The `message` in the `ChatMessage` event in the ticket audit. Wrap `message` with `<redact>` tags.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketChatCommentRedactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CommentRedactionsTicketCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_comment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          external_attachment_urls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of attachment URLs belonging to the comment to be redacted.',
            }),
          ),
          html_body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The `html_body` of the comment containing `<redact>` tags or `redact` attributes.',
            }),
          ),
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
            .annotate({ description: 'The ID of the ticket.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketCommentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CountriesJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ countries: Schema.optionalKey(Schema.Array(CountryObjectSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CountriesIdJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ country: Schema.optionalKey(CountryObjectSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_ui_path: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjects: t.procedure
    .input(Schema.toStandardSchemaV1(CustomObjectsCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CustomObjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          include_permissions_metadata: Schema.optionalKey(Schema.Boolean),
          include_ui_path: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object: Schema.optionalKey(CustomObjectUpdateInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccessRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyAccessRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          access_rule: Schema.optionalKey(
            Schema.Struct({
              conditions: Schema.optionalKey(
                Schema.Struct({
                  all: Schema.optionalKey(
                    Schema.Array(AccessRuleConditionSchema).annotate({
                      description: 'All conditions must be true (AND logic)',
                    }),
                  ),
                  any: Schema.optionalKey(
                    Schema.Array(AccessRuleConditionSchema).annotate({
                      description: 'Any condition can be true (OR logic)',
                    }),
                  ),
                }).annotate({ description: 'The conditions that define when this rule applies' }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A description of what this access rule does',
                  jsonSchemaExamples: [
                    'Access rule that limits access to orders created by the current user',
                  ],
                }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The title of the access rule',
                  jsonSchemaExamples: ['Orders Created by Current User'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessRuleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyAccessRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          id: Schema.String,
          access_rule: Schema.optionalKey(
            Schema.Struct({
              conditions: Schema.optionalKey(
                Schema.Struct({
                  all: Schema.optionalKey(
                    Schema.Array(AccessRuleConditionSchema).annotate({
                      description: 'All conditions must be true (AND logic)',
                    }),
                  ),
                  any: Schema.optionalKey(
                    Schema.Array(AccessRuleConditionSchema).annotate({
                      description: 'Any condition can be true (OR logic)',
                    }),
                  ),
                }).annotate({ description: 'The conditions that define when this rule applies' }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A description of what this access rule does',
                  jsonSchemaExamples: ['Access rule for orders above a certain value'],
                }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The title of the access rule',
                  jsonSchemaExamples: ['High Value Orders'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyAccessRulesDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(AccessRuleDefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          include_standard_fields: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectFieldsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_field: Schema.optionalKey(CustomObjectFieldSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_field_key_or_id: Schema.String,
          include_standard_fields: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectFieldResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_field_key_or_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_field_key_or_id: Schema.String,
          custom_object_field: Schema.optionalKey(CustomObjectFieldUpdateInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyFieldsReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_field_ids: Schema.Array(Schema.String).annotate({
            description: "The ids of the object's custom fields, in the desired order. Required",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          job: Schema.optionalKey(
            Schema.Struct({
              action: Schema.optionalKey(Schema.String),
              items: Schema.optionalKey(
                Schema.Array(Schema.Union([CustomObjectRecordSchema, Schema.String])).annotate({
                  description:
                    'An array of record objects for job actions that create, update, or set. An array of strings for job actions that delete.',
                }),
              ),
              unique_field_key: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The key of the unique field that identifies the records. Required for the `create_or_update_by_unique_field` and `delete_by_unique_field` actions.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordsJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyLimitsFieldLimit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(CustomObjectLimitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyPermissionPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(PermissionPoliciesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          id: Schema.String,
          policy: Schema.optionalKey(
            Schema.Struct({
              records: Schema.optionalKey(
                Schema.Struct({
                  create: Schema.optionalKey(PermissionActionSchema),
                  delete: Schema.optionalKey(PermissionActionSchema),
                  read: Schema.optionalKey(PermissionActionSchema),
                  update: Schema.optionalKey(PermissionActionSchema),
                }).annotate({ description: 'Permission settings for different record operations' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          'filter[ids]': Schema.optionalKey(Schema.String),
          'filter[external_ids]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_record: Schema.optionalKey(CustomObjectRecordSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
          custom_object_record: Schema.optionalKey(CustomObjectRecordSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, custom_object_record_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, custom_object_record_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          custom_object_record_id: Schema.String,
          custom_object_record: Schema.optionalKey(
            Schema.Union([
              CustomObjectRecordUpdateInputSchema,
              Schema.NullOr(Schema.Unknown),
            ]).annotate({
              description:
                'The record attributes to update. `null` is accepted and is a no-op — the record is returned unchanged with a 200',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, record_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordAttachmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, record_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordAttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          record_id: Schema.String,
          id: Schema.String,
          custom_object_record_attachment: Schema.Struct({
            malware_access_override: Schema.Boolean.annotate({
              description:
                'If true, allows access to an attachment flagged as malware. If false, blocks access to such an attachment.',
              jsonSchemaExamples: [true],
            }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordAttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          record_id: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          record_id: Schema.String,
          id: Schema.String,
          inline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          name: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          field_id: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          'filter[dynamic_values]': Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
              jsonSchemaExamples: [{ ticket_brand_id: 456, ticket_fields_123: 123 }],
            }),
          ),
          requester_id: Schema.optionalKey(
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
          assignee_id: Schema.optionalKey(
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
          organization_id: Schema.optionalKey(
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
    .output(Schema.toStandardSchemaV1(CustomObjectRecordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({
                refreshed_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'The time the last count was performed',
                    readOnly: true,
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of records at the time of the latest count operation',
                    readOnly: true,
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyRecordsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          body: Schema.Union([
            CustomObjectRecordsFilteredSearchRequestBasicSchema,
            CustomObjectRecordsFilteredSearchRequestComplexSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyRecordsShowByUniqueIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
          custom_object_record: Schema.optionalKey(CustomObjectRecordSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          external_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          unique_field_value: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ vin: '1HGCM82633A004352' }],
            }),
          ),
          custom_object_record: Schema.optionalKey(CustomObjectRecordSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomObjectRecordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectTriggersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomObjectsCustomObjectKeyTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          trigger: Schema.optionalKey(ObjectTriggerObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          trigger_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ObjectTriggerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          trigger_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          trigger: Schema.optionalKey(ObjectTriggerUpdateObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyTriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          trigger_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2CustomObjectsCustomObjectKeyTriggersActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectTriggersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_object_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(ObjectTriggerDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomObjectsCustomObjectKeyTriggersDestroyMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_object_key: Schema.String, ids: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsCustomObjectKeyTriggersSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          query: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectTriggersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomObjectsCustomObjectKeyTriggersUpdateMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_object_key: Schema.String,
          triggers: Schema.optionalKey(Schema.Array(ObjectTriggerBulkUpdateItemSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectTriggersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsLimitsObjectLimit: t.procedure
    .output(Schema.toStandardSchemaV1(CustomObjectLimitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomObjectsLimitsRecordLimit: t.procedure
    .output(Schema.toStandardSchemaV1(CustomObjectLimitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomRoles: t.procedure
    .output(Schema.toStandardSchemaV1(CustomRolesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomRoles: t.procedure
    .output(Schema.toStandardSchemaV1(CustomRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_role_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(CustomRoleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_role_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(CustomRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomRolesCustomRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_role_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  putApiV2CustomStatusDefault: t.procedure
    .input(Schema.toStandardSchemaV1(BulkUpdateDefaultCustomStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkUpdateDefaultCustomStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_categories: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2CustomStatuses: t.procedure
    .input(Schema.toStandardSchemaV1(CustomStatusCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CustomStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_status_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(CustomStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_status_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          custom_status: Schema.optionalKey(CustomStatusUpdateInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2CustomStatusesCustomStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_status_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  postApiV2CustomStatusesCustomStatusIdTicketFormStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_status_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_form_status: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ticket_form_id: Schema.optionalKey(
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
                      description: 'The id of the ticket form',
                      jsonSchemaExamples: [1],
                    }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFormStatusesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2CustomStatusesShowMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(CustomStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(
            Schema.Literals([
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
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          support_type_scope: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDeletedTicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedTicketsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletedTicketsTicketIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedTicketsDestroyMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletedTicketsRestoreMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsersDeletedUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted_user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(DeletedUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletedUsersDeletedUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted_user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(DeletedUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletedUsersCount: t.procedure
    .output(Schema.toStandardSchemaV1(CountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletionSchedules: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletion_schedules: Schema.optionalKey(Schema.Array(DeletionScheduleSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DeletionSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deletion_schedule: Schema.optionalKey(DeletionScheduleSchema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deletion_schedule: Schema.optionalKey(DeletionScheduleSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletion_schedule_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deletion_schedule: Schema.optionalKey(DeletionScheduleSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletion_schedule_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          deletion_schedule: Schema.optionalKey(DeletionScheduleSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deletion_schedule: Schema.optionalKey(DeletionScheduleSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DeletionSchedulesDeletionScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletion_schedule_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2DynamicContentItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicContentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DynamicContentItems: t.procedure
    .input(Schema.toStandardSchemaV1(DynamicContentRequestSchema))
    .output(Schema.toStandardSchemaV1(DynamicContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(DynamicContentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          item: DynamicContentUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DynamicContentItemsDynamicContentItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2DynamicContentItemsDynamicContentItemIdVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicContentVariantsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2DynamicContentItemsDynamicContentItemIdVariants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          variant: DynamicContentVariantInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicContentVariantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          dynamic_content_variant_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(DynamicContentVariantResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          dynamic_content_variant_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          variant: Schema.Union([
            DynamicContentVariantUpdateInputSchema,
            Schema.NullOr(Schema.Struct({})),
          ]).annotate({
            description:
              'The attributes to update. `null` is accepted and is a no-op — the variant is returned unchanged with a 200',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicContentVariantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          dynamic_content_variant_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  postApiV2DynamicContentItemsDynamicContentItemIdVariantsCreateMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          variants: Schema.Array(DynamicContentVariantInputSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                'The variants to create. The request is rejected with a 400 if the array is missing or empty, or if it holds more than 100 variants —\nthe shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are created by a background job, so each one succeeds or fails\nindependently: a variant with a missing or invalid attribute fails on its own rather than failing the request. Check the returned job\nstatus for the per-variant result\n',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2DynamicContentItemsDynamicContentItemIdVariantsUpdateMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dynamic_content_item_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          variants: Schema.Array(DynamicContentVariantBulkUpdateItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                'The variants to update, each identified by its id. The request is rejected with a 400 if the array is missing or empty, or if it holds\nmore than 100 variants — the shared bulk-job cap, `BulkJobData::ITEM_COUNT_LIMIT`. Variants are updated by a background job, so each one\nsucceeds or fails independently — check the returned job status for the per-variant result\n',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2DynamicContentItemsShowMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ identifiers: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(DynamicContentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Struct({
            comment_id: Schema.optionalKey(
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
            notification_id: Schema.optionalKey(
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
            ticket_id: Schema.optionalKey(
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
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailNotificationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotificationsNotificationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          notification_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(EmailNotificationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EmailNotificationsShowMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          comment_ids: Schema.optionalKey(Schema.String),
          ticket_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmailNotificationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EndUsersUserIdIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          'type[]': Schema.optionalKey(Schema.Array(Schema.Literals(['email', 'phone_number']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserIdentitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2EndUsersUserIdIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          'type[]': Schema.optionalKey(Schema.Array(Schema.Literals(['email', 'phone_number']))),
          brand_id: Schema.optionalKey(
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
          identity: EndUserIdentityCreateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserIdentityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EndUsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(UserIdentityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2EndUsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdMakePrimary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(UserIdentitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2EndUsersUserIdIdentitiesUserIdentityIdRequestVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GroupMemberships: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGroupMembershipRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupMembershipsGroupMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(GroupMembershipResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupMembershipsGroupMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2GroupMembershipsAssignable: t.procedure
    .output(Schema.toStandardSchemaV1(GroupMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GroupMembershipsCreateMany: t.procedure
    .input(Schema.toStandardSchemaV1(BulkCreateGroupMembershipsRequestSchema))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupMembershipsDestroyMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupSlasPolicies: t.procedure
    .output(Schema.toStandardSchemaV1(GroupSLAPoliciesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2GroupSlasPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(GroupSLAPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupSLAPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_sla_policy_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupSLAPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_sla_policy_id: Schema.String,
          group_sla_policy: GroupSLAPolicyUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupSLAPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupSlasPoliciesGroupSlaPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_sla_policy_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupSlasPoliciesDefinitions: t.procedure
    .output(Schema.toStandardSchemaV1(GroupSLAPolicyFilterDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupSlasPoliciesReorder: t.procedure
    .input(Schema.toStandardSchemaV1(GroupSLAPolicyReorderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Groups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclude_deleted: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Groups: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2GroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          group: Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the group',
                jsonSchemaExamples: ['Handles all customer support tickets'],
              }),
            ),
            is_public: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "If true, the group is public.\nIf false, the group is private.\nYou can't change a private group to a public group\n",
                jsonSchemaExamples: [true],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the group',
                jsonSchemaExamples: ['Updated Support Team'],
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2GroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2GroupsGroupIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(GroupMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdMembershipsAssignable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(GroupMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(Schema.Array(Schema.String)),
          permission_set: Schema.optionalKey(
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
          external_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsGroupIdUsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(Schema.Array(Schema.String)),
          permission_set: Schema.optionalKey(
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
    .output(Schema.toStandardSchemaV1(CountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsAssignable: t.procedure
    .output(Schema.toStandardSchemaV1(GroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsAutocomplete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsAvailableAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvailableAgentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsCount: t.procedure
    .output(Schema.toStandardSchemaV1(GroupsCountObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2GroupsDefault: t.procedure
    .output(Schema.toStandardSchemaV1(GroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ImportsTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archive_immediately: Schema.optionalKey(Schema.Boolean),
          ticket: Schema.optionalKey(TicketImportInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ImportsTicketsCreateMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archive_immediately: Schema.optionalKey(Schema.Boolean),
          tickets: Schema.optionalKey(Schema.Array(TicketImportInputSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalIncrementalResourceSample: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()),
          incremental_resource: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimeBasedExportIncrementalTicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalCustomObjectsCustomObjectKeyCursor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          custom_object_key: Schema.String,
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          'filter[exclude_deleted]': Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IncrementalCustomObjectRecordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportIncrementalOrganizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalRoutingAttributeValues: t.procedure
    .output(Schema.toStandardSchemaV1(IncrementalSkillBasedRoutingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalRoutingAttributes: t.procedure
    .output(Schema.toStandardSchemaV1(IncrementalSkillBasedRoutingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalRoutingInstanceValues: t.procedure
    .output(Schema.toStandardSchemaV1(IncrementalSkillBasedRoutingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()),
          support_type_scope: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportIncrementalTicketEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketMetricEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()),
          include_changes: Schema.optionalKey(Schema.Boolean),
          exclude_deleted: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketMetricEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()),
          support_type_scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimeBasedExportIncrementalTicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalTicketsCursor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          support_type_scope: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CursorBasedExportIncrementalTicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimeBasedExportIncrementalUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2IncrementalUsersCursor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CursorBasedExportIncrementalUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypes: t.procedure
    .output(Schema.toStandardSchemaV1(ItamAssetTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetTypes: t.procedure
    .input(Schema.toStandardSchemaV1(ItamAssetTypeCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ItamAssetTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ asset_type_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ItamAssetTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ asset_type_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementAssetTypesAssetTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_type_id: Schema.String,
          asset_type: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'A description of the asset type',
                }),
              ),
              external_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'An id you can use to link asset types to external data',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'A unique display name for the asset type' }),
              ),
              photo: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({
                  description:
                    'Sets or removes the asset type\'s icon. Setting an icon requires a `multipart/form-data` request with a file field named `asset_type[photo][uploaded_data]` — see the "Adding a photo" code sample. Pass `null` to remove the existing icon via a normal JSON request.',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ asset_type_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ItamAssetTypeFieldsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetTypesAssetTypeIdFieldsAssetTypeFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_type_id: Schema.String,
          asset_type_field_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ItamAssetFieldResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          'filter[ids]': Schema.optionalKey(Schema.String),
          'filter[external_ids]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssets: t.procedure
    .input(Schema.toStandardSchemaV1(ItamAssetCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ItamAssetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ItamAssetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String,
          asset: Schema.Struct({
            asset_tag: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'The tag for the asset' }),
            ),
            asset_type_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Id of the asset type' }),
            ),
            custom_field_values: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                description:
                  "Custom asset field keys and values. Only the supplied keys are updated. The keys must be custom fields applicable to the asset's asset type. A `null` for the object itself is accepted and leaves every custom field value untouched, as is `{}`. A `null` against an individual key is the opposite - it clears that field's value, unless the field is required, in which case the update is rejected",
              }),
            ),
            external_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'An id you can use to link an asset to external data',
              }),
            ),
            location_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Id of the asset location' }),
            ),
            manufacturer: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: "The asset's manufacturer name",
              }),
            ),
            model: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: "The asset's model name" }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Display name for the asset. Cannot be set to an empty value',
              }),
            ),
            notes: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: "The asset's notes" }),
            ),
            organization_id: Schema.optionalKey(
              Schema.NullOr(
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
              ).annotate({ description: 'Id of the organization the asset is associated with' }),
            ),
            purchase_cost: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ).annotate({ description: "The asset's purchase cost" }),
            ),
            purchase_date: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ).annotate({ description: "The asset's purchase date" }),
            ),
            serial_number: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: "The asset's serial number" }),
            ),
            status_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Id of current status of the asset' }),
            ),
            user_id: Schema.optionalKey(
              Schema.NullOr(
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
              ).annotate({ description: 'Id of the user the asset is assigned to' }),
            ),
            vendor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: "The asset's vendor name" }),
            ),
            warranty_expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              ).annotate({ description: "The asset's warranty expiration date" }),
            ),
          }).annotate({
            description:
              'Only the supplied properties are updated. Properties omitted from the request keep their current values',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetsJobs: t.procedure
    .input(Schema.toStandardSchemaV1(ItamAssetBulkJobRequestSchema))
    .output(Schema.toStandardSchemaV1(ItamAssetBulkJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementAssetsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementAssetsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          body: Schema.Union([
            ItamAssetFilteredSearchRequestBasicSchema,
            ItamAssetFilteredSearchRequestComplexSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetFieldsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementFields: t.procedure
    .input(Schema.toStandardSchemaV1(ItamAssetFieldGlobalCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ItamAssetFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementFieldsId: t.procedure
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
    .output(Schema.toStandardSchemaV1(ItamAssetFieldResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementFieldsId: t.procedure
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
  patchApiV2ItAssetManagementFieldsId: t.procedure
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
          asset_type_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Literals(['all', 'none'])]).annotate({
              description:
                'Array of asset type ids, "all", or "none". If "none", the field isn\'t attached to any asset type.',
            }),
          ),
          field: Schema.optionalKey(ItamAssetFieldSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementLocations: t.procedure
    .input(Schema.toStandardSchemaV1(ItamAssetLocationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ItamAssetLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ItamAssetLocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementLocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          location: Schema.optionalKey(
            Schema.Struct({
              external_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'An id you can use to connect a location to external data',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Display name for the location' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementStatuses: t.procedure
    .output(Schema.toStandardSchemaV1(ItamAssetStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ItAssetManagementStatuses: t.procedure
    .input(Schema.toStandardSchemaV1(ItamAssetStatusCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ItamAssetStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ status_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ItamAssetStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ status_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2ItAssetManagementStatusesStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_id: Schema.String,
          status: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Description of the status' }),
              ),
              external_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'An id you can use to connect a status to external data',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Display name for the status' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItamAssetStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatusesJobStatusId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_status_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([JobStatusResponseSchema, UserMigrationJobStatusResponseSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2JobStatusesShowMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Locales: t.procedure
    .output(Schema.toStandardSchemaV1(LocalesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocalesLocaleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ locale_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocaleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocalesAgent: t.procedure
    .output(Schema.toStandardSchemaV1(LocalesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocalesCurrent: t.procedure
    .output(Schema.toStandardSchemaV1(LocaleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocalesDetectBestLocale: t.procedure
    .output(Schema.toStandardSchemaV1(LocaleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2LocalesPublic: t.procedure
    .output(Schema.toStandardSchemaV1(LocalesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Macros: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          category: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          group_id: Schema.optionalKey(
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
          only_viewable: Schema.optionalKey(Schema.Boolean),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MacrosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Macros: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ macro: Schema.optionalKey(MacroInputSchema) })),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ macro: Schema.optionalKey(MacroObjectSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMacroId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(MacroResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2MacrosMacroId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          macro: Schema.optionalKey(MacroInputSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ macro: Schema.optionalKey(MacroObjectSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MacrosMacroId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2MacrosMacroIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          normalize_comment: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MacroApplyTicketResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMacroIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(MacroAttachmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MacrosMacroIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(MacroAttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosActions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ actions: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          group_id: Schema.optionalKey(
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
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MacrosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2MacrosAttachments: t.procedure
    .output(Schema.toStandardSchemaV1(MacroAttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(MacroAttachmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosAttachmentsAttachmentIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosCategories: t.procedure
    .output(Schema.toStandardSchemaV1(MacroCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosDefinitions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          definitions: Schema.optionalKey(
            Schema.Struct({ actions: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2MacrosDestroyMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosMostUsed: t.procedure
    .output(Schema.toStandardSchemaV1(MostUsedMacrosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosNew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(MacroResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MacrosSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          category: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          group_id: Schema.optionalKey(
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
          only_viewable: Schema.optionalKey(Schema.Boolean),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          query: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MacrosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2MacrosUpdateMany: t.procedure
    .input(Schema.toStandardSchemaV1(MacroUpdateManyInputSchema))
    .output(Schema.toStandardSchemaV1(MacrosResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthClientsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OauthClients: t.procedure
    .output(Schema.toStandardSchemaV1(OauthClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthClientsOauthClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OauthClientResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OauthClientsOauthClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OauthClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthClientsOauthClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  putApiV2OauthClientsOauthClientIdGenerateSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OauthClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalClientsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClientsGlobalClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global_client_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(GlobalClientResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthGlobalClientsTokenSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          global_client_id: Schema.optionalKey(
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
          include_expired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalClientsTokenSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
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
          global_client_id: Schema.optionalKey(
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
          all: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthTokensResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OauthTokensOauthTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_token_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OAuthTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthTokensOauthTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_token_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2OauthTokensCurrent: t.procedure
    .output(Schema.toStandardSchemaV1(OAuthTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OauthTokensCurrent: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2OauthTokensDeleteMany: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthTokensDeleteManyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          resolve_dc: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationFieldsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationFields: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationFieldRequestSchema))
    .output(Schema.toStandardSchemaV1(OrganizationFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_field_id: Schema.Union([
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
            Schema.String,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationFieldResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_field_id: Schema.Union([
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
            Schema.String,
          ]),
          organization_field: Schema.optionalKey(OrganizationFieldUpdateInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationFieldsOrganizationFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_field_id: Schema.Union([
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
            Schema.String,
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationFieldsReorder: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationFieldsReorderRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationMemberships: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationMembershipRequestSchema))
    .output(Schema.toStandardSchemaV1(OrganizationMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationMembershipResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  postApiV2OrganizationMembershipsCreateMany: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationMembershipCreateManyRequestSchema))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationMembershipsDestroyMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationMergesOrganizationMergeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_merge_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationMergeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationSubscriptions: t.procedure
    .output(Schema.toStandardSchemaV1(OrganizationSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationSubscriptionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(OrganizationSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationSubscriptionsOrganizationSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_subscription_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationSubscriptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationSubscriptionsOrganizationSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_subscription_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2Organizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Organizations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(OrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          include: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          organization: Schema.optionalKey(OrganizationUpdateInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  postApiV2OrganizationsOrganizationIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          organization_merge: Schema.optionalKey(
            Schema.Struct({
              winner_id: Schema.optionalKey(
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
                  .annotate({ description: 'The id of the winning organization.' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMergeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdMerges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationMergeListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdOrganizationMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdRelated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationsRelatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          safe_update: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
              writeOnly: true,
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([Schema.NullOr(Schema.Array(Schema.String)), Schema.String]).annotate({
              description:
                'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
              jsonSchemaExamples: [['customer']],
            }),
          ),
          updated_stamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
              writeOnly: true,
            }),
          ),
          via: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                author_zrn: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
                    writeOnly: true,
                  }),
                ),
                channel: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          tags: Schema.optionalKey(
            Schema.Union([Schema.NullOr(Schema.Array(Schema.String)), Schema.String]).annotate({
              description:
                'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
              jsonSchemaExamples: [['important']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsOrganizationIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdTicketsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Struct({
              refreshed_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(Schema.Array(Schema.String)),
          permission_set: Schema.optionalKey(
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
          external_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.Literals(['id', 'name', 'created_at', 'updated_at'])),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsOrganizationIdUsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(Schema.Array(Schema.String)),
          permission_set: Schema.optionalKey(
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
    .output(Schema.toStandardSchemaV1(CountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          field_id: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CountOrganizationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsCreateMany: t.procedure
    .input(Schema.toStandardSchemaV1(CreateManyOrganizationsRequestSchema))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2OrganizationsCreateOrUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrUpdateOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(OrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2OrganizationsDestroyMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OrganizationsShowMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2OrganizationsUpdateMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
          body: Schema.Union([
            OrganizationBulkUpdateRequestSchema,
            OrganizationBatchUpdateRequestSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Problems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTicketProblemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ProblemsAutocomplete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ListTicketProblemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PushNotificationDevicesDestroyMany: t.procedure
    .input(Schema.toStandardSchemaV1(PushNotificationDevicesRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'empty', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Queues: t.procedure.output(Schema.toStandardSchemaV1(QueuesResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2Queues: t.procedure
    .input(Schema.toStandardSchemaV1(QueueRequestSchema))
    .output(Schema.toStandardSchemaV1(QueueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2QueuesQueueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queue_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(QueueResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2QueuesQueueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ queue_id: Schema.String, queue: QueueUpdateInputSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2QueuesQueueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ queue_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2QueuesDefinitions: t.procedure
    .output(Schema.toStandardSchemaV1(DefinitionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2QueuesOrder: t.procedure
    .input(Schema.toStandardSchemaV1(QueuesReorderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RecipientAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SupportAddressesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RecipientAddresses: t.procedure
    .output(Schema.toStandardSchemaV1(SupportAddressResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          support_address_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SupportAddressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          support_address_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SupportAddressResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RecipientAddressesSupportAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          support_address_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  putApiV2RecipientAddressesSupportAddressIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          support_address_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RelationshipsDefinitionsTargetType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_type: Schema.String,
          source_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelationshipFilterDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RemoteAuthentications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.optionalKey(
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
    .output(Schema.toStandardSchemaV1(RemoteAuthenticationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Requests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Requests: t.procedure
    .input(Schema.toStandardSchemaV1(RequestCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(RequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(RequestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RequestsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          request: Schema.optionalKey(RequestUpdateInputSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          since: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketCommentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsRequestIdCommentsTicketCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_comment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketCommentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsCcd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(RequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequestsSolved: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ResourceCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceCollectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ResourceCollections: t.procedure
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_collection_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ResourceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_collection_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ResourceCollectionsResourceCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_collection_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAgentsUserIdInstanceValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValuesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAgentsUserIdInstanceValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          attribute_value_ids: Schema.Array(Schema.String).annotate({
            description: 'The IDs of the attribute values to set for the agent',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAgentsInstanceValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[agent_ids]': Schema.String,
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManySkillBasedRoutingAttributeValuesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAgentsInstanceValuesJobs: t.procedure
    .input(Schema.toStandardSchemaV1(BulkSkillBasedRoutingAttributeValuesRequestSchema))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAttributes: t.procedure
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RoutingAttributesAttributeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RoutingAttributesAttributeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeIdValues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingAttributesAttributeIdValues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attribute_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String, attribute_value_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValueResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String, attribute_value_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String, attribute_value_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2RoutingAttributesAttributeIdValuesAttributeValueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attribute_id: Schema.String, attribute_value_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingAttributesDefinitions: t.procedure
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeDefinitionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingRequirementsFulfilled: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_ids: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingTicketFulfilledResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RoutingTicketsTicketIdInstanceValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValuesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2RoutingTicketsTicketIdInstanceValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          attribute_value_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'The ids of the attribute values to assign. Each id must be a valid UUID. Sending `null`,\n`[]`, or omitting this field entirely clears every attribute value\ncurrently assigned. There is no way to leave the existing set unchanged while calling this endpoint\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillBasedRoutingAttributeValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SatisfactionRatingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatingsSatisfactionRatingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          satisfaction_rating_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SatisfactionRatingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionRatingsCount: t.procedure
    .output(Schema.toStandardSchemaV1(SatisfactionRatingsCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionReasons: t.procedure
    .output(Schema.toStandardSchemaV1(SatisfactionReasonsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SatisfactionReasonsSatisfactionReasonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          satisfaction_reason_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SatisfactionReasonResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SavedSearches: t.procedure
    .output(Schema.toStandardSchemaV1(SavedSearchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SavedSearches: t.procedure
    .input(Schema.toStandardSchemaV1(SavedSearchInputSchema))
    .output(Schema.toStandardSchemaV1(SavedSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SavedSearchesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          filters: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A JSON-stringified array of filter field IDs to persist alongside the search. Optional.',
            }),
          ),
          name: Schema.String.annotate({
            description:
              'The name given by the agent to the saved search. Must be 255 characters or less.',
          }),
          query: Schema.String.annotate({
            description: 'The search query string. Must be 2000 characters or less.',
          }),
          type: Schema.Literals([
            'ticket',
            'user',
            'organization',
            'side_conversation',
            'article',
          ]).annotate({ description: 'The type of object the search applies to' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SavedSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SavedSearchesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Search: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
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
            ]),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SearchCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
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
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SearchExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'page[after]': Schema.optionalKey(Schema.String),
          'filter[type]': Schema.String,
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchExportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SecuritySettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_id: Schema.optionalKey(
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
    .output(Schema.toStandardSchemaV1(SecuritySettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Sessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingAgreements: t.procedure
    .output(Schema.toStandardSchemaV1(SharingAgreementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SharingAgreements: t.procedure
    .input(Schema.toStandardSchemaV1(SharingAgreementCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SharingAgreementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharing_agreement_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SharingAgreementResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharing_agreement_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          sharing_agreement: SharingAgreementUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharingAgreementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SharingAgreementsSharingAgreementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharing_agreement_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2Skips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketSkipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Skips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          skip: Schema.Struct({
            reason: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Reason for skipping the ticket',
                jsonSchemaExamples: ['I have no idea.'],
              }),
            ),
            ticket_id: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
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
              .annotate({ description: 'ID of the ticket to skip', jsonSchemaExamples: [123] }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketSkipCreationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SlasPolicies: t.procedure
    .output(Schema.toStandardSchemaV1(SLAPoliciesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SlasPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(SLAPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(SLAPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sla_policy_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SLAPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sla_policy_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          sla_policy: SLAPolicyUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SLAPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SlasPoliciesSlaPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sla_policy_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2SlasPoliciesDefinitions: t.procedure
    .output(Schema.toStandardSchemaV1(SLAPolicyFilterDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SlasPoliciesReorder: t.procedure
    .input(Schema.toStandardSchemaV1(SLAPoliciesReorderRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuspendedTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuspendedTicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SuspendedTicketsId: t.procedure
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
    .output(Schema.toStandardSchemaV1(SuspendedTicketResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SuspendedTicketsId: t.procedure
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
  putApiV2SuspendedTicketsIdRecover: t.procedure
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
    .output(Schema.toStandardSchemaV1(RecoverSuspendedTicketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SuspendedTicketsAttachments: t.procedure
    .output(Schema.toStandardSchemaV1(SuspendedTicketsAttachmentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SuspendedTicketsBulkRecover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String.annotate({ jsonSchemaExamples: ['1,2,3'] }),
          author: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address to identify the author' }),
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
                  .annotate({ description: 'User ID to set as the author of recovered tickets' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2SuspendedTicketsDestroyMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2SuspendedTicketsExport: t.procedure
    .output(Schema.toStandardSchemaV1(SuspendedTicketsExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2SuspendedTicketsRecoverMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(RecoverSuspendedTicketsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TagsCount: t.procedure
    .output(Schema.toStandardSchemaV1(TagCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TargetFailures: t.procedure
    .output(Schema.toStandardSchemaV1(TargetFailuresResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TargetFailuresTargetFailureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_failure_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TargetFailureResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Targets: t.procedure
    .output(Schema.toStandardSchemaV1(TargetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Targets: t.procedure
    .output(Schema.toStandardSchemaV1(TargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TargetsTargetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TargetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TargetsTargetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TargetsTargetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2TaskListTemplates: t.procedure
    .output(Schema.toStandardSchemaV1(TaskListTemplatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TaskListTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(TaskListTemplateCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TaskListTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_list_template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskListTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_list_template_id: Schema.String,
          task_list_template: Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The new description of the task list template',
              }),
            ),
            is_active: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'The new active status of the task list template',
              }),
            ),
            is_required: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the task list template is required',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The new name of the task list template' }),
            ),
            tasks: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    _destroy: Schema.Literal(true).annotate({
                      description: 'If true, deletes the task',
                    }),
                    id: Schema.String.annotate({
                      description: 'The id of the task to delete from a task list template',
                    }),
                  }).annotate({ description: 'Delete an existing task' }),
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The new description of the task' }),
                    ),
                    id: Schema.String.annotate({ description: 'The id of the task to update' }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The new name of the task' }),
                    ),
                    position: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The new position of the task within the task list template',
                      }),
                    ),
                    required: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether the task is required when an agent adds the task list to a ticket',
                      }),
                    ),
                  }).annotate({ description: 'Update an existing task' }),
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The description of the task' }),
                    ),
                    name: Schema.String.annotate({ description: 'The name of the task' }),
                    position: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The position of the task within the task list template',
                      }),
                    ),
                    required: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether the task is required when an agent adds the task list to a ticket',
                      }),
                    ),
                  }).annotate({ description: 'Create a new task' }),
                ]),
              ).annotate({ description: 'Tasks to create, update, or delete for the template' }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListTemplatesTaskListTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_list_template_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListTemplatesTaskListTemplateIdTasks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_list_template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TasksByTaskListTemplateIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_list_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskListInstanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListsTaskListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_list_id: Schema.String,
          task_list: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'The description of the task list' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the task list' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListsTaskListId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_list_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListIdTaskItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_list_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskItemInstancesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TaskListsTaskListIdTaskItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_list_id: Schema.String,
          task_item: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'The description of the task item' }),
              ),
              name: Schema.String.annotate({ description: 'The name of the task item' }),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskItemInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ task_list_id: Schema.String, task_item_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskItemInstanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_list_id: Schema.String,
          task_item_id: Schema.String,
          task_item: Schema.optionalKey(
            Schema.Struct({
              completed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If true, marks the task item as complete. The response returns the completion status in `is_completed`',
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'The description of the task item' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the task item' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskItemInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TaskListsTaskListIdTaskItemsTaskItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ task_list_id: Schema.String, task_item_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketAudits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[before]': Schema.optionalKey(Schema.String),
          'page[after]': Schema.optionalKey(Schema.String),
          'page[size]': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketAuditsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketContentPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of content pins for the ticket.',
            }),
          ),
          ticket_content_pins: Schema.optionalKey(Schema.Array(TicketContentPinSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketContentPins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_content_pin: Schema.optionalKey(
            Schema.Struct({
              content_id: Schema.String.annotate({ description: 'The id of the content to pin' }),
              content_type: Schema.String.annotate({
                description: 'The type of content being pinned.',
              }),
              locale: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The locale for the content pin. This is required only for articles.',
                }),
              ),
              ticket_id: Schema.String.annotate({
                description: 'The id of the ticket to which the content pin will be added',
              }),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ticket_content_pin: Schema.optionalKey(TicketContentPinSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketContentPinsContentPinId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ content_pin_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ticket_content_pin: Schema.optionalKey(TicketContentPinSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(Schema.String),
          creator: Schema.optionalKey(Schema.Boolean),
          active_forms_count: Schema.optionalKey(Schema.Boolean),
          only_system_fields: Schema.optionalKey(Schema.Boolean),
          include_anonymous_availability: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFieldsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFields: t.procedure
    .input(Schema.toStandardSchemaV1(TicketFieldRequestSchema))
    .output(Schema.toStandardSchemaV1(TicketFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          creator: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFieldResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          creator: Schema.optionalKey(Schema.Boolean),
          ticket_field: TicketFieldUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFieldsTicketFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          creator: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldIdOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(CustomFieldOptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFieldsTicketFieldIdOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          custom_field_option: Schema.Struct({
            id: Schema.optionalKey(
              Schema.NullOr(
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
              ).annotate({
                description:
                  'The id of an existing option to update. When omitted, an existing option with a matching value is updated instead (see value)',
              }),
            ),
            name: Schema.String.annotate({ description: 'The display name of the option' }),
            position: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The position of the option in the list. Defaults to the last position when omitted on create',
              }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The value stored for the option. Required when creating a new option. When id is omitted, an existing option with this value (including a previously deleted one) is updated instead of creating a new option',
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldOptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_field_option_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(CustomFieldOptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_field_option_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2TicketFieldsCount: t.procedure
    .output(Schema.toStandardSchemaV1(TicketFieldCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFieldsReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_field_ids: Schema.Array(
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
          ).annotate({
            description:
              'The ticket field ids in the desired order. Not all ids are required; only the ones provided are assigned to the first positions, and missing ids are assigned incremental positions automatically',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFieldsShowMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          keys: Schema.optionalKey(Schema.String),
          creator: Schema.optionalKey(Schema.Boolean),
          exclude_sub_selection_options: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFieldsShowManyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(
            Schema.Struct({
              custom_status_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by custom status ID (comma-separated)',
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by status ID (comma-separated)' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFormStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormStatusesShowMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(TicketFormStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketForms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(Schema.Boolean),
          end_user_visible: Schema.optionalKey(Schema.Boolean),
          fallback_to_default: Schema.optionalKey(Schema.Boolean),
          form_type: Schema.optionalKey(Schema.Literals(['standard', 'service_catalog', 'all'])),
          associated_to_brand: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
          locale: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFormsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketForms: t.procedure
    .input(Schema.toStandardSchemaV1(TicketFormRequestSchema))
    .output(Schema.toStandardSchemaV1(TicketFormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsTicketFormId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketFormResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_form: TicketFormUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  postApiV2TicketFormsTicketFormIdClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          prepend_clone_title: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "If true, the copy's name is the source form's name prefixed with a localized \"Copy of\" label. If false, null or\nomitted, the copy keeps the source form's name verbatim\n",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketFormStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_form_status: Schema.Array(TicketFormStatusesUpdateParamsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFormStatusesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_form_status: Schema.Array(TicketFormStatusesCreateParamsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFormStatusesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormIdTicketFormStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
            Schema.Array(Schema.String).annotate({ description: 'List of ids to delete' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_form_status_id: Schema.String,
          ticket_form_status: Schema.Struct({
            _destroy: Schema.optionalKey(
              Schema.String.annotate({ description: 'Set to `"1"` to delete the association.' }),
            ),
            custom_status_id: Schema.optionalKey(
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFormStatusesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_form_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_form_status_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketFormsReorder: t.procedure
    .input(Schema.toStandardSchemaV1(ReorderTicketFormsRequestSchema))
    .output(Schema.toStandardSchemaV1(TicketFormsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketFormsShowMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
          active: Schema.optionalKey(Schema.Boolean),
          end_user_visible: Schema.optionalKey(Schema.Boolean),
          fallback_to_default: Schema.optionalKey(Schema.Boolean),
          associated_to_brand: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketFormsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketMetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketMetricsTicketMetricId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticket_metric_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TicketMetricsByTicketMetricIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(
            Schema.Literals([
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
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          support_type_scope: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Tickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          system_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'System metadata for the request, typically set by internal clients',
            }),
          ),
          ticket: TicketObjectSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          include: Schema.optionalKey(Schema.String),
          reduced_payload_size: Schema.optionalKey(Schema.Boolean),
          remove_duplicate_fields: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          system_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'System metadata for the request, typically set by internal clients',
            }),
          ),
          ticket: Schema.optionalKey(TicketObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2TicketsTicketIdAudits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          sort: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
          filter_events: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketAuditsResponseNoneCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdAuditsTicketAuditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_audit_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketAuditResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdAuditsTicketAuditIdMakePrivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_audit_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdAuditsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketAuditsCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdCollaborators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ListTicketCollaboratorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          include_inline_images: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          sort: Schema.optionalKey(Schema.Literals(['created_at', '-created_at'])),
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketCommentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsCommentIdAttachmentsAttachmentIdRedact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          comment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          attachment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(AttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsTicketCommentIdMakePrivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_comment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdCommentsTicketCommentIdRedact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_comment_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          text: Schema.String.annotate({
            description: 'The word or string to permanently redact from the comment',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketCommentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdCommentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketCommentsCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdConversationLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationLogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdEmailCcs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ListTicketEmailCCsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ListTicketFollowersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdGroupSlasPolicyMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_metrics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                breach_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                ),
                days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                hours: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                metric: Schema.optionalKey(Schema.String),
                minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                stage: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ListTicketIncidentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMacrosMacroIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          macro_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          normalize_comment: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MacroApplyTicketResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdMarkAsSpam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [''] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Ids of tickets to merge into the target ticket',
          }),
          source_comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Private comment to add to the source ticket' }),
          ),
          source_comment_is_public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether comment in source tickets are public or private',
            }),
          ),
          target_comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Private comment to add to the target ticket' }),
          ),
          target_comment_is_public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether comment in target ticket is public or private',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdMetricEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Array(
            Schema.Struct({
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
                  ),
              ),
              instance_id: Schema.optionalKey(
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
              metric: Schema.optionalKey(Schema.String),
              ticket_id: Schema.optionalKey(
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
              time: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              type: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketMetricsByTicketMetricIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdParentTicketTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ParentTicketTasksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdRelated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketRelatedInformationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdSatisfactionRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          satisfaction_rating: SatisfactionRatingInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SatisfactionRatingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdSkips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketSkipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdSlasPolicyMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_metrics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                breach_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                ),
                days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                hours: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                metric: Schema.optionalKey(Schema.String),
                minutes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                stage: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsTicketIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          safe_update: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
              writeOnly: true,
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([Schema.NullOr(Schema.Array(Schema.String)), Schema.String]).annotate({
              description:
                'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
              jsonSchemaExamples: [['customer']],
            }),
          ),
          updated_stamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
              writeOnly: true,
            }),
          ),
          via: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                author_zrn: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
                    writeOnly: true,
                  }),
                ),
                channel: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          tags: Schema.optionalKey(
            Schema.Union([Schema.NullOr(Schema.Array(Schema.String)), Schema.String]).annotate({
              description:
                'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
              jsonSchemaExamples: [['important']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          tags: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskItemsTaskItemIdSubticket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          task_item_id: Schema.String,
          subticket: Schema.Struct({
            assignee_id: Schema.optionalKey(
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
                .annotate({ description: 'The id of the assignee' }),
            ),
            comment: Schema.Struct({
              body: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'The first comment body' }),
              public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the first comment is public. Defaults to false.',
                }),
              ),
            }),
            requester_id: Schema.optionalKey(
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
                    'The id of the requester. Defaults to the current user when omitted.',
                }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['new', 'open', 'pending', 'hold']).annotate({
                description:
                  'The initial status of the subticket. Supported values are new, open, pending, and hold.',
              }),
            ),
            subject: Schema.String.annotate({ description: 'The subject of the subticket' }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubticketCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          task_item_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskObjectLinksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          task_item_id: Schema.String,
          link: Schema.Struct({
            linked_object_id: Schema.String.annotate({
              description: 'The id of the existing ticket to link',
            }),
            object_type: Schema.Literal('Ticket').annotate({
              description: 'The object type to link. The only supported value is Ticket.',
            }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskObjectLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksTaskObjectLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          task_item_id: Schema.String,
          task_object_link_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsTicketIdTaskLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TaskListByTicketIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsTicketIdTaskLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          task_list: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'The description of the custom task list.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The name of the custom task list. Required if `task_list_template_id` is not provided.',
                }),
              ),
              task_list_template_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The id of the task list template to attach to the ticket. Required if not creating a custom task list.',
                }),
              ),
            }).annotate({
              description:
                'To create a task list from a template, provide `task_list_template_id`.\nTo create a custom task list without a template, provide `name` (and optionally `description`).\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          support_type_scope: Schema.optionalKey(Schema.String),
          field_id: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsCount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Struct({
              refreshed_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TicketsCreateMany: t.procedure
    .input(Schema.toStandardSchemaV1(TicketsCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TicketsDestroyMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsMarkManyAsSpam: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsMessagingConversationsConversationIdTicket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            jsonSchemaExamples: ['f82db38d3dbf67fe2d1e1233'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsRecent: t.procedure
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TicketsShowMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.String, include: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TicketsUpdateMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.optionalKey(Schema.String), body: TicketsUpdateRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggerCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(Schema.String),
              before: Schema.optionalKey(Schema.String),
              size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'position',
              '-position',
              'name',
              '-name',
              'created_at',
              '-created_at',
              'updated_at',
              '-updated_at',
            ]),
          ),
          include: Schema.optionalKey(Schema.Literal('rule_counts')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = TriggerCategoriesResponseSchema
          const M1 = PaginationSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggerCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_category: Schema.optionalKey(
            Schema.Struct({
              name: Schema.String,
              position: Schema.optionalKey(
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerCategoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ trigger_category_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TriggerCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ trigger_category_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV2TriggerCategoriesTriggerCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_category_id: Schema.String,
          trigger_category: Schema.optionalKey(TriggerCategoryRequestSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerCategoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggerCategoriesJobs: t.procedure
    .input(Schema.toStandardSchemaV1(BatchJobRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Triggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          category_id: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Triggers: t.procedure
    .input(Schema.toStandardSchemaV1(TriggerWithCategoryRequestSchema))
    .output(Schema.toStandardSchemaV1(TriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TriggerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          trigger: Schema.optionalKey(TriggerUpdateObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2TriggersTriggerIdRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          cursor: Schema.optionalKey(Schema.String),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerRevisionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersTriggerIdRevisionsTriggerRevisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          trigger_revision_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerRevisionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          category_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersDefinitions: t.procedure
    .output(Schema.toStandardSchemaV1(TriggerDefinitionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2TriggersDestroyMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersLimits: t.procedure
    .output(Schema.toStandardSchemaV1(TriggerLimitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TriggersReorder: t.procedure
    .input(Schema.toStandardSchemaV1(TriggerReorderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TriggersSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2TriggersUpdateMany: t.procedure
    .input(Schema.toStandardSchemaV1(TriggerBulkUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(TriggersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TriggersValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fail_on_validate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Accepted for parity with the create and update trigger endpoints. Does not currently affect the response of this endpoint.',
            }),
          ),
          trigger: Schema.optionalKey(TriggerObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerValidationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Uploads: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .output(Schema.toStandardSchemaV1(AttachmentUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UploadsToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          resolve_dc: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserFieldsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserFields: t.procedure
    .input(Schema.toStandardSchemaV1(UserFieldRequestSchema))
    .output(Schema.toStandardSchemaV1(UserFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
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
            Schema.String,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserFieldResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UserFieldsUserFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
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
            Schema.String,
          ]),
          user_field: UserFieldUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserFieldResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserFieldsUserFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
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
            Schema.String,
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldIdOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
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
            Schema.String,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldOptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UserFieldsUserFieldIdOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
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
            Schema.String,
          ]),
          custom_field_option: UserFieldOptionCreateOrUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldOptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsUserFieldIdOptionsUserFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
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
            Schema.String,
          ]),
          user_field_option_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(CustomFieldOptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UserFieldsUserFieldIdOptionsUserFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_field_id: Schema.Union([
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
            Schema.String,
          ]),
          user_field_option_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  putApiV2UserFieldsReorder: t.procedure
    .input(Schema.toStandardSchemaV1(UserFieldsReorderRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UserFieldsShowMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ keys: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(UserFieldsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(Schema.Array(Schema.String)),
          permission_set: Schema.optionalKey(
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
          external_id: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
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
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Users: t.procedure
    .input(Schema.toStandardSchemaV1(UserRequestSchema))
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user: (() => {
            const M0 = UserUpdateInputSchema
            const M1 = Schema.Struct({
              separation: Schema.optionalKey(
                Schema.Union([
                  UserBrandSeparationInputSchema,
                  Schema.Struct({ scope: Schema.Literal('account') }).check(
                    Schema.makeFilter(
                      (input) =>
                        typeof input !== 'object' || input === null || Array.isArray(input),
                    ),
                  ),
                ]).annotate({
                  description:
                    'Requested separation scope for single-user Update only. Requires full\nbrand user separation and customer-directed migrations. The source\nmust be an active account-scoped end user with no confirmed brand\ninteractions, including with the destination; comment interactions\ncan also prevent a move. The destination must be active and accept\nseparated users. Identity and external-ID ownership must not conflict\nwith the proposed values, including other changes in this request.\nThe caller needs edit permission in both scopes. The update preserves\nthe user ID, finishes synchronously, and returns the normal user, not\na migration or job. No migration_id is needed. Brand-to-account and\nbrand-to-brand moves are unsupported. Repeating the current scope is\nan ordinary update. Supplying brand_id can infer scope: brand.\nIneligible moves return 422; permission failures return 403. If Search\nor side conversations cannot check eligibility, retry after 503.\nOrdinary updates remain available independently of this capability.\n',
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdBrandAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(BrandAgentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdBrandAgentsBrandAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          brand_agent_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandAgentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user: Schema.Struct({ separation: UserBrandSeparationInputSchema }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdHocUserMigrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdComplianceDeletionStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          application: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ComplianceDeletionStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdEntitlementsFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(UserEntitlementsFullResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          include: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdGroupMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          group_membership: Schema.Struct({
            default: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "If true, tickets assigned directly to the agent will assume this membership's group",
                jsonSchemaExamples: [false],
              }),
            ),
            group_id: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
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
              .annotate({ description: 'The id of a group', jsonSchemaExamples: [88] }),
          }).annotate({
            description:
              'Group membership object. Note that user_id is derived from the URL path parameter and should not be included in the request body',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupMembershipsGroupMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          group_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(GroupMembershipResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdGroupMembershipsGroupMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          group_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  putApiV2UsersUserIdGroupMembershipsGroupMembershipIdMakeDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          group_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(GroupMembershipsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          exclude_deleted: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdGroupsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(GroupsCountObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          type: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          page: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching next page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Cursor token for fetching previous page',
                  jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                }),
              ),
              size: Schema.optionalKey(
                Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                  description: 'Number of records per page',
                  jsonSchemaExamples: [100],
                }),
              ),
            }),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserIdentitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          brand_id: Schema.optionalKey(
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
          identity: UserIdentityCreateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserIdentityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(UserIdentityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          identity: Schema.optionalKey(
            Schema.Union([UserIdentityUpdateInputSchema, Schema.NullOr(Schema.Null)]).annotate({
              description:
                'The attributes to change. An explicit null is accepted and is a complete no-op: the whole update\nbranch is skipped, so unlike `{}` it does not unverify and re-mail a non-primary email identity of\nthe account owner.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserIdentityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdIdentitiesUserIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  putApiV2UsersUserIdIdentitiesUserIdentityIdMakePrimary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(UserIdentitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityIdRequestVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          brand_id: Schema.optionalKey(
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdIdentitiesUserIdentityIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_identity_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(UserIdentityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user: Schema.Struct({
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
              .annotate({ description: 'ID of the selected destination user' }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdMoveReferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          brand: Schema.optionalKey(
            Schema.Struct({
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
                    description:
                      'ID of an active brand in the account, not the account-scope ID zero',
                  }),
              ),
            }).annotate({
              description:
                'Selects the brand whose references move. Explicit selection is recommended.\nIf brand.id is omitted, the API uses the source brand for a brand-to-account\nmove, otherwise the destination brand. When the destination is brand-scoped,\nthis must identify that same brand.\n',
            }),
          ),
          user: Schema.Struct({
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
              .annotate({ description: 'ID of the existing destination user in the account' }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserMoveReferencesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMembershipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdOrganizationMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          organization_membership: UserOrganizationMembershipInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          organization_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationMembershipResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          organization_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  putApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdMakeDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          organization_membership_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationMembershipsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sort: Schema.optionalKey(Schema.String),
          include_boundary_indicators: Schema.optionalKey(Schema.Boolean),
          include_item_cursors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdOrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  putApiV2UsersUserIdOrganizationsOrganizationIdMakeDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          organization_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(OrganizationMembershipResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdOrganizationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(CountOrganizationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          brand_id: Schema.optionalKey(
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdPasswordRequirements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(UserPasswordRequirementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdRelated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(UserRelatedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SessionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2UsersUserIdSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2UsersUserIdSkips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketSkipsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdSuspension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(SuspensionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdSuspension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          suspension: Schema.Struct({
            additional_comments: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Updated comments'] }),
            ),
            reason: Schema.optionalKey(
              Schema.Literals([
                'abusive_language',
                'uncooperative',
                'impersonating_others',
                'extended_leave',
                'parental_time_off',
                'sabbatical',
                'other_reason',
              ]).annotate({ jsonSchemaExamples: ['impersonating_others'] }),
            ),
            suspended_channels: Schema.optionalKey(
              Schema.Array(Schema.Literals(['all', 'messaging']))
                .check(Schema.isBetweenLength(1, 1))
                .annotate({
                  description:
                    'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
                  jsonSchemaExamples: [['all']],
                }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuspensionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdSuspension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          suspension: Schema.Struct({
            additional_comments: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['User was impersonating other users'],
              }),
            ),
            reason: Schema.optionalKey(
              Schema.Literals([
                'abusive_language',
                'uncooperative',
                'impersonating_others',
                'extended_leave',
                'parental_time_off',
                'sabbatical',
                'other_reason',
              ]).annotate({ jsonSchemaExamples: ['impersonating_others'] }),
            ),
            suspended_by_actor_zrn: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The Zendesk resource name (ZRN) of the system actor creating the suspension, such as the messaging trigger subsystem. Only usable by system users; agents don't set this.",
                jsonSchemaExamples: ['zen:messaging_trigger:01JP2MNHBYTVW6B6V973VPHZ5C'],
              }),
            ),
            suspended_channels: Schema.optionalKey(
              Schema.Array(Schema.Literals(['all', 'messaging']))
                .check(Schema.isBetweenLength(1, 1))
                .annotate({
                  description:
                    'Only accepted when the account has the messaging channel suspension feature enabled. See [Announcing user suspension from messaging channels only](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only).',
                  jsonSchemaExamples: [['all']],
                }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuspensionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdSuspension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  getApiV2UsersUserIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUserIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          safe_update: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Write only. When `true`, protects against ticket update collisions. Requires\n`updated_stamp`; sending `safe_update` without it returns a `409` on every resource.\n`false` has the same effect as omitting the property or sending `null`: no collision\ncheck is performed. Only affects the outcome for tickets. See [Protecting against\nticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)\n',
              writeOnly: true,
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([Schema.NullOr(Schema.Array(Schema.String)), Schema.String]).annotate({
              description:
                'The tags to add to the ones already applied. An array of tag strings, or a single\nstring. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`,\nthen stripped of special characters, downcased and de-duplicated. `null`, an empty array,\nan empty string and omitting the property are all accepted and leave the existing tags\nunchanged. Unlike the Set Tags operation, nothing here can clear a tag\n',
              jsonSchemaExamples: [['customer']],
            }),
          ),
          updated_stamp: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                "Write only. The resource's last known `updated_at`. The update is applied only if it\nstill matches, otherwise the request returns a `409`. `null` has the same effect as\nomitting the property: it is ignored unless `safe_update` is set, in which case the\nrequest returns a `409`. Only affects the outcome for tickets. See the `safe_update`\nproperty\n",
              writeOnly: true,
            }),
          ),
          via: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                author_zrn: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Write only. The Zendesk Resource Name (ZRN) of the actor on whose behalf the\nupdate is made, recorded on the audit. At most 100 characters and must be a\nvalid ZRN. Only affects the outcome for tickets\n',
                    writeOnly: true,
                  }),
                ),
                channel: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The channel to attribute the update to. Defaults to `web_service` when unset,\n`null` or unrecognized\n',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersUserIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          tags: Schema.optionalKey(
            Schema.Union([Schema.NullOr(Schema.Array(Schema.String)), Schema.String]).annotate({
              description:
                'An array of tag strings, or a single string. In either form each value is split\non whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters,\ndowncased and de-duplicated. **`null` is destructive**: it replaces the stored tags with\nnothing, clearing every tag. An empty array, an empty string and omitting the property\nentirely all do the same. Clearing every tag is the only thing `null` can mean here\n',
              jsonSchemaExamples: [['important']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersUserIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TagsByObjectIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsAssigned: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsAssignedCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Struct({
              refreshed_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsCcdCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Struct({
              refreshed_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          sort_by: Schema.optionalKey(
            Schema.Literals([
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
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          exclude_archived: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersUserIdTicketsRequested: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          sort_by: Schema.optionalKey(
            Schema.Literals([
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
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          include: Schema.optionalKey(Schema.String),
          exclude_archived: Schema.optionalKey(Schema.Boolean),
          exclude_count: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.Literals(['assignable', 'requester'])),
          field_id: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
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
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersAutocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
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
            ]).annotate({
              description:
                'When brand separation is enabled, scopes the autocomplete results to users\nbelonging to the specified brand. Only applicable when the account has brand separation enabled.\n\nAccepted values:\n\n* "all" — search all users across all brands (no brand filtering applied).\n* 0 — restrict the autocomplete results to account-scoped (brand-less) users only.\n* A numeric brand id — if the brand has user separation enabled, autocomplete\n  returns only end users belonging to that brand. Agents and admins are not included\n  in the results when filtering by a specific brand. If the brand does not have user\n  separation enabled, the request falls back to account scope (0).\n',
            }),
          ),
          field_id: Schema.optionalKey(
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
              .annotate({ description: 'Field ID for lookup relationship autocomplete' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name to search for the user',
              jsonSchemaExamples: ['gil'],
            }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The phone number to search for the user' }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({ description: 'Source for lookup relationship autocomplete' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          'role[]': Schema.optionalKey(Schema.Array(Schema.String)),
          permission_set: Schema.optionalKey(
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
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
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
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersCreateMany: t.procedure
    .input(Schema.toStandardSchemaV1(UsersRequestSchema))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersCreateOrUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UserRequestSchema))
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersCreateOrUpdateMany: t.procedure
    .input(Schema.toStandardSchemaV1(UsersRequestSchema))
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersDestroyMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('0'),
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
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersLogoutMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMe: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(CurrentUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2UsersMeLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2UsersMeOauthClients: t.procedure
    .output(Schema.toStandardSchemaV1(OAuthClientsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeSession: t.procedure
    .output(Schema.toStandardSchemaV1(SessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeSessionRenew: t.procedure
    .output(Schema.toStandardSchemaV1(RenewSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersMeSettings: t.procedure
    .output(Schema.toStandardSchemaV1(UserSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersMeSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UserSettingsUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(UserSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2UsersRequestCreate: t.procedure
    .input(Schema.toStandardSchemaV1(UserRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          query: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          brand_id: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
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
            ]),
          ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UsersShowMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
          include_deleted: Schema.optionalKey(Schema.Boolean),
          brand_id: Schema.optionalKey(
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
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2UsersUpdateMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.String),
          external_ids: Schema.optionalKey(Schema.String),
          brand_id: Schema.optionalKey(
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
          body: Schema.Union([UserUpdateRequestSchema, UsersRequestSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Views: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          group_id: Schema.optionalKey(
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
          sort: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Views: t.procedure
    .input(Schema.toStandardSchemaV1(ViewRequestSchema))
    .output(Schema.toStandardSchemaV1(ViewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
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
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ViewsViewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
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
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
          view: ViewUpdateInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ViewsViewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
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
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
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
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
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
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          group_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(Schema.toStandardSchemaV1(ViewExportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsViewIdTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.Union([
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
            Schema.Literals(['incoming', 'my', 'my_groups']),
          ]),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(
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
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsCompact: t.procedure
    .output(Schema.toStandardSchemaV1(ViewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsCount: t.procedure
    .output(Schema.toStandardSchemaV1(ViewsCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsCountMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(ViewCountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsDefinitions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          definitions: Schema.optionalKey(
            Schema.Struct({
              conditions_all: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              conditions_any: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              groupables: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              output: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              sortables: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2ViewsDestroyMany: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ViewsPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Traditional offset pagination page number (non-negative integer)',
                jsonSchemaExamples: [1],
              }),
              Schema.Struct({
                after: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for next page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                before: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Cursor token for previous page',
                    jsonSchemaExamples: ['eyJvIjoiaWQiLCJ2IjoiYVFFPSJ9'],
                  }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                    description: 'Number of records per page',
                    jsonSchemaExamples: [50],
                  }),
                ),
              }).annotate({ description: 'Cursor pagination parameters (JSON:API style)' }),
            ]),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          include: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          _include_archive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Internal. Whether archived tickets are included in the preview. Defaults to false',
            }),
          ),
          paginate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, the preview results are paginated using the `page` and `per_page` query parameters',
            }),
          ),
          view: ViewPreviewInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2ViewsPreviewCount: t.procedure
    .input(Schema.toStandardSchemaV1(ViewPreviewCountRequestSchema))
    .output(Schema.toStandardSchemaV1(ViewCountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          access: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(Schema.Boolean),
          group_id: Schema.optionalKey(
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
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ViewsShowMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.String, active: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2ViewsUpdateMany: t.procedure
    .output(Schema.toStandardSchemaV1(ViewsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Workspaces: t.procedure
    .output(Schema.toStandardSchemaV1(WorkspaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Workspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.optionalKey(WorkspaceInputSchema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.optionalKey(WorkspaceObjectSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.optionalKey(WorkspaceObjectSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
          workspace: Schema.optionalKey(WorkspaceInputSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.optionalKey(WorkspaceObjectSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2WorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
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
  deleteApiV2WorkspacesDestroyMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2WorkspacesReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.optionalKey(Schema.Array(Schema.Number)) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ description: 'Empty response', jsonSchemaExamples: [''] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
