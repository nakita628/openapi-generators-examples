import { os } from '@orpc/server'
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

export const getApiV2TargetTypeTargetIdRelationshipFieldsFieldIdSourceType = os
  .route({
    method: 'GET',
    path: '/api/v2/{target_type}/{target_id}/relationship_fields/{field_id}/{source_type}',
    tags: ['Lookup Relationships'],
    summary: 'Get sources by target',
    description:
      'Returns a list of source objects whose values are populated with the id of a related target object.  For example,\nif you have a lookup field called "Success Manager" on a ticket, this endpoint can answer the question,\n"What tickets (sources) is this user (found by `target_type` and `target_id`)\nassigned as the \'Success Manager\' (field referenced by `field_id`)?"\n\nThis endpoint also resolves [multi-lookup fields](/api-reference/ticketing/lookup_relationships/lookup_relationships/#about-multi-lookup-relationship-fields).\nPass the multi-lookup field\'s id as `field_id` and "zen:ticket" as `source_type` to list the tickets that\nreference a target record through the field. Multi-lookup reverse lookups are resolved through search, so tickets\nthe requesting agent can\'t view are excluded.\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nFor a multi-lookup `field_id`, only cursor pagination applies. Offset pagination parameters are ignored and the\nresponse uses cursor pagination.\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      target_type: v.string(),
      target_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      source_type: v.string(),
    }),
  )
  .output(ReverseLookupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountEmailSettings = os
  .route({
    method: 'GET',
    path: '/api/v2/account/email_settings',
    tags: ['Account Settings'],
    summary: 'Show Email Settings',
    description:
      'Returns the email settings for the account.\n\n#### Allowed For\n\n* Admins\n* Agents with extensions_and_channel_management permission\n',
    successDescription: 'Success response',
  })
  .output(EmailSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AccountEmailSettings = os
  .route({
    method: 'PUT',
    path: '/api/v2/account/email_settings',
    tags: ['Account Settings'],
    summary: 'Update Email Settings',
    description:
      'Updates email settings for the account.\n\n#### Allowed For\n\n* Admins\n* Agents with extensions_and_channel_management permission\n',
    successDescription: 'Success response',
  })
  .input(UpdateEmailSettingsRequestSchema)
  .output(EmailSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountSettings = os
  .route({
    method: 'GET',
    path: '/api/v2/account/settings',
    tags: ['Account Settings'],
    summary: 'Show Settings',
    description:
      'Shows the settings that are available for the account.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ authenticity_token: v.optional(v.string()) }))
  .output(AccountSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AccountSettings = os
  .route({
    method: 'PUT',
    path: '/api/v2/account/settings',
    tags: ['Account Settings'],
    summary: 'Update Account Settings',
    description:
      'Updates settings for the account. See [JSON Format](#json-format) above for the settings you can update.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(AccountSettingsUpdateRequestSchema)
  .output(AccountSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Accounts = os
  .route({
    method: 'POST',
    path: '/api/v2/accounts',
    tags: ['Reseller'],
    summary: 'Create Trial Account',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(TrialAccountRequestSchema)
  .output(TrialAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountsAvailable = os
  .route({
    method: 'GET',
    path: '/api/v2/accounts/available',
    tags: ['Reseller'],
    summary: 'Verify Subdomain Availability',
    description:
      'Zendesk Support credentials are not required to access this endpoint. You can use any Zendesk Support subdomain.\n\nReturns "true" if the subdomain is available.\n',
    successDescription: 'Success response',
  })
  .input(v.object({ subdomain: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Activities = os
  .route({
    method: 'GET',
    path: '/api/v2/activities',
    tags: ['Activity Stream'],
    summary: 'List Activities',
    description:
      'Lists ticket activities in the last 30 days affecting the agent making the request.\nAlso sideloads the following arrays of user records:\n\n- actors - All actors involved in the listed activities\n- users - All users involved in the listed activities\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      since: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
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
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(ActivitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ActivitiesActivityId = os
  .route({
    method: 'GET',
    path: '/api/v2/activities/{activity_id}',
    tags: ['Activity Stream'],
    summary: 'Show Activity',
    description: 'Lists a specific activity.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      activity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ActivitiesCount = os
  .route({
    method: 'GET',
    path: '/api/v2/activities/count',
    tags: ['Activity Stream'],
    summary: 'Count Activities',
    description:
      'Returns an approximate count of ticket activities in the last 30 days affecting the agent making the request. If the count exceeds 100,000, the count will return a cached result. This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
    successDescription: 'Count of ticket activities',
  })
  .output(ActivitiesCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AnyChannelChannelbackReportError = os
  .route({
    method: 'POST',
    path: '/api/v2/any_channel/channelback/report_error',
    tags: ['Channel Framework'],
    summary: 'Report Channelback Error to Zendesk',
    description:
      '#### Allowed For\n\n* Admins\n\n#### Request parameters\n\nThe POST request takes a JSON object parameter which contains information about the\nproblematic [channelback](/documentation/channel_framework/understanding-the-channel-framework/channelback/).\n\n| Name               | Type      | Required  | Comments\n| ------------------ | ----------| --------- | -------------------\n| instance_push_id   | string    | yes       | The ID of the account to which data will be pushed.  This was passed to the integration service when the administrator set up the account\n| external_id        | string    | yes       | Unique identifier of the external resource from the original channelback (string)\n| description        | string    | no        | A human readable description of the error\n| request_id         | string    | no        | A unique identifier for the request\n\n\n#### Response format\n\nThe response does not include a response body\n',
    successDescription: 'Success response',
  })
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AnyChannelPush = os
  .route({
    method: 'POST',
    path: '/api/v2/any_channel/push',
    tags: ['Channel Framework'],
    summary: 'Push Content to Support',
    description:
      "Pushes Channel framework content to Zendesk.\n\n#### Allowed For\n\n* Admins\n\n#### Request parameters\n\nThe POST request takes a JSON object parameter which contains data about all\nthe resources that the client is pushing.\n\n| Name               | Type      | Required  | Comments\n| ------------------ | ----------| --------- | -------------------\n| instance_push_id   | string    | yes       | The account ID where data will be pushed. This was passed to the integration service when the administrator set up the account\n| request_id         | string    | no        | A unique identifier for the push request\n| external_resources | array     | yes       | The [resources](#external_resource-object) to push\n\n#### external_resource object\n\n| Name               | Type                               | Max length | Mandatory | Comments\n|------------------- | ---------------------------------- |------------| --------- | ----------\n| external_id        | string                             | 255        | yes       | Unique identifier of the external resource. Must be ASCII characters\n| internal_note      | boolean                            |            | no        | If true creates a new internal note comment\n| message            | string                             | 65535      | yes       | Text to be converted to a ticket or comment\n| html_message       | string                             | 65535      | no        | HTML version of message\n| parent_id          | string                             | 511        | no        | Unique identifier of the external resource for which this is a response. Used to choose the correct thread. Responses may include `parent_id` or `thread_id`, but not both. See [Conversation threads](/documentation/channel_framework/understanding-the-channel-framework/pull_endpoint/#conversation-threads)\n| thread_id          | string                             | 255        | no        | Arbitrary identifier of the thread to which this item should belong. Responses may include `parent_id` or `thread_id`, but not both. See [Conversation threads](/documentation/channel_framework/understanding-the-channel-framework/pull_endpoint/#conversation-threads)\n| created_at         | string                             |            | yes       | When the resource was created in the origin system, as an ISO 8601 extended format date-time. Example: '2015-09-08T22:48:09Z'\n| author             | object                             |            | yes       | See [author object](#author-object) below\n| display_info       | array                              |            | no        | Array of integration-specific data used by apps to modify the agent UI. See [display_info object](#display_info-object) below\n| allow_channelback  | boolean                            |            | no        | If false, prevents the agent from making additional comments on the message in the Zendesk interface\n| fields             | array                              |            | no        | Array of ticket fields to set in Zendesk and their values. See [fields array](#fields-array)\n| file_urls          | array                              | 10         | no        | Array of files to be imported into Zendesk. See [file urls](/documentation/channel_framework/understanding-the-channel-framework/pull_endpoint/#file-urls) in the Channel framework docs\n\n#### author object\n\n| Name        | Type   | Max chars | Mandatory | Comments\n|------------ | ------ |---------- |---------- |-----------\n| external_id | string | 255       | yes       | Unique identifier of the user in the origin service\n| name        | string | 255       | no        | If not supplied, defaults to external id\n| image_url   | string | 255       | no        | URL to an image for the user\n| locale      | String | 255       | no        | The user's locale. Must be one of the supported [locales](/api-reference/ticketing/account-configuration/locales/#list-available-public-locales) in Zendesk\n| fields      | array  |           | no        | Array of items containing user field identifier ('id') and value of field ('value'.)  For system fields ('notes' or 'details'), the identifier is the English name. For custom fields, the identifier may be the ID or the name\n\n#### display_info object\n\n| Name | Type   | Max chars | Mandatory | Comments\n|----- | ------ |---------- |---------- |-----------\n| type | string | 255       | yes       | Globally unique type identifier defined by the integration origin service. Examples: a GUID or URI\n| data | string | 65535     | yes       | JSON data containing display hints\n\n#### fields array\n\nThe `fields` array lists ticket fields to set in Zendesk and their values. Each item consists of a field identifier (`id`) and a value (`value`) for the field. For Zendesk system fields such as `subject`, the identifier is the English name. For custom fields, the identifier may be a field ID or a name. See [Ticket Fields](/api-reference/ticketing/tickets/ticket_fields/).\n\nThe `fields` array can only set ticket values on ticket creation, not on ticket updates.\n\n#### Response format\n\nThe response is a JSON object containing a single key:\n\n| Name      | Type     | Comments\n| --------- | -------- | -------------------\n| results   | array    | An array of [result objects](#result-object)\n\nThe `results` array contains an entry for each item in the incoming `external_resources` array, in the\nsame order.  For example, if you call `push` with 3 external resources, a successful response will include\n`results` with three entries, corresponding to your 3 resources.\n\n#### result object\n\n| Name                 | Type                           | Comments\n| -------------------- | ------------------------------ | -------------------\n| external_resource_id | string                         | The external ID of the resource, as passed in\n| status               | object                         | The status of the import for the indicated resource. See [status object](#status-object)\n\n#### status object\n\n| Name        | Type   | Comments\n| ----------- | ------ | -------------------\n| code        | string | A code indicating the status of the import of the resource, as described in [status codes](#status-codes)\n| description | string | In the case of an exception, a description of the exception. Otherwise, not present.\n\n#### status codes\n\n| Key                                       | Description\n| ----------------------------------------- | ----------------\n| success                                   | The external resource was successfully converted to a ticket or comment\n| already_imported                          | Reimport of the external resource was skipped due to a pre-existing ticket or comment for the resource\n| could_not_locate_parent_external_resource | The parent resource, as identified by parent_id in the [request](#request-parameters), could not be found. The unrecognized parent ID is returned in the description of the [status](#status-object)\n| processing_error                          | An internal exception occurred while processing the resource. See `description` in the [status object](#status-object)\n| halted                                    | This resource was not processed because processing of previous resources failed\n",
    successDescription: 'Success response',
  })
  .output(ChannelFrameworkPushResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AnyChannelValidateToken = os
  .route({
    method: 'POST',
    path: '/api/v2/any_channel/validate_token',
    tags: ['Channel Framework'],
    summary: 'Validate Token',
    description:
      '#### Allowed For\n\n* Admins\n\n#### Request parameters\n\nThe POST request takes a JSON object parameter which contains the token to be validated.\n\n| Name               | Type      | Required  | Comments\n| ------------------ | ----------| --------- | -------------------\n| instance_push_id   | string    | yes       | The ID of the account to which data will be pushed. This was passed to the integration service when the administrator set up the account\n| request_id         | string    | no        | A unique identifier for the push request\n\n#### Response format\n\nThe response body is empty.\n',
    successDescription: 'Success response',
  })
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ApiTokens = os
  .route({
    method: 'GET',
    path: '/api/v2/api_tokens',
    tags: ['API Tokens'],
    summary: 'List API Tokens',
    description:
      'Lists the API tokens for the account. Token values are truncated in the response — see the\n`visible_token` property.\n\n**Deprecated.** API tokens are being removed as a supported authentication method for API\nrequests. This endpoint is scheduled for removal on April 30, 2027.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    deprecated: true,
    successDescription: 'Success response',
  })
  .input(
    v.object({
      include_users: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ApiTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ApiTokens = os
  .route({
    method: 'POST',
    path: '/api/v2/api_tokens',
    tags: ['API Tokens'],
    summary: 'Create API Token',
    description:
      "Creates a new API token for the account. The response includes the full, unencrypted token\nvalue in the `token` property. This is the only time the full value is returned — store it\nsecurely, as it can't be retrieved again. On every subsequent request, the token is\nrepresented by its truncated `visible_token` value instead.\n\n**Deprecated.** API tokens are being removed as a supported authentication method for API\nrequests. This endpoint is scheduled for removal on April 30, 2027.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n",
    deprecated: true,
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(CreateApiTokenRequestSchema)
  .output(ApiTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ApiTokensId = os
  .route({
    method: 'PUT',
    path: '/api/v2/api_tokens/{id}',
    tags: ['API Tokens'],
    summary: 'Update API Token',
    description:
      'Updates the description of an API token, or activates or deactivates it. Setting `active` to\nfalse deactivates the token, preventing it from being used to authenticate future API\nrequests without deleting it.\n\n**Deprecated.** API tokens are being removed as a supported authentication method for API\nrequests. This endpoint is scheduled for removal on April 30, 2027.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    deprecated: true,
    successDescription: 'Success response',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ApiTokensId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/api_tokens/{id}',
    tags: ['API Tokens'],
    summary: 'Delete API Token',
    description:
      "Permanently deletes an API token. An active token can't be deleted — it must be deactivated\nfirst by setting `active` to false on the Update API Token request.\n\n**Deprecated.** API tokens are being removed as a supported authentication method for API\nrequests. This endpoint is scheduled for removal on April 30, 2027.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n",
    deprecated: true,
    successStatus: 204,
    successDescription: 'No content response',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ApprovalClarificationFlowMessages = os
  .route({
    method: 'POST',
    path: '/api/v2/approval_clarification_flow_messages',
    tags: ['Approval Requests'],
    summary: 'Create Approval Clarification Flow Message',
    description:
      "Adds a message to the clarification flow thread for an approval request and returns the\nfull, updated thread.\n\n#### Allowed For\n\n* The approval request's assignee or creator, the ticket assignee, or a member of the\n  assigned group\n* Any user who can view the ticket\n",
    successStatus: 201,
  })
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
          v.description('Slack rich-text blocks for the message. Only used when `via` is `SLACK`'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ApprovalClarificationFlowMessagesApprovalRequestId = os
  .route({
    method: 'GET',
    path: '/api/v2/approval_clarification_flow_messages/{approval_request_id}',
    tags: ['Approval Requests'],
    summary: 'Show Approval Clarification Flow Messages',
    description:
      "Returns the clarification flow thread (comments exchanged between the requester and the\napprover) for an approval request.\n\n#### Allowed For\n\n* Agents\n* End users who can view the approval request's ticket, or who are its assignee\n",
    successDescription: 'Success response',
  })
  .input(v.object({ approval_request_id: v.string() }))
  .output(ApprovalClarificationFlowMessagesShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ApprovalRequests = os
  .route({
    method: 'GET',
    path: '/api/v2/approval_requests',
    tags: ['Approval Requests'],
    summary: 'List Approval Requests',
    description:
      "Lists all approval requests for the current account with optional filtering by status and assignee.\n\n#### Allowed For\n\n* Admins\n\n#### Query Parameters\n\n| Name                      | Type   | Description\n|---------------------------|--------|--------------------------------------------------------------------------------------------\n| filter[status]            | string | Filter by a comma-separated list of one or more approval statuses. Values: active, approved, rejected, withdrawn. Case-insensitive\n| filter[assignee_user_id]  | string | Filter by a comma-separated list of assigned user ids. Maximum 100 ids\n| filter[assignee_group_id] | string | Filter by a comma-separated list of assigned group ids. Maximum 100 ids\n| include                   | string | Comma-separated list of extra fields to sideload. Supports `deeplinks` — adds a `deeplink` field to each approval request, resolving to that request's agent-facing or Help Center decision page. Omitting `include` leaves the response unchanged.\n\n`include=deeplinks` requires the `approvals_api_parity` feature to be enabled for the account. When it isn't, `include=deeplinks` is silently ignored: no `deeplink` field is added, and the rest of the response is unaffected.\n\n#### Filtering Logic\n\n- When multiple values are provided for a filter, `or` logic is used. For example, `filter[status]=active,approved` is evaluated as `status=active OR status=approved`.\n- If multiple filters are applied to a single request, `AND` logic is used. For example, `filter[status]=active AND filter[assignee_user_id]=123`.\n- Each filter parameter supports a maximum 100 values.\n- Numeric ids must be valid integers.\n\n#### Pagination\n\nThis endpoint supports cursor-based pagination. Use `after_cursor` and `before_cursor` parameters to navigate through results.\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      'filter[status]': v.optional(v.string()),
      'filter[assignee_user_id]': v.optional(v.string()),
      'filter[assignee_group_id]': v.optional(v.string()),
      before_cursor: v.optional(v.string()),
      after_cursor: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .output(ApprovalRequestsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ApprovalRequests = os
  .route({
    method: 'POST',
    path: '/api/v2/approval_requests',
    tags: ['Approval Requests'],
    summary: 'Create Approval Request',
    description:
      'Creates one or more approval requests for a ticket.\n\nWhen manual approval requests are turned off for the account, approval requests can still be created through this API. Approval requests created by the API have a `Sent by` value of `API`.\n\n#### Allowed For\n\n* System users (flowstate)\n* Agents\n\n#### Single approval request\n\nTo create a single approval request, supply a top-level `assignee_user_id` or `assignee_group_id`. This is helpful when only one approval is required or approvals need to be received in a specific order.\n\nThe response returns the created request under the\n`approval_request` key. See the **Example body** and **Example response(s)**\nsections below for the single-request request and response shapes.\n\n#### Parallel approval requests\n\nTo create multiple approval requests at once, for the approvers to review and respond to in parallel, supply an `approval_requests` array. The approval request\'s `subject` and `message` are set once at the top level and apply to every individual approval request in the array.\n\nThe approval requests are created atomically as an array under the `approval_requests` key, and all share the same `approval_workflow_instance_id`. If any of the approval request entries are invalid, none of the requests are created. To avoid invalid entries, do the following:\n\n * Specify exactly one `assignee_user_id` or `assignee_group_id` for each entry in the `approval_requests` array.\n * Make sure you don\'t combine a top-level `assignee_user_id` or `assignee_group_id` with the\n  `approval_requests` array. Doing so returns a `422`.\n\nExample request:\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/approval_requests \\\n  -H "Content-Type: application/json" -X POST \\\n  -d \'{"ticket_id": 123, "subject": "Budget Approval", "message": "Please approve the Q1 budget", "approval_requests": [{"assignee_user_id": 101}, {"assignee_group_id": 202}]}\' \\\n  -v -u {email_address}/token:{api_token}\n```\n\nExample response:\n\n```json\n{\n  "approval_requests": [\n    {\n      "id": "01KFP3S9EVXF9CKAYY080NV98C",\n      "approval_workflow_instance_id": "01KFP3S9EVXF9CKAYY080NV98D",\n      "subject": "Budget Approval",\n      "message": "Please approve the Q1 budget",\n      "status": "active",\n      "created_at": "2026-01-23T19:02:36Z",\n      "created_by_id": 789,\n      "assignee_user_id": 101,\n      "assignee_group_id": null,\n      "ticket_id": 123,\n      "origination_type": "API_ORIGINATION"\n    },\n    {\n      "id": "01KFP3S9EVXF9CKAYY080NV98E",\n      "approval_workflow_instance_id": "01KFP3S9EVXF9CKAYY080NV98D",\n      "subject": "Budget Approval",\n      "message": "Please approve the Q1 budget",\n      "status": "active",\n      "created_at": "2026-01-23T19:02:36Z",\n      "created_by_id": 789,\n      "assignee_user_id": null,\n      "assignee_group_id": 202,\n      "ticket_id": 123,\n      "origination_type": "API_ORIGINATION"\n    }\n  ]\n}\n```\n',
    successStatus: 201,
    successDescription:
      'Created. A single request returns the created approval request under the\n`approval_request` key. A parallel request returns an array of the created approval\nrequests under the `approval_requests` key.\n',
  })
  .input(ApprovalRequestCreateRequestSchema)
  .output(ApprovalRequestCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsId = os
  .route({
    method: 'GET',
    path: '/api/v2/approval_workflow_instances/{workflow_instance_id}/approval_requests/{id}',
    tags: ['Approval Requests'],
    summary: 'Show Approval Request',
    description:
      'Shows a single approval request nested under its approval workflow instance.\n\n#### Allowed For\n\n* Agents assigned to the approval request\n',
    successDescription: 'Success response',
  })
  .input(v.object({ workflow_instance_id: v.string(), id: v.string() }))
  .output(ApprovalRequestShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdApprovalRequestsIdDecision = os
  .route({
    method: 'PATCH',
    path: '/api/v2/approval_workflow_instances/{workflow_instance_id}/approval_requests/{id}/decision',
    tags: ['Approval Requests'],
    summary: 'Decide Approval Request',
    description:
      'Records a decision (approve, reject, or withdraw) on an approval request, with optional notes.\n\n#### Allowed For\n\n* The user or a member of the group assigned to review the approval request\n\nThe ticket requester, the ticket assignee, and the user who created the approval request are not\nallowed to decide on it, even when they are also the assignee.\n',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ApprovalWorkflowInstancesWorkflowInstanceIdWithdraw = os
  .route({
    method: 'PATCH',
    path: '/api/v2/approval_workflow_instances/{workflow_instance_id}/withdraw',
    tags: ['Approval Requests'],
    summary: 'Withdraw Approval Workflow Instance',
    description:
      "Withdraws every non-withdrawn approval request in the given workflow instance and marks\nthe workflow instance as withdrawn. Works for both parallel and non-parallel workflow\ninstances.\n\n#### Allowed For\n\n* Agents who can manage approval requests and edit the associated ticket, and who are\n  either the approval request's requester or the ticket's assignee\n",
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/api/v2/attachments/{attachment_id}',
    tags: ['Attachments'],
    summary: 'Show Attachment',
    description:
      "Shows attachment details. You can get the value of the `attachment_id` parameter by listing the ticket's comments.\nSee [List Comments](/api-reference/ticketing/tickets/ticket_comments/#list-comments). Each comment\nin the list has an `attachments` list that specifies an `id` for each attachment.\n\n\n #### Allowed for\n\n * Agents\n",
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      attachment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(AttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AttachmentsAttachmentId = os
  .route({
    method: 'PUT',
    path: '/api/v2/attachments/{attachment_id}',
    tags: ['Attachments'],
    summary: 'Update Attachment for Malware',
    description:
      'Toggles enabling or restricting agent access to attachments with detected malware.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      attachment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      attachment: v.optional(AttachmentUpdateInputSchema),
    }),
  )
  .output(AttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AttachmentsAttachmentId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/attachments/{attachment_id}',
    tags: ['Attachments'],
    summary: 'Delete Attachment',
    description: 'Deletes the attachment.\n\n#### Allowed for\n\n* Agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      attachment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuditLogs = os
  .route({
    method: 'GET',
    path: '/api/v2/audit_logs',
    tags: ['Audit Logs'],
    summary: 'List Audit Logs',
    description:
      '#### Allowed For\n\n* Admins on accounts that have audit log access\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Filtering by multiple values\n\nTo filter by multiple values for the same field, repeat the filter parameter and append empty square brackets "[]" to the name of each repeated parameter. For example, to return audit logs where `action` is "create", "update", or "destroy":\n\n`/api/v2/audit_logs?filter[action][]=create&filter[action][]=update&filter[action][]=destroy`\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      'ids[]': v.optional(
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
      'filter[source_type]': v.optional(v.string()),
      'filter[source_id]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'filter[actor_id]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'filter[ip_address]': v.optional(v.string()),
      'filter[created_at]': v.optional(v.string()),
      'filter[action]': v.optional(v.string()),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      sort: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(AuditLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AuditLogsAuditLogId = os
  .route({
    method: 'GET',
    path: '/api/v2/audit_logs/{audit_log_id}',
    tags: ['Audit Logs'],
    summary: 'Show Audit Log',
    description: '#### Allowed For\n\n* Admins on accounts that have audit-log access\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      audit_log_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(AuditLogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AuditLogsExport = os
  .route({
    method: 'POST',
    path: '/api/v2/audit_logs/export',
    tags: ['Audit Logs'],
    summary: 'Export Audit Logs',
    description:
      "#### Allowed For\n\n* Admins on accounts that have audit log access\n\n#### Limits\nThis endpoint's rate limit is different from the account-wide rate limit. The rate limit is one request per minute per account.  When this limit is reached, you'll get a `429 Too Many Requests` response code.\n\n##### Headers\nAPI responses include usage limit information in the headers for this endpoint.\n\n```\nZendesk-RateLimit-audit-logs-export: total={number}; remaining={number}; resets={number}\n```\n\nWithin this header, “Total” signifies the initial allocation, “Remaining” indicates the remaining allowance for the current interval, and “Resets” denotes the wait time in seconds before the limit refreshes. You can see the Total, and Interval values in the below table.\n\n##### Details\n\nThe rate limit is one request per minute per account. If you exceed this, you'll receive the following error: \"Rate limit for Audit log CSV Export exceeded. Please wait 1 minute and try again.\"\n",
    successStatus: 202,
    successDescription: 'Accepted description',
  })
  .input(
    v.object({
      'filter[source_type]': v.optional(v.string()),
      'filter[source_id]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'filter[actor_id]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      'filter[ip_address]': v.optional(v.string()),
      'filter[created_at]': v.optional(v.string()),
      'filter[action]': v.optional(v.string()),
    }),
  )
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AutocompleteTags = os
  .route({
    method: 'GET',
    path: '/api/v2/autocomplete/tags',
    tags: ['Tags'],
    summary: 'Search Tags',
    description:
      'Returns an array of registered and recent tag names that start with the characters specified in the `name` query parameter. This includes tags where any word within the tag (separated by underscores, hyphens, spaces, or other punctuation) starts with the specified characters. You must specify at least 2 characters.\n\n#### How tag matching works\n\nWhen tags contain delimiters like underscores, hyphens, or spaces, each word is indexed separately. A tag matches if the tag itself or any word within it starts with your search term.\n\nFor example, searching for `trig` will match the tag `set_by_this_trigger` because one of its words ("trigger") starts with "trig". However, searching for `rigger` won\'t match this tag because neither the full tag nor any of its individual words ("set", "by", "this", "trigger") start with "rigger".\n\n#### Autocomplete limitations\n\nAutocomplete returns up to 15 suggestions from the most commonly used ticket tags in the last 60 days. Tags that match the prefix but aren\'t in that top set won\'t appear in the results.\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ name: v.optional(v.string()) }))
  .output(TagsByObjectIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AutocompleteTags = os
  .route({
    method: 'POST',
    path: '/api/v2/autocomplete/tags',
    tags: ['Tags'],
    summary: 'Search Tags by Request Body',
    description:
      'Returns an array of registered and recent tag names that start with the characters specified in the `name` parameter. This includes tags where any word within the tag (separated by underscores, hyphens, spaces, or other punctuation) starts with the specified characters. You must specify at least 2 characters.\n\nThis endpoint accepts the same parameters as the [GET method](#search-tags) but they are specified in the request body instead of the query string.\n\n#### How tag matching works\n\nWhen tags contain delimiters like underscores, hyphens, or spaces, each word is indexed separately. A tag matches if the tag itself or any word within it starts with your search term.\n\nFor example, searching for `trig` will match the tag `set_by_this_trigger` because one of its words ("trigger") starts with "trig". However, searching for `rigger` won\'t match this tag because neither the full tag nor any of its individual words ("set", "by", "this", "trigger") start with "rigger".\n\n#### Autocomplete limitations\n\nAutocomplete returns up to 15 suggestions from the most commonly used ticket tags in the last 60 days. Tags that match the prefix but aren\'t in that top set won\'t appear in the results.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(TagsByObjectIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Automations = os
  .route({
    method: 'GET',
    path: '/api/v2/automations',
    tags: ['Automations'],
    summary: 'List Automations',
    description:
      'Lists all automations for the current account.\n\n#### Allowed For\n\n* Agents\n\n#### Available Parameters\n\nYou can pass in any combination of the following optional filters:\n\n| Name       | Type    | Comment\n| ---------- | ------- | -------\n| active     | boolean | Only active automations if true, inactive automations if false\n| sort_by    | string  | Possible values are "alphabetical", "created_at", "updated_at", "usage_1h", "usage_24h", or "usage_7d". Defaults to "position"\n| sort_order | string  | One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others\n\n#### Sideloads\n\nThe following sideloads are supported. The usage sideloads are only supported on the Support Professional or Suite Growth plan or above.\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each automation, if present\n| permissions      | The permissions for each automation\n| usage_1h         | The number of tickets processed by an automation in the past hour\n| usage_24h        | The number of tickets processed by an automation in the past day\n| usage_7d         | The number of tickets processed by an automation in the past week\n| usage_30d        | The number of tickets processed by an automation in the past thirty days\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(AutomationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Automations = os
  .route({
    method: 'POST',
    path: '/api/v2/automations',
    tags: ['Automations'],
    summary: 'Create Automation',
    description:
      "Creates an automation.\n\nNew automations must be unique and have at least one condition that is true only once or an action that nullifies at least one of the conditions. Active automations can have overlapping conditions but can't be identical.\n\nThe request must include the following conditions in the `all` array:\n\n- At least one time-based condition\n- At least one condition that checks one of the following fields: `status`, `type`, `group_id`, `assignee_id`, or `requester_id`.\n\n#### Allowed For\n\n* Agents\n",
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(AutomationRequestSchema)
  .output(AutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AutomationsAutomationId = os
  .route({
    method: 'GET',
    path: '/api/v2/automations/{automation_id}',
    tags: ['Automations'],
    summary: 'Show Automation',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(AutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AutomationsAutomationId = os
  .route({
    method: 'PUT',
    path: '/api/v2/automations/{automation_id}',
    tags: ['Automations'],
    summary: 'Update Automation',
    description:
      "Updates an automation.\n\nUpdated automations must be unique and have at least one condition that is true only once or an action that nullifies at least one of the conditions. Active automations can have overlapping conditions but can't be identical.\n\nThe request must include the following conditions in the `all` array:\n- At least one time-based condition\n- At least one condition that checks one of the following fields: 'status', 'type', 'group_id', 'assignee_id', or 'requester_id'\n\n**Note**: Updating a condition or action updates both the `conditions` and `actions` arrays, clearing all existing values of both arrays. Include all your conditions and actions when updating any condition or action.\n**Note**: You might be restricted from updating some default automations.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      automation: AutomationUpdateInputSchema,
    }),
  )
  .output(AutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AutomationsAutomationId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/automations/{automation_id}',
    tags: ['Automations'],
    summary: 'Delete Automation',
    description:
      '**Note**: You might be restricted from deleting some default automations.\n\n#### Allowed For\n\n* Agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AutomationsActive = os
  .route({
    method: 'GET',
    path: '/api/v2/automations/active',
    tags: ['Automations'],
    summary: 'List Active Automations',
    description:
      'Lists all active automations.\n\n#### Allowed For\n\n* Agents\n\n#### Available Parameters\n\nYou can pass in any combination of the following optional filters:\n\n| Name       | Type   | Comment\n| ---------- | ------ | -------\n| sort_by    | string | Possible values are "alphabetical", "created_at", "updated_at", "usage_1h", "usage_24h", or "usage_7d". Defaults to "position"\n| sort_order | string | One of "asc" or "desc". Defaults to "asc" for alphabetical and position sort, "desc" for all others\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each automation, if present\n| permissions      | The permissions for each automation\n| usage_1h         | The number of tickets processed by an automation in the past hour\n| usage_24h        | The number of tickets processed by an automation in the past day\n| usage_7d         | The number of tickets processed by an automation in the past week\n| usage_30d        | The number of tickets processed by an automation in the past thirty days\n',
    successDescription: 'Success response',
  })
  .output(AutomationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AutomationsDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/automations/destroy_many',
    tags: ['Automations'],
    summary: 'Bulk Delete Automations',
    description:
      'Deletes the automations corresponding to the provided comma-separated list of IDs.\n\n**Note**: You might be restricted from deleting some default automations. If included in a bulk deletion, the unrestricted automations will be deleted.\n\n#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe DELETE request takes one parameter, an `ids` object that lists the automations to delete.\n\n| Name | Description\n| ---- | -----------\n| ids  | The IDs of the automations to delete\n\n#### Example request\n\n```js\n{\n  "ids": "25,23,27,22"\n}\n```\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      ids: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AutomationsSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/automations/search',
    tags: ['Automations'],
    summary: 'Search Automations',
    description:
      '#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported. For more information, see [Side-loading](/documentation/ticketing/using-the-zendesk-api/side_loading/).\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each automation, if present\n| permissions      | The permissions for each automation\n| usage_1h         | The number of tickets processed by an automation in the past hour\n| usage_24h        | The number of tickets processed by an automation in the past day\n| usage_7d         | The number of tickets processed by an automation in the past week\n| usage_30d        | The number of tickets processed by an automation in the past thirty days\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      query: v.string(),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .output(AutomationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AutomationsUpdateMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/automations/update_many',
    tags: ['Automations'],
    summary: 'Update Many Automations',
    description:
      '**Note**: You might be restricted from updating some default automations. If included in a bulk update, the unrestricted automations will be updated.\n\n#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe PUT request expects an `automations` object that lists the automations to update.\n\nEach automation may have the following properties:\n\n| Name     | Mandatory | Description\n| -------- | --------- | -----------\n| id       | yes       | The ID of the automation to update\n| position | no        | The new position of the automation\n| active   | no        | The active status of the automation (true or false)\n\n#### Example Request\n\n```js\n{\n  "automations": [\n    {"id": 25, "position": 3},\n    {"id": 23, "position": 5},\n    {"id": 27, "position": 9},\n    {"id": 22, "position": 7}\n  ]\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(AutomationsUpdateManyRequestSchema)
  .output(AutomationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Bookmarks = os
  .route({
    method: 'GET',
    path: '/api/v2/bookmarks',
    tags: ['Bookmarks'],
    summary: 'List Bookmarks',
    description:
      'Archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in Zendesk help.\n\n#### Allowed For\n- Agents',
    successDescription: 'Successful response',
  })
  .output(BookmarksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Bookmarks = os
  .route({
    method: 'POST',
    path: '/api/v2/bookmarks',
    tags: ['Bookmarks'],
    summary: 'Create Bookmark',
    description: '#### Allowed For\n- Agents',
    successDescription: 'Successfully created',
  })
  .input(BookmarkCreateRequestSchema)
  .output(BookmarkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2BookmarksBookmarkId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/bookmarks/{bookmark_id}',
    tags: ['Bookmarks'],
    summary: 'Delete Bookmark',
    description:
      '#### Allowed For\n- Agents (own bookmarks only)\n\nIf the bookmark already exists with a specified ticket id, the response status will be `http Status: 200 OK`.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      bookmark_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandAgents = os
  .route({
    method: 'GET',
    path: '/api/v2/brand_agents',
    tags: ['Brand Agents'],
    summary: 'List Brand Agent Memberships',
    description:
      'Returns a list of all brand agent memberships for your account.\n\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Admins\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(BrandAgentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2BrandAgents = os
  .route({
    method: 'POST',
    path: '/api/v2/brand_agents',
    tags: ['Brand Agents'],
    summary: 'Create Brand Agent Membership',
    description:
      'Creates a brand agent membership, granting the agent access to the brand.\n\n\nReturns `422` if the user is not an agent, the brand does not belong to the\naccount, or a membership for the same user and brand already exists.\n\n#### Allowed For:\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(BrandAgentCreateRequestSchema)
  .output(BrandAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandAgentsBrandAgentId = os
  .route({
    method: 'GET',
    path: '/api/v2/brand_agents/{brand_agent_id}',
    tags: ['Brand Agents'],
    summary: 'Show Brand Agent Membership',
    description:
      'Returns a brand agent membership for your account.\n\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Successful response',
  })
  .input(v.object({ brand_agent_id: v.string() }))
  .output(BrandAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2BrandAgentsBrandAgentId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/brand_agents/{brand_agent_id}',
    tags: ['Brand Agents'],
    summary: 'Delete Brand Agent Membership',
    description:
      "Deletes a brand agent membership, removing the agent's access to the\nbrand.\n\nThe `brand_agent_id` is the id of the brand agent membership returned by\nthe list and show endpoints, not the id of the brand or the user.\n\n\n#### Allowed For\n\n* Admins\n",
    successStatus: 204,
  })
  .input(v.object({ brand_agent_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Brands = os
  .route({
    method: 'GET',
    path: '/api/v2/brands',
    tags: ['Brands'],
    summary: 'List Brands',
    description:
      'Returns a list of all brands for your account sorted by name.\n\n#### Allowed for\n\n* Admins\n* Agents with the `assign_tickets_to_any_brand` permission can list all brands for the account\n* Agents without the `assign_tickets_to_any_brand` permission can only list brands they are members of\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      assignable_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      include_deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(v.literal('permissions')),
    }),
  )
  .output(BrandsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Brands = os
  .route({
    method: 'POST',
    path: '/api/v2/brands',
    tags: ['Brands'],
    summary: 'Create Brand',
    description:
      'Creates a brand. To attach a logo, make a follow-up request to\n`PUT /api/v2/brands/{brand_id}/logo`.\n\n#### Allowed for\n- Admins\n- Agents with `manage_brands` set to "all" or "member", when brand-based ticket access is enabled on the account',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(BrandCreateRequestSchema)
  .output(BrandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandsBrandId = os
  .route({
    method: 'GET',
    path: '/api/v2/brands/{brand_id}',
    tags: ['Brands'],
    summary: 'Show a Brand',
    description: 'Returns a brand for your account.\n\n#### Allowed for\n\n* Admins, Agents',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(BrandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2BrandsBrandId = os
  .route({
    method: 'PUT',
    path: '/api/v2/brands/{brand_id}',
    tags: ['Brands'],
    summary: 'Update a Brand',
    description:
      'Returns an updated brand.\n\n#### Allowed for\n* Admins\n* Agents with `manage_brands` set to "all"\n* Agents with `manage_brands` set to "member", for brands they belong to\n\n#### Updating a Brand\'s Image\nUse `PUT /api/v2/brands/{brand_id}/logo` to set or replace the brand logo,\nand `DELETE /api/v2/brands/{brand_id}/logo` to remove it.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      brand: v.optional(BrandObjectSchema),
    }),
  )
  .output(BrandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2BrandsBrandId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/brands/{brand_id}',
    tags: ['Brands'],
    summary: 'Delete a Brand',
    description:
      'Deletes a brand.\n\n#### Allowed for\n- Admins\n- Agents with `delete_brands` enabled and `manage_brands` set to "all"\n- Agents with `delete_brands` enabled and `manage_brands` set to "member", for brands they belong to',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandsBrandIdAgents = os
  .route({
    method: 'GET',
    path: '/api/v2/brands/{brand_id}/agents',
    tags: ['Brand Agents', 'Brands'],
    summary: 'List Agents By Brand',
    description:
      'Returns a list of all agents assigned to a specific brand.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Admins\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(BrandAgentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandsBrandIdCheckHostMapping = os
  .route({
    method: 'GET',
    path: '/api/v2/brands/{brand_id}/check_host_mapping',
    tags: ['Brands'],
    summary: 'Check Host Mapping Validity for an Existing Brand',
    description:
      'Returns a JSON object determining whether a host mapping is valid for the given brand.\n\n#### Allowed for\n- Admins',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(HostMappingObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2BrandsBrandIdLogo = os
  .route({
    method: 'PUT',
    path: '/api/v2/brands/{brand_id}/logo',
    tags: ['Brands'],
    summary: 'Update a Brand Logo',
    description:
      'Sets or replaces the logo on a brand using a multipart file upload.\n\n#### Allowed for\n* Admins',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(BrandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2BrandsBrandIdLogo = os
  .route({
    method: 'DELETE',
    path: '/api/v2/brands/{brand_id}/logo',
    tags: ['Brands'],
    summary: 'Delete a Brand Logo',
    description:
      'Removes the logo from a brand. Returns 204 even if the brand had no logo.\n\n#### Allowed for\n* Admins',
    successStatus: 204,
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandsBrandIdUserMigrations = os
  .route({
    method: 'GET',
    path: '/api/v2/brands/{brand_id}/user_migrations',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'List Brand User Migrations',
    description:
      'Returns a list of brand user migrations for a specific brand, sorted by\ncreation date in descending order.\n\nThe response is not paginated; all migrations for the brand are returned.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nAvailable on accounts with Department Spaces.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(BrandUserMigrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2BrandsBrandIdUserMigrations = os
  .route({
    method: 'POST',
    path: '/api/v2/brands/{brand_id}/user_migrations',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'Create Brand User Migration',
    description:
      "Creates a brand user migration for the specified brand. Only one active\nmigration may exist per account at a time.\n\nThe `direction.from.scope` must match the brand's current user separation\nsetting, and the from/to scopes must differ.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nAvailable on accounts with Department Spaces.\n",
    successStatus: 201,
    successDescription: 'Migration created',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandsBrandIdUserMigrationsMigrationId = os
  .route({
    method: 'GET',
    path: '/api/v2/brands/{brand_id}/user_migrations/{migration_id}',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'Show Brand User Migration',
    description:
      'Returns a single brand user migration by ID.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nAvailable on accounts with Department Spaces.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      migration_id: v.string(),
    }),
  )
  .output(BrandUserMigrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandsBrandIdUserMigrationsMigrationIdUsers = os
  .route({
    method: 'GET',
    path: '/api/v2/brands/{brand_id}/user_migrations/{migration_id}/users',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'List Brand User Migration Users',
    description:
      'Lists users for an `in_progress` migration, ordered by user ID. The default\n`not_started` filter lists active end users in the source scope without an\nattempt for this migration. Attempted statuses include users that have since\nmoved scope or become inactive. Users ignored for no brand interaction are\nnot listed, including with `status=all`.\n\nFor account-to-brand migrations, the initial list uses recorded brand\ninteractions, without confirming them in Search. A migration attempt confirms\ninteraction; users without it are recorded as ignored and drop off the list.\nBrand-to-account migrations list source users assigned to the brand.\n\nEach entry has `user_id` and `status`. Attempted entries also include\n`migration_id`, and `migration_action` when recorded. Failed and conflicted\nentries include `status_info`; conflicted entries also include `matching_users`.\n\n#### Pagination\n\n* Cursor pagination only; default and maximum page size is 100.\n* Use `page[size]`, and either `page[after]` or `page[before]`, not both cursors.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand and brand user migration enabled for the account. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed.\n',
    successDescription: 'Cursor-paginated user migration entries',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      migration_id: v.string(),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      status: v.optional(
        v.optional(
          v.picklist(['not_started', 'in_progress', 'failed', 'conflicted', 'completed', 'all']),
          'not_started',
        ),
      ),
    }),
  )
  .output(BrandUserMigrationUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate = os
  .route({
    method: 'GET',
    path: '/api/v2/brands/{brand_id}/user_migrations/{migration_id}/users/{user_id}/migrate',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'Preview Brand User Migration',
    description:
      'Returns a read-only preview of the migration action for the source user.\nNo request body is required and no records are changed. The decision is\n`ignore`, `update`, `clone`, `merge`, `move_references`, or `conflict`.\nIgnore and conflict decisions are successful previews, not HTTP errors.\nExecution may differ if the underlying data changes after the preview.\n`source_user` uses the standard [User JSON format](/api-reference/ticketing/users/users/#json-format).\nResponse examples below show selected user fields, not the complete user object.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand, brand user migration enabled, and an `in_progress`\nmigration. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed.\n',
    successDescription: 'Read-only migration decision',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      migration_id: v.string(),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(BrandUserMigrationPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersUserIdMigrate = os
  .route({
    method: 'POST',
    path: '/api/v2/brands/{brand_id}/user_migrations/{migration_id}/users/{user_id}/migrate',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'Migrate Brand User',
    description:
      "Migrates the source user using the server-selected action. No request body\nis required. An `update` runs synchronously and returns a completed per-user\nmigration with `migrated_user`. A `clone`, `merge`, or `move_references` runs\nasynchronously and returns `job_status` instead of `migrated_user`, normally\nwith an `in_progress` row. The row is reloaded after enqueue, so a fast worker\ncan already have advanced its status or changed its action before the response.\nProvisional brand-run heavy decisions are durably finalized when work starts;\nretries execute the saved final outcome. A final ignore/conflict, or a failed\nreselected Update, can leave a null recorded action. Use the completed job\nresult for the final outcome, not the submission snapshot.\n`source_user` and, when returned, `migrated_user` use the standard\n[User JSON format](/api-reference/ticketing/users/users/#json-format).\nResponse examples below show selected user fields, not complete user objects.\n\nPoll `GET /api/v2/job_statuses/{id}` using the job ID or URL. The completed\njob's `results` is a single object, not an array. It has source user `id`,\n`success`, `status`, and optional `action`, `brand_user_migration_id`,\n`migrated_user_id`, or `error` containing a stable `code`.\n\nA completed attempt is immutable and returned as-is on retry while the source\nuser is still active. A merged, now inactive source user returns 404.\nConflicted, failed, and no-brand-interaction ignored outcomes are persisted\nand may be retried using the same attempt while the source user is active.\nIn-flight attempts return 409. Ignore and conflict decisions return 422 with\nthe preview response shape. Other rejections return an error response.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand, brand user migration enabled, and an `in_progress`\nmigration. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed.\n",
    successDescription:
      'Completed synchronous attempt or asynchronous acceptance with a current row snapshot',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      migration_id: v.string(),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(BrandUserMigrationResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandsBrandIdUserMigrationsMigrationIdUsersInconsistent = os
  .route({
    method: 'GET',
    path: '/api/v2/brands/{brand_id}/user_migrations/{migration_id}/users/inconsistent',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'List Migration Inconsistencies',
    description:
      'Returns persisted migration validation findings, ordered by finding ID.\nA reference is a ticket requester, ticket collaborator, or identity.\n`reference_id` is the ticket API ID or identity ID, respectively.\n\nUser and identity separation scopes are stored with each finding. Ticket\nbrand separation reflects the current brand setting and may be null if the\nbrand cannot be resolved. Ticket references include a nullable stored\n`suggested_user_id`; identity references instead include `reference_scope`\nand a nullable public `identity_type`.\n\nThis endpoint does not start validation or require an `in_progress` migration.\nResults may be partial while detection runs or capped by the detector. An\nempty page does not prove validation succeeded. Restart pagination after\nrequesting validation again. The same reference ID can occur in multiple\nfindings.\n\n#### Pagination\n\n* Cursor pagination only; default and maximum page size is 100.\n* Use `page[size]`, and either `page[after]` or `page[before]`, not both cursors.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand and brand user migration enabled for the account. Stored findings remain readable for reconciling,\ncompleted, and aborted migrations.\n',
    successDescription: 'Cursor-paginated persisted findings',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      migration_id: v.string(),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
    }),
  )
  .output(BrandUserMigrationInconsistenciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersMigrateMany = os
  .route({
    method: 'POST',
    path: '/api/v2/brands/{brand_id}/user_migrations/{migration_id}/users/migrate_many',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'Migrate Many Brand Users',
    description:
      'Enqueues migration for 1 to 100 source user IDs and returns a job status.\nThe batch waits for any per-user background jobs before recording final\noutcomes. Poll `GET /api/v2/job_statuses/{id}` using the returned ID or URL.\nAn accepted batch does not mean every user migrated successfully.\n\nEach entry in the completed job\'s `results` array has source user `id`,\n`success`, and `status`: `completed`, `conflicted`, `ignored`,\n`already_in_flight`, or `failed`. Entries may also have `action`,\n`brand_user_migration_id`, and `migrated_user_id` when available. Unsuccessful\nentries have an `error` object containing a stable `code`.\n\nExample completed polling response (excerpt, not the initial submission\nresponse; other job-status fields are omitted). A completed job can contain\nan unsuccessful migration outcome:\n\n```json\n{\n  "job_status": {\n    "status": "completed",\n    "results": [\n      {\n        "id": 102,\n        "success": false,\n        "status": "already_in_flight",\n        "error": { "code": "migration_already_in_progress" }\n      }\n    ]\n  }\n}\n```\n\nThe response uses the standard Job Status API. OAuth polling requires a\ntoken with the global `read` scope in addition to the scope needed to submit\nthis request.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand, brand user migration enabled, and an `in_progress` migration. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed. Returns 403 when bulk migration is disabled.\n',
    successDescription: 'Migration job queued; poll its URL for per-user outcomes',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2BrandsBrandIdUserMigrationsMigrationIdUsersPreviewMany = os
  .route({
    method: 'POST',
    path: '/api/v2/brands/{brand_id}/user_migrations/{migration_id}/users/preview_many',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'Preview Many Brand User Migrations',
    description:
      'Enqueues read-only migration previews for 1 to 100 source user IDs. No users\nor migration attempt records are changed. Poll `GET /api/v2/job_statuses/{id}`\nusing the returned ID or URL. Results reflect data when each item is processed.\nUnlike the single-user preview endpoint, a missing or foreign-account user\nproduces a successful `ignore` preview with a placeholder source user\ncontaining the requested ID, without exposing another account\'s user data.\nSource users use the standard [User JSON format](/api-reference/ticketing/users/users/#json-format);\nthe polling example below shows selected fields, not complete user objects.\n\nEach entry in the completed job\'s `results` array has source user `id` and\n`success`. Successful entries have `user_migration`, with the same payload as\nPreview Brand User Migration. Ignore and conflict are successful preview\ndecisions. Processing failures instead have `error` containing a stable\n`code`. A serialized per-user result larger than 100 KiB returns\n`success: false` and error code `preview_result_too_large`, rather than a\npartial preview.\n\nExample completed polling response (excerpt, not the initial submission\nresponse; other job-status and User fields are omitted). An ignore decision is a\nsuccessful preview, while a processing failure is not:\n\n```json\n{\n  "job_status": {\n    "status": "completed",\n    "results": [\n      {\n        "id": 101,\n        "success": true,\n        "user_migration": {\n          "action": "ignore",\n          "description": "Migrating this user will have no effect.",\n          "reason": "The user has not interacted with the target brand.",\n          "source_user": { "id": 101, "name": "Alex Example", "email": "alex@example.com" }\n        }\n      },\n      { "id": 102, "success": false, "error": { "code": "preview_result_too_large" } }\n    ]\n  }\n}\n```\n\nOAuth requires the global `read` scope for both submission and polling;\n`users:read` alone is not sufficient. Account agents can retrieve job statuses\nand preview results through the standard job status API, even though only\nadmins can submit this request.\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires multibrand, brand user migration enabled, and an `in_progress` migration. Onboarding into an inactive brand is not allowed;\noffboarding from one is allowed. Returns 403 when bulk preview is disabled.\n',
    successDescription: 'Preview job queued; poll its URL for per-user results',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2BrandsBrandIdUserMigrationsMigrationIdValidations = os
  .route({
    method: 'POST',
    path: '/api/v2/brands/{brand_id}/user_migrations/{migration_id}/validations',
    tags: ['Brand User Migrations', 'Brands'],
    summary: 'Validate Brand User Migration',
    description:
      'Enqueues user validation for an `in_progress` migration or user references\nvalidation for a `reconciling` migration. Submission itself does not change\nthe migration status, but the background jobs can advance it.\nNo request body is required. Poll `GET /api/v2/job_statuses/{id}` using the\nreturned job ID or URL.\n\nSuccessful user validation moves the migration to `reconciling` and attempts\nto queue reference validation. If `results.next_job_id` is non-null, poll\nthat job too. Scheduling can fail even after user validation succeeds: if\nno reference-validation job is queued or running, retry this endpoint while\nthe migration is `reconciling`.\n\nResults contain the parent migration `id`, `success`, `status`, and nullable\n`next_job_id`. User validation reports `users_migrations_complete`,\n`users_migrations_incomplete`, or `invalid_migration_status`. Reference\nvalidation reports `inconsistencies_detected`, `no_inconsistencies_detected`,\n`job_disabled`, or `invalid_migration_status`, and includes\n`inconsistencies_count` when findings were evaluated.\n\nReference validation completes the migration when no stored findings remain;\notherwise it stays `reconciling`. Validation coverage depends on the checks\navailable for your account: success alone does not guarantee a new or\nexhaustive scan. `job_disabled` means the job did not validate or complete\nthe migration. Inspect the result and current migration status, not just\nwhether the job completed. Findings can be read with List Migration Inconsistencies.\n\nFor example, polling a completed user-validation job can return the following\nexcerpt. The migration is now `reconciling`; poll `next_job_id` for the next phase.\nOther job-status fields are omitted:\n\n```json\n{\n  "job_status": {\n    "status": "completed",\n    "results": {\n      "id": "01J8X4Q3Z9K7M2N5P8R6T0V1WY",\n      "success": true,\n      "status": "users_migrations_complete",\n      "next_job_id": "V3-references-example"\n    }\n  }\n}\n```\n\n#### Allowed For\n\n* Admins\n\n#### Availability\n\nRequires brand user migration enabled for the account.\nReturns 404 when brand user migration is disabled.\n',
    successDescription: 'Validation queued',
  })
  .input(
    v.object({
      brand_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      migration_id: v.string(),
    }),
  )
  .output(UserMigrationJobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BrandsCheckHostMapping = os
  .route({
    method: 'GET',
    path: '/api/v2/brands/check_host_mapping',
    tags: ['Brands'],
    summary: 'Check Host Mapping Validity',
    description:
      'Returns a JSON object determining whether a host mapping is valid for a given subdomain.\n\n#### Allowed for\n\n* Admins\n* Agents with `manage_brands` set to "all" or "member"',
    successDescription: 'Successful response',
  })
  .input(v.object({ host_mapping: v.string(), subdomain: v.string() }))
  .output(HostMappingObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ChannelsTwitterMonitoredTwitterHandles = os
  .route({
    method: 'GET',
    path: '/api/v2/channels/twitter/monitored_twitter_handles',
    tags: ['X Channel'],
    summary: 'List Monitored X Handles',
    description: '#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(TwitterChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ChannelsTwitterMonitoredTwitterHandlesMonitoredTwitterHandleId = os
  .route({
    method: 'GET',
    path: '/api/v2/channels/twitter/monitored_twitter_handles/{monitored_twitter_handle_id}',
    tags: ['X Channel'],
    summary: 'Show Monitored X Handle',
    description: '#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      monitored_twitter_handle_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TwitterChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ChannelsTwitterTickets = os
  .route({
    method: 'POST',
    path: '/api/v2/channels/twitter/tickets',
    tags: ['X Channel'],
    summary: 'Create Ticket from Tweet',
    description:
      'Turns a tweet into a ticket. You must provide the tweet id as well as the id of a monitored X (formerly Twitter) handle configured for your account.\n\nThe submitter of the ticket is set to be the user submitting the API request.\n\n#### Allowed For\n\n* Agents\n',
    successStatus: 201,
    successDescription: 'description',
  })
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ChannelsTwitterTicketsCommentIdStatuses = os
  .route({
    method: 'GET',
    path: '/api/v2/channels/twitter/tickets/{comment_id}/statuses',
    tags: ['X Channel'],
    summary: 'List Ticket statuses',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      comment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ids: v.optional(v.string()),
    }),
  )
  .output(TwitterChannelTwicketStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ChannelsVoiceAgentsAgentIdTicketsTicketIdDisplay = os
  .route({
    method: 'POST',
    path: '/api/v2/channels/voice/agents/{agent_id}/tickets/{ticket_id}/display',
    tags: ['Basics'],
    summary: "Open Ticket in Agent's Browser",
    description:
      "Allows you to instruct an agent's browser to open a ticket.\n\nWhen the message is successfully delivered to an agent's browser:\n\n```http\nStatus: 200 OK\n```\n\nWhen `agent_id` or `ticket_id` is invalid:\n\n```http\nStatus: 404 Not Found\n```\n\n#### Allowed For\n* Agents",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      agent_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('empty'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ChannelsVoiceAgentsAgentIdUsersUserIdDisplay = os
  .route({
    method: 'POST',
    path: '/api/v2/channels/voice/agents/{agent_id}/users/{user_id}/display',
    tags: ['Basics'],
    summary: "Open a User's Profile in an Agent's Browser",
    description:
      "Allows you to instruct an agent's browser to open a user's profile.\n\nWhen the message is successfully delivered to an agent's browser:\n\n```http\nStatus: 200 OK\n```\n\nWhen `agent_id` or `user_id` is invalid:\n\n```http\nStatus: 404 Not Found\n```\n\n#### Allowed For\n* Agents",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      agent_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('empty'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ChannelsVoiceTickets = os
  .route({
    method: 'POST',
    path: '/api/v2/channels/voice/tickets',
    tags: ['Basics'],
    summary: 'Create Ticket or Voicemail Ticket',
    description:
      '#### Allowed For\n* Agents\n\n### Creating tickets\n\n#### Introduction\n\nCreating tickets using Talk Partner Edition follows the same conventions as the Create Ticket endpoint. See [Create Ticket](/api-reference/ticketing/tickets/tickets/#create-ticket).\n\n#### Request parameters\n\nThe POST request takes a mandatory `ticket` object that lists the values to set when the ticket is created.\nYou may also include an optional `display_to_agent` value such as the ID of the agent that will see the newly created ticket.\nThe `display_to_agent` is validated before creating the ticket, returning a 422 error if it is invalid.\n\nTickets created using this endpoint must have a `via_id` parameter. See the following\nsection for possible values.\n\n#### Zendesk Talk Integration Via IDs\n\nTickets created using this endpoint must have one of the following `via_id` parameters:\n\n| ID       | Description\n| ---------| -------------\n| 44       | Voicemail\n| 45       | Phone call (inbound)\n| 46       | Phone call (outbound)\n\n### Creating voicemail tickets\n#### Request parameters\n\nThe POST request takes a mandatory `ticket` object that lists the values to set when the ticket is created.\nThe ticket must have a `voice_comment` with the following values:\n\n| Name               | Type                  | Comment\n| ------------------ | ----------------------| -------\n| from               | string                | Incoming phone number\n| to                 | string                | Dialed phone number\n| recording_url      | string                | URL of the recording\n| recording_type     | string                | Type of recording (call, voicemail, or ai)\n| started_at         | date                  | [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) timestamp of the call starting time\n| call_duration      | integer               | Duration in seconds of the call\n| answered_by_id     | integer               | The agent who answered the call\n| transcription_text | string                | Transcription of the call (optional)\n| location           | string                | Location of the caller (optional)',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(TicketCreateVoicemailTicketRequestSchema)
  .output(TicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ChannelsWhatsappTemplates = os
  .route({
    method: 'GET',
    path: '/api/v2/channels/whatsapp_templates',
    tags: ['WhatsApp Templates'],
    summary: 'List WhatsApp Templates',
    description:
      "Returns the WhatsApp message templates synced from SunCo for the account's\nWhatsApp integrations. Only templates approved by WhatsApp are synced.\n\nListing triggers a freshness check per integration. If local data is missing or stale, a\nbackground sync is started and the `syncing` flag is set in the response. The list may be\nincomplete while that flag is set, so poll until it clears.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      integration_id: v.optional(v.string()),
      is_active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      category: v.optional(v.string()),
      language: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(WhatsappTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ChannelsWhatsappTemplatesTemplateIdToggle = os
  .route({
    method: 'PUT',
    path: '/api/v2/channels/whatsapp_templates/{template_id}/toggle',
    tags: ['WhatsApp Templates'],
    summary: 'Toggle WhatsApp Template',
    description:
      'Enables or disables a single WhatsApp message template for the account. Activation is\ncontrolled by admins and is never overwritten by a sync from SunCo.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ChannelsWhatsappTemplatesLanguages = os
  .route({
    method: 'GET',
    path: '/api/v2/channels/whatsapp_templates/languages',
    tags: ['WhatsApp Templates'],
    summary: 'List WhatsApp Template Languages',
    description:
      "Returns the distinct languages present across the account's synced WhatsApp message\ntemplates. Use it to populate a language filter for\n[List WhatsApp Templates](#list-whatsapp-templates).\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(v.object({ integration_id: v.optional(v.string()) }))
  .output(WhatsappTemplateLanguagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ChannelsWhatsappTemplatesToggleMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/channels/whatsapp_templates/toggle_many',
    tags: ['WhatsApp Templates'],
    summary: 'Bulk Toggle WhatsApp Templates',
    description:
      'Enables or disables several WhatsApp message templates in one request. All templates are\nset to the same `is_active` value. The update is applied only if every supplied\n`template_id` exists on the account.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ChatFileRedactionsTicketId = os
  .route({
    method: 'PUT',
    path: '/api/v2/chat_file_redactions/{ticket_id}',
    tags: ['Ticket Comments'],
    summary: 'Redact Chat Comment Attachment',
    description:
      'Permanently removes one or more chat attachments from a chat ticket.\n\n**Note**: This does not work on active chats. For chat tickets that predate March 2020, consider using [Redact Ticket Comment In Agent Workspace](#redact-ticket-comment-in-agent-workspace).\n\n#### Allowed For\n\n- Agents\n\n[Agent Workspace](https://support.zendesk.com/hc/en-us/articles/4408821259930) must enabled for the account. Deleting tickets must be enabled for agents.\n\n#### Request Body Properties\n\n| Name         | Type    | Required | Description                                                                                                                                                                                                                                            |\n| ------------ | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |\n| chat_id      | string  | true     | The `chat_id` in the `ChatStartedEvent` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits)                                                                                                                 |\n| chat_indexes | array   | false    | The array of `chat_index` in the `ChatFileAttachment` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits). Mandatory if `message_ids` is not used                                                           |\n| message_ids  | array   | false    | The array of `message_id` in the `ChatFileAttachment` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatFileAttachment that is part of a conversation history. Mandatory if `chat_indexes` is not used |\n\nTo get the required body properties, make a request to the [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits) endpoint. Example response:\n\n```http\nStatus 200 OK\n{\n  "audits": [\n    "events": [\n      {\n        "id": 1932802680168,\n        "type": "ChatStartedEvent",\n        "value": {\n          "visitor_id": "10502823-16EkM3T6VNq7KMd",\n          "chat_id": "2109.10502823.Sjuj2YrBpXwei",\n          "history": [\n            {\n              "chat_index": 0,\n              "type": "ChatFileAttachment",\n              "filename": "image1.jpg"\n            },\n            {\n              "chat_index": 1,\n              "type": "ChatFileAttachment",\n              "filename": "image2.jpg"\n            }\n          ]\n        }\n      }\n    ]\n  ]\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ChatRedactionsTicketId = os
  .route({
    method: 'PUT',
    path: '/api/v2/chat_redactions/{ticket_id}',
    tags: ['Ticket Comments'],
    summary: 'Redact Chat Comment',
    description:
      'Permanently removes words or strings from a chat ticket\'s comment. \n\nWrap `<redact>` tags around the content in the chat comment you want redacted. Example: \n\n```json\n{\n  "text": "My ID number is <redact>847564</redact>!"\n}\n```\n\nThe characters contained in the tag will be replaced by the ▇ symbol.\n\n**Note**: This does not work on active chats. For chat tickets that predate March 2020, consider using [Redact Ticket Comment In Agent Workspace](#redact-ticket-comment-in-agent-workspace).\n\n**Limitations**:\n\n- Redaction is a synchronous process. For archived tickets, only one redaction request can be processed at a time per ticket. Concurrent redaction requests on the same archived ticket will receive a 409 Conflict response with a `Retry-After` header indicating how many seconds to wait before retrying (up to 30 seconds). The lock is released immediately when the redaction completes. This limit does not apply to requests from the Zendesk UI.\n\n#### Allowed For\n\n- Agents\n\n[Agent Workspace](https://support.zendesk.com/hc/en-us/articles/4408821259930) must enabled for the account. Deleting tickets must be enabled for agents.\n\n#### Request Body Properties\n\n| Name                     | Type    | Required | Description                                                                                                                                                                                                                                       |\n| ------------------------ | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| chat_id                  | string  | true     | The `chat_id` in the `ChatStartedEvent` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits)                                                                                                            |\n| chat_index               | integer | false    | The `chat_index` in the `ChatMessage` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits). Mandatory if `message_id` is not used                                                                       |\n| message_id               | string  | false    | The `message_id` of the `ChatMessage` event in the ticket audit that is part of a `ChatStartedEvent` history. Used when redacting a ChatMessage that is part of a conversation history. Mandatory if `chat_index` is not used                     |\n| text                     | string  | true     | The `message` in the `ChatMessage` event in the ticket audit. See [Ticket Audits](/api-reference/ticketing/tickets/ticket_audits).  Wrap `message` with `<redact>` tags                                                                           |\n\nTo get the required body properties, make a request to the [Ticket Audit](/api-reference/ticketing/tickets/ticket_audits) endpoint. Example response:\n\n```http\nStatus 200 OK\n{\n  "audits": [\n    "events": [\n      {\n        "id": 1932802680168,\n        "type": "ChatStartedEvent",\n        "value": {\n          "visitor_id": "10502823-16EkM3T6VNq7KMd",\n          "chat_id": "2109.10502823.Sjuj2YrBpXwei",\n          "history": [\n            {\n              "chat_index": 0,\n              "type": "ChatMessage",\n              "message": "My ID number is 847564!"\n            }\n          ]\n        }\n      }\n    ]\n  ]\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CommentRedactionsTicketCommentId = os
  .route({
    method: 'PUT',
    path: '/api/v2/comment_redactions/{ticket_comment_id}',
    tags: ['Ticket Comments'],
    summary: 'Redact Ticket Comment In Agent Workspace',
    description:
      'Redaction allows you to permanently remove words, strings, or attachments from a ticket comment.\n\nIn the `html_body` of the comment, wrap the content you want redacted in `<redact>` tags. Example:\n\n```json\n{\n  "html_body": "<div class=\\"zd-comment\\" dir=\\"auto\\">My ID number is <redact>847564</redact>!</div>",\n  "ticket_id":100\n}\n```\n\nThe characters in the redact tag will be replaced by the ▇ symbol.\n\nTo redact HTML elements such inline images, anchor tags, and links, add the `redact` tag attribute to the element as well as the `<redact>` tag to inner text, if any. Example: \n\n`<a href="http://example.com" redact><redact>some link</redact></a>`\n\nThe `redact` attribute only redacts the tag. Any inner text will be left behind if not enclosed in a `<redact>` tag.\n\nRedaction is permanent and can not be undone. Data is permanently deleted from Zendesk servers with no way to recover it.\n\nThis endpoint provides all the same functionality that the [Redact String in Comment](/api-reference/ticketing/tickets/ticket_comments/#redact-string-in-comment) endpoint provides, plus:\n\n- Redaction of comments in closed tickets\n\n- Redaction of comments in archived tickets\n\n- Redaction of formatted text (bold, italics, hyperlinks)\n\n**Limitations**:\n\n- When content is redacted from an email comment, the content is also redacted from the original email through a background job. It may take a while for the changes to be completed.\n\n- Redaction is a synchronous process. For archived tickets, only one redaction request can be processed at a time per ticket. Concurrent redaction requests on the same archived ticket will receive a 409 Conflict response with a `Retry-After` header indicating how many seconds to wait before retrying (up to 30 seconds). The lock is released immediately when the redaction completes. This limit does not apply to requests from the Zendesk UI.\n\n**Note**: We recommend using this endpoint instead of the [Redact String in Comment](/api-reference/ticketing/tickets/ticket_comments/#redact-string-in-comment) endpoint, which will eventually be deprecated.\n\n#### Allowed For\n\n- Agents\n\n[Agent Workspace](https://support.zendesk.com/hc/en-us/articles/4408821259930) must be enabled on the account. For professional accounts, deleting tickets must be enabled for agents. On Enterprise accounts, you can assign agents to a custom role with permissions to redact ticket content.\n\n#### Rate limits\n\nWhen enabled, this endpoint has a rate limit shared by all agents and tickets in an account. The burst allowance holds up to 400 requests and replenishes at 9 requests per second, up to that capacity. Requests from the Zendesk UI are exempt from this endpoint-specific limit.\n\nApplicable account API limits also apply and can reduce throughput. Account API rate-limit headers do not report this endpoint-specific allowance.\n\nRequests that exceed this limit receive a 429 Too Many Requests response. Wait for the number of seconds specified in the returned `Retry-After` header before retrying. A retry can still be rate limited.\n\n#### Request Body Properties\n\n| Name                     | Type    | Required | Description                                                                                                                                      |\n| -------------------------| ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |\n| ticket_id                | integer | true     | The ID of the ticket                                                                                                                             |\n| html_body                | string  | false    | The `html_body` of the comment containing `<redact>` tags or `redact` attributes                                           |\n| external_attachment_urls | array   | false    | Array of attachment URLs belonging to the comment to be redacted. See [`content_url` property of Attachment](/api-reference/ticketing/tickets/ticket-attachments/) |\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_comment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CountriesJson = os
  .route({
    method: 'GET',
    path: '/api/v2/countries.json',
    tags: ['Countries'],
    summary: 'List Countries and Calling Codes',
    description:
      'Returns a list of all countries with their calling codes.\n\nThis endpoint is publicly accessible and does not require authentication.\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Successful response',
  })
  .output(v.partial(v.object({ countries: v.array(CountryObjectSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CountriesIdJson = os
  .route({
    method: 'GET',
    path: '/api/v2/countries/{id}.json',
    tags: ['Countries'],
    summary: 'Show Country',
    description:
      'Returns details for a specific country by ID.\n\nThis endpoint is publicly accessible and does not require authentication.\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ country: CountryObjectSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjects = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects',
    tags: ['Custom Objects'],
    summary: 'List Custom Objects',
    description: 'Lists all undeleted custom objects for the account\n#### Allowed For\n* Agents',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      include_ui_path: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CustomObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomObjects = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_objects',
    tags: ['Custom Objects'],
    summary: 'Create Custom Object',
    description:
      'Creates an object describing all the properties required to create a custom object record\n#### Allowed For\n* Admins\n',
    successStatus: 201,
  })
  .input(CustomObjectsCreateRequestSchema)
  .output(CustomObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKey = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}',
    tags: ['Custom Objects'],
    summary: 'Show Custom Object',
    description: 'Returns an object with the specified key\n#### Allowed For\n* Agents\n',
    successDescription: 'Custom Object',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      include_permissions_metadata: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_ui_path: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CustomObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomObjectsCustomObjectKey = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_objects/{custom_object_key}',
    tags: ['Custom Objects'],
    summary: 'Delete Custom Object',
    description:
      'Permanently deletes the custom object with the specified key\n#### Allowed For\n* Admins',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ custom_object_key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2CustomObjectsCustomObjectKey = os
  .route({
    method: 'PATCH',
    path: '/api/v2/custom_objects/{custom_object_key}',
    tags: ['Custom Objects'],
    summary: 'Update Custom Object',
    description:
      'Updates an individual custom object. The updating rules are as follows:\n* Takes a `custom_object` object that specifies the properties to update\n* The `key` property cannot be updated\n#### Allowed For\n* Admins',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      custom_object: v.optional(CustomObjectUpdateInputSchema),
    }),
  )
  .output(CustomObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyAccessRules = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/access_rules',
    tags: ['Custom Object Permissions'],
    summary: 'List Access Rules',
    description:
      'Returns a list of access rules for a custom object.\nAccess rules define conditions that restrict which custom object records a role can access.\n#### Allowed For\n* Admins\n',
    successDescription: 'Access Rules',
  })
  .input(v.object({ custom_object_key: v.string() }))
  .output(AccessRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomObjectsCustomObjectKeyAccessRules = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_objects/{custom_object_key}/access_rules',
    tags: ['Custom Object Permissions'],
    summary: 'Create Access Rule',
    description:
      'Creates a new access rule for a custom object.\nAccess rules define conditions that restrict which records a role can access based on field values or relationships.\n#### Allowed For\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created Access Rule',
  })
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
                examples: ['Access rule that limits access to orders created by the current user'],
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyAccessRulesId = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/access_rules/{id}',
    tags: ['Custom Object Permissions'],
    summary: 'Show Access Rule',
    description:
      'Returns a specific access rule for a custom object.\n#### Allowed For\n* Admins \n',
    successDescription: 'Access Rule',
  })
  .input(v.object({ custom_object_key: v.string(), id: v.string() }))
  .output(AccessRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomObjectsCustomObjectKeyAccessRulesId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_objects/{custom_object_key}/access_rules/{id}',
    tags: ['Custom Object Permissions'],
    summary: 'Delete Access Rule',
    description:
      'Permanently deletes an access rule for a custom object.\n#### Allowed For\n* Admins\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ custom_object_key: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2CustomObjectsCustomObjectKeyAccessRulesId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/custom_objects/{custom_object_key}/access_rules/{id}',
    tags: ['Custom Object Permissions'],
    summary: 'Update Access Rule',
    description:
      'Updates an existing access rule for a custom object.\n#### Allowed For\n* Admins\n',
    successDescription: 'Updated Access Rule',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyAccessRulesDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/access_rules/definitions',
    tags: ['Custom Object Permissions'],
    summary: 'List Access Rule Definitions',
    description:
      'Returns the available field definitions and operators that can be used when creating access rules for a custom object.\nThis endpoint helps you understand what fields are available for filtering and what operators can be applied to each field type.\n#### Allowed For\n* Admins\n',
    successDescription: 'Access Rule Definitions',
  })
  .input(v.object({ custom_object_key: v.string() }))
  .output(AccessRuleDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyFields = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/fields',
    tags: ['Custom Object Fields'],
    summary: 'List Custom Object Fields',
    description:
      'Lists all undeleted custom fields for the specified object.\n\n#### Allowed For\n* Agents\n\n#### Pagination\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      include_standard_fields: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CustomObjectFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomObjectsCustomObjectKeyFields = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_objects/{custom_object_key}/fields',
    tags: ['Custom Object Fields'],
    summary: 'Create Custom Object Field',
    description:
      'Creates any of the following custom field types:\n\n* text (default when no "type" is specified)\n* textarea\n* checkbox\n* currency\n* date\n* integer\n* decimal\n* regexp\n* dropdown\n* lookup\n* multiselect\n* parent\n\nAdditionally, you can create a roll-up summary field by specifying an existing type (`integer`, `decimal`, or `date`) with roll-up configuration in the `properties` object. See [About roll-up summary fields](/api-reference/custom-data/custom-objects/custom_object_fields/#about-roll-up-summary-fields).\n\nTo make a text, integer, regexp, or lookup field require unique values, set `is_unique` to true in the `properties` object. See [About unique fields](/api-reference/custom-data/custom-objects/custom_object_fields/#about-unique-fields).\n\nSee [About custom field types](https://support.zendesk.com/hc/en-us/articles/4408838961562) in Zendesk help.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      custom_object_field: v.optional(CustomObjectFieldSchema),
    }),
  )
  .output(CustomObjectFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/fields/{custom_object_field_key_or_id}',
    tags: ['Custom Object Fields'],
    summary: 'Show Custom Object Field',
    description:
      'Returns a custom field for a specific object using a provided key or id of the field.\n#### Allowed For\n* Agents\n',
    successDescription: 'Custom Object Field',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      custom_object_field_key_or_id: v.string(),
      include_standard_fields: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CustomObjectFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_objects/{custom_object_key}/fields/{custom_object_field_key_or_id}',
    tags: ['Custom Object Fields'],
    summary: 'Delete Custom Object Field',
    description:
      "Deletes a field with the specified key. Note: You can't delete standard fields.\n#### Allowed For\n* Admins",
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ custom_object_key: v.string(), custom_object_field_key_or_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2CustomObjectsCustomObjectKeyFieldsCustomObjectFieldKeyOrId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/custom_objects/{custom_object_key}/fields/{custom_object_field_key_or_id}',
    tags: ['Custom Object Fields'],
    summary: 'Update Custom Object Field',
    description:
      'Updates individual custom object fields. The updating rules are as follows:\n* Takes a `custom_object_field` object that specifies the properties to update.\n* The `key` property cannot be updated.\n* If updating a standard field, only the `title`, `description`, and `properties` attributes can be updated.\n* Standard name field is always required. Therefore, the `required` property for standard name field isn\'t editable.\n* The `properties` parameter is comprised of four parts and can\'t be changed if any records exist for the object.\n    * `autoincrement_enabled`: A Boolean that enables and disables autonumbering. Must be false if is_unique is true.\n    * `autoincrement_prefix`: A string value that is used as a prefix to the autogenerated numbers. It can\'t exceed 30 characters.\n    * `autoincrement_padding`: An integer specifying the starting number of digits in the autogenerated numbers. This value may be between 0-9. However, if you create records in excess of of these digits, additional digits are added as necessary.\n    * `autoincrement_next_sequence`: An integer that will be used as the next number in the autonumbering sequence. It can\'t be negative or less than the current autonumbering value.\n    * `is_unique`: A Boolean that enforces uniqueness for manually entered record names. When true, custom object record names must be unique. Must be false if autoincrement_enabled is true.\n* For text, integer, regexp, and lookup fields, `properties` can include `is_unique`, a Boolean that requires each record to have a different value in the field. Unlike the name field\'s properties, it can be changed when records exist: it can be turned on only if no record has a value for the field, and it can always be turned off. See [About unique fields](#about-unique-fields).\n\n#### Updating drop-down field options\n\nYou can also use the update endpoint to add, update, or remove options in a drop-down custom field. Updating field options for multi-select fields works exactly the same as drop-down field options.\n\n**Important**: Unless you want to remove some options, you must specify all existing options in any update request. Omitting an option removes it from the drop-down field, which removes its values from any tickets or macros.\n\nUse the `custom_field_options` attribute to update the options. The attribute consists of an array of option objects, with each object consisting of an `id`, `name`, and `value` property. The name and value properties correspond to the "Title" and "Tag" text boxes in the admin interface respectively. For new drop-down options, specify `"id":"null"`. Example request body:\n\n```json\n{"custom_object_field": {\n    "custom_field_options": [\n      {"id": "null", "name": "Apple Pie", "value": "apple"},\n      {"id": "null", "name": "Pecan Pie", "value": "pecan"}\n    ]\n  }\n}\n```\n\n#### Example Request\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/custom_objects/{custom_object_key}/fields/{custom_object_field_key_or_id}\n  -d \'{"ticket_field": {"custom_field_options": [{"name": "Apple Pie", "value": "apple"}, {"name": "Pecan Pie", "value": "pecan"}]}}\' \\\n  -H "Content-Type: application/json" -X PUT \\\n  -v -H "Authorization: Bearer {access_token}"\n```\n#### Allowed For\n* Admins',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      custom_object_field_key_or_id: v.string(),
      custom_object_field: v.optional(CustomObjectFieldUpdateInputSchema),
    }),
  )
  .output(CustomObjectFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CustomObjectsCustomObjectKeyFieldsReorder = os
  .route({
    method: 'PUT',
    path: '/api/v2/custom_objects/{custom_object_key}/fields/reorder',
    tags: ['Custom Object Fields'],
    summary: 'Reorder Custom Fields of an Object',
    description:
      'Sets a preferred order of custom fields for a specific object by providing field ids in the desired order.\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Reordered',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomObjectsCustomObjectKeyJobs = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_objects/{custom_object_key}/jobs',
    tags: ['Custom Object Records'],
    summary: 'Custom Object Record Bulk Jobs',
    description:
      'Queues a background job to perform bulk actions on up to 100 custom object records per single request.\nTakes a `job` object with the following nested fields:\n* `action`, one of:\n    * `"create"`\n    * `"delete"`\n    * `"delete_by_external_id"`\n    * `"delete_by_unique_field"`\n    * `"create_or_update_by_external_id"`\n    * `"create_or_update_by_name"`\n    * `"create_or_update_by_unique_field"`\n    * `"update"`\n* `items`\n    * For a `"create"` action, an array of JSON objects representing the custom object records being created\n    * For a `"delete"` action, an array of strings representing Zendesk record ids\n    * For a `"delete_by_external_id"` action, an array of strings representing external ids\n    * For a `"delete_by_unique_field"` action, an array of strings representing values of the unique field named in `unique_field_key`\n    * For a `"create_or_update_by_external_id"` action, an array of JSON objects representing the custom object records being created or updated by external id\n    * For a `"create_or_update_by_name"` action, an array of JSON objects representing the custom object records being created or updated by name. The `is_unique` property on the custom object\'s name field must be enabled.\n    * For a `"create_or_update_by_unique_field"` action, an array of JSON objects representing the custom object records being created or updated by the unique field named in `unique_field_key`. Each object must include that field\'s value in `custom_object_fields`.\n    * For an `"update"` action, an array of JSON objects representing the custom object records being updated\n* `unique_field_key`, required for the `"create_or_update_by_unique_field"` and `"delete_by_unique_field"` actions: the key of the custom object field that identifies the records. The field\'s `is_unique` property must be enabled. Use the `*_by_name` actions to identify records by name.\n\nNote: If autonumbering is selected for the custom object\'s name field, record names aren\'t allowed in the request body because they are generated automatically. If uniqueness is enabled, the record names must be unique.\n\n#### Identifying records by a unique field\nReturns a `400 Bad Request` with the error `InvalidUniqueFieldKey` if `unique_field_key` is missing or isn\'t the key of a unique field on the custom object.\n\nIn the job status `results`, each item of a `"delete_by_unique_field"` job reports the `unique_field_key` and `value` from the request, along with its `index` and `status` (for example, `"Deleted"`). An item that matches no record fails with "Record not found". Each item in a `"create_or_update_by_unique_field"` job reports the record\'s `id`, its `index` and `status`. An item without a value for the unique field fails with "Unique field value cannot be blank". If the field\'s uniqueness is turned off before the job runs, its items fail with "Uniqueness must be enabled on the field to identify records by it".\n\n#### Allowed For\n* Agents\n\n#### Response ###\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job\'s completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyLimitsFieldLimit = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/limits/field_limit',
    tags: ['Custom Object Fields'],
    summary: 'Custom Object Fields Limit',
    description:
      "List the current count and the limit for a custom object's fields\n#### Allowed For\n* Agents",
    successDescription: 'Success response',
  })
  .input(v.object({ custom_object_key: v.string() }))
  .output(CustomObjectLimitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyPermissionPolicies = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/permission_policies',
    tags: ['Custom Object Permissions'],
    summary: 'List Permission Policies',
    description:
      "Returns a list of permission policies for a custom object.\nPermission policies define what actions (create, read, update, delete) different roles can perform on custom object records.\nThe list also includes an `anonymous` policy that controls whether unauthenticated users can read the object's records. See [Anonymous Access](/api-reference/custom-data/custom-objects/custom_object_permissions/#anonymous-access).\n#### Allowed For\n* Admins\n",
    successDescription: 'Permission Policies',
  })
  .input(v.object({ custom_object_key: v.string() }))
  .output(PermissionPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/permission_policies/{id}',
    tags: ['Custom Object Permissions'],
    summary: 'Show Permission Policy',
    description:
      'Returns a permission policy for a specific role on a custom object.\nThe policy ID can be:\n- `custom-role-{custom_role_id}` for custom roles\n- `end-user` for the end user system role\n- `anonymous` for unauthenticated users. See [Anonymous Access](/api-reference/custom-data/custom-objects/custom_object_permissions/#anonymous-access).\n#### Allowed For\n* Admins\n',
    successDescription: 'Permission Policy',
  })
  .input(v.object({ custom_object_key: v.string(), id: v.string() }))
  .output(PermissionPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2CustomObjectsCustomObjectKeyPermissionPoliciesId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/custom_objects/{custom_object_key}/permission_policies/{id}',
    tags: ['Custom Object Permissions'],
    summary: 'Update Permission Policy',
    description:
      "Updates a permission policy for a specific role on a custom object.\nDefine what actions (create, read, update, delete) the role can perform and optionally specify access rules.\n\nFor the `anonymous` policy, only the `read` scope can be set: `records.read.allowed` turns anonymous read access on or off, and `rule_id` has no effect. Allowing a write scope returns `400 Bad Request`. See [Anonymous Access](/api-reference/custom-data/custom-objects/custom_object_permissions/#anonymous-access).\n\nWhile anonymous reads are allowed, every role has object-level read access, but read access rules still limit the records that each role, and anonymous users through the `end-user` policy, can read. A request that changes the `read` scope of any other policy returns `422 Unprocessable Entity`.\n\nWhile anonymous reads are allowed, allowing a write scope on a policy other than `anonymous` also grants that policy full read access if its `read` scope doesn't allow it. A full write scope replaces a rule-scoped read with full read. The read access stays if you later remove the write scopes or turn off anonymous access.\n\n#### Allowed For\n* Admins\n",
    successDescription: 'Updated Permission Policy',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyRecords = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/records',
    tags: ['Custom Object Records'],
    summary: 'List Custom Object Records',
    description:
      'Lists all undeleted custom object records for the specified object.\n\nIf the object has a parent field with `cascade_permissions_enabled`, non-admin agents receive a `403 Forbidden` response. Use the [Filtered Search endpoint](#filtered-search-of-custom-object-records) with a filter on the parent field instead.\n\n #### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      'filter[ids]': v.optional(v.string()),
      'filter[external_ids]': v.optional(v.string()),
      sort: v.optional(v.string()),
      'page[before]': v.optional(v.string()),
      'page[after]': v.optional(v.string()),
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CustomObjectRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomObjectsCustomObjectKeyRecords = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_objects/{custom_object_key}/records',
    tags: ['Custom Object Records'],
    summary: 'Create Custom Object Record',
    description:
      'Creates a custom object record according to all the properties described by a custom object definition. If `autoincrement_enabled` is true, record names aren\'t allowed in the request body because they are generated automatically. If `is_unique` is true, record names must be unique.\n\nIf the custom object has a parent relationship field, the parent field is required and must reference a valid parent record. Set the value in `custom_object_fields` using the parent record\'s id, external id (`"external_id:value"`), or name (`"name:value"`).\n#### Allowed For\n* Agents\n',
    successStatus: 201,
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      custom_object_record: v.optional(CustomObjectRecordSchema),
    }),
  )
  .output(CustomObjectRecordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomObjectsCustomObjectKeyRecords = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_objects/{custom_object_key}/records',
    tags: ['Custom Object Records'],
    summary: 'Delete Custom Object Record by External Id Or Name',
    description:
      "Deletes a record with the specified external id, name, or unique field value. Specify only one identifier per request.\n\n* The `is_unique` property on the custom object's name field must be enabled in order to delete by name.\n* To delete by a unique field, send the field's key as the query parameter, for example `?vin=1HGCM82633A004352`. The field's `is_unique` property must be enabled.\n\nIf the record is a parent in a parent-child relationship, all associated child records are also deleted asynchronously via a background job.\n#### Allowed For\n* Agents\n",
    successStatus: 204,
    successDescription: 'No content response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2CustomObjectsCustomObjectKeyRecords = os
  .route({
    method: 'PATCH',
    path: '/api/v2/custom_objects/{custom_object_key}/records',
    tags: ['Custom Object Records'],
    summary: 'Create or Update Custom Object Record',
    description:
      "Creates or updates a custom object record based on the provided external id, name, or unique field value. If a record exists for the given identifier, the endpoint updates it. Only the specified attributes are updated. Otherwise, the endpoint creates a new record with the provided identifier and other attributes. Specify only one identifier per request.\n\n* The `is_unique` property on the custom object's name field must be enabled in order to update or create by name.\n* To update or create by a unique field, send the field's key as the query parameter, for example `?vin=1HGCM82633A004352`. The field's `is_unique` property must be enabled. A new record is created with that value in the field.\n#### Allowed For\n* Agents\n",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/records/{custom_object_record_id}',
    tags: ['Custom Object Records'],
    summary: 'Show Custom Object Record',
    description:
      'Returns a custom record for a specific object using a provided id.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)\n',
    successDescription: 'Custom Object Record',
  })
  .input(v.object({ custom_object_key: v.string(), custom_object_record_id: v.string() }))
  .output(CustomObjectRecordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_objects/{custom_object_key}/records/{custom_object_record_id}',
    tags: ['Custom Object Records'],
    summary: 'Delete Custom Object Record',
    description:
      'Deletes a record with the specified id.\n\nIf the record is a parent in a parent-child relationship, all associated child records are also deleted asynchronously via a background job. Child records are soft-deleted first and then permanently deleted after a 30-day retention period. The delete request returns immediately; the cascade deletion happens in the background.\n\n#### Allowed For\n* Agents',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ custom_object_key: v.string(), custom_object_record_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2CustomObjectsCustomObjectKeyRecordsCustomObjectRecordId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/custom_objects/{custom_object_key}/records/{custom_object_record_id}',
    tags: ['Custom Object Records'],
    summary: 'Update Custom Object Record',
    description:
      'Updates an individual custom object record. The updating rules are as follows:\n* Takes a `custom_object_record` object that specifies the properties to update\n* The custom object fields should be nested inside a `custom_object_fields` object\n#### Allowed For\n* Agents',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/records/{record_id}/attachments',
    tags: ['Custom Object Record Attachments'],
    summary: 'List Custom Object Record Attachments',
    description:
      'Lists all attachments associated with a custom object record.\n\n#### Allowed For\n* Agents\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
    successDescription: 'Success response',
  })
  .input(v.object({ custom_object_key: v.string(), record_id: v.string() }))
  .output(CustomObjectRecordAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachments = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_objects/{custom_object_key}/records/{record_id}/attachments',
    tags: ['Custom Object Record Attachments'],
    summary: 'Create Custom Object Record Attachment',
    description:
      'Creates a new attachment associated with a custom object record. The custom object must have the "allows_attachments" setting enabled.\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Success',
  })
  .input(v.object({ custom_object_key: v.string(), record_id: v.string() }))
  .output(CustomObjectRecordAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId = os
  .route({
    method: 'PUT',
    path: '/api/v2/custom_objects/{custom_object_key}/records/{record_id}/attachments/{id}',
    tags: ['Custom Object Record Attachments'],
    summary: 'Update Custom Object Record Attachment for Malware',
    description:
      'Updates malware access settings for the specified attachment. This is typically used to allow access to attachments that were flagged as containing malware.\n\n#### Allowed For\n* Admins\n',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_objects/{custom_object_key}/records/{record_id}/attachments/{id}',
    tags: ['Custom Object Record Attachments'],
    summary: 'Delete Custom Object Record Attachment',
    description:
      'Deletes the specified attachment associated with a custom object record.\n\n#### Allowed For\n* Agents\n',
    successStatus: 204,
    successDescription: 'No Content - attachment successfully deleted',
  })
  .input(v.object({ custom_object_key: v.string(), record_id: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyRecordsRecordIdAttachmentsIdDownload = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/records/{record_id}/attachments/{id}/download',
    tags: ['Custom Object Record Attachments'],
    summary: 'Download Custom Object Record Attachment',
    description:
      "Downloads the specified attachment content. Returns a redirect to the attachment's content URL.\nAccess to malicious attachments is controlled by the `malware_access_override` setting.\n\n#### Allowed For\n* Agents\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)\n",
    successDescription: 'Successful download of attachment content',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      record_id: v.string(),
      id: v.string(),
      inline: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyRecordsAutocomplete = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/records/autocomplete',
    tags: ['Custom Object Records'],
    summary: 'Autocomplete Custom Object Record Search',
    description:
      'Retrieves an array of custom object records that have a field value that matches the value specified in the `name` parameter.\n\nIf the object has a parent field with `cascade_permissions_enabled`, the request must be made in the context of a cascade parent field using the `field_id` and `source` parameters.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the first 10,000 records sorted by relevancy with page limits.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      name: v.optional(v.string()),
      'page[before]': v.optional(v.string()),
      'page[after]': v.optional(v.string()),
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      field_id: v.optional(v.string()),
      source: v.optional(v.string()),
      'filter[dynamic_values]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          v.metadata({ examples: [{ ticket_brand_id: 456, ticket_fields_123: 123 }] }),
        ),
      ),
      requester_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      assignee_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      organization_id: v.optional(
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
  .output(CustomObjectRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyRecordsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/records/count',
    tags: ['Custom Object Records'],
    summary: 'Count Custom Object Records',
    description:
      'Returns a total count of records for a specific custom object as well as the time the count was refreshed.\n\nIf the object has a parent field with `cascade_permissions_enabled`, non-admin agents receive a `403 Forbidden` response. Use the [Filtered Search endpoint](/api-reference/custom-data/custom-objects/custom_object_records/#filtered-search-of-custom-object-records) with a filter on the parent field instead.\n\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyRecordsSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/records/search',
    tags: ['Custom Object Records'],
    summary: 'Search Custom Object Records',
    description:
      'Returns an array of custom object records where the search query matches the values in Text Fields, Multi Line Text fields, and RegExp fields. To find records in other fields, use the [Filtered Search API](/api-reference/custom-data/custom-objects/custom_object_records/#filtered-search-of-custom-object-records) endpoint.\n\nIf the object has a parent field with `cascade_permissions_enabled`, non-admin agents receive a `403 Forbidden` response. Use the [Filtered Search endpoint](/api-reference/custom-data/custom-objects/custom_object_records/#filtered-search-of-custom-object-records) with a filter on the parent field instead.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the records sorted by relevancy with page limits. Without a `sort` parameter, only the first 10,000 records are returned. With a `sort` parameter, all records are returned.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      query: v.optional(v.string()),
      sort: v.optional(v.string()),
      'page[before]': v.optional(v.string()),
      'page[after]': v.optional(v.string()),
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CustomObjectRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomObjectsCustomObjectKeyRecordsSearch = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_objects/{custom_object_key}/records/search',
    tags: ['Custom Object Records'],
    summary: 'Filtered Search of Custom Object Records',
    description:
      'Returns an array of custom object records that meet the search and filter criteria. For simple searches limited to only text fields and no complex logic, use the [Search Custom Object Records API](/api-reference/custom-data/custom-objects/custom_object_records/#search-custom-object-records) endpoint.\n\nIf the object has a parent field with `cascade_permissions_enabled`, non-admin agents must include a filter on the parent field (for example, `"custom_object_fields.parent_field_key": { "$eq": "parent_record_id" }`). Requests without a parent filter return `403 Forbidden`.\n\nFilters can contain either an individual [comparison object](#comparison-object) or an array of filter expressions within logical namespaces. Filter expressions can themselves be either comparison objects or `$and` / `$or` groups, so logical operators can be nested to build complex Boolean queries.\n\nA filter is a JSON object that has the following properties:\n\n| Name      | Type   | Required | Description\n| --------- | ------ | -------- | -----------\n| ATTRIBUTE | object | no       | A [comparison object](#comparison-object) specifying an attribute value condition to be met for records to match.<br/><br/>Examples are marked below.\n| $and      | array  | no       | Array of filter expressions combined with logical AND. Each element may be a comparison object or a nested `$and` / `$or` group.\n| $or       | array  | no       | Array of filter expressions combined with logical OR. Each element may be a comparison object or a nested `$and` / `$or` group.\n\nLimits for nested `$and` / `$or` groups:\n\n* Maximum nesting depth: `5` (outermost `$and` / `$or` counts as level 1). Exceeding it returns `422 Invalid Condition`.\n* Attribute keys cannot share a level with `$and` / `$or` once the payload contains any `$and` / `$or` nested inside another `$and` / `$or`. The request returns `422 Invalid Condition`; wrap the attribute inside the group instead.\n\n##### Examples\n\n```js\n{\n  "filter": {\n    "custom_object_fields.field_key": { "$eq": "value" } // ATTRIBUTE\n  }\n}\n```\n\n```js\n{\n  "filter": {\n    "$or": [\n      { "custom_object_fields.field_key": { "$eq": "value" } }, // ATTRIBUTE\n      { "external_id": { "$eq": "Record123" } } // ATTRIBUTE\n    ]\n  }\n}\n```\n\n```js\n// Nested $and / $or\n{\n  "filter": {\n    "$and": [\n      { "custom_object_fields.contract_term_months": { "$gt": 5 } },\n      {\n        "$or": [\n          { "custom_object_fields.status": { "$eq": "active" } },\n          { "custom_object_fields.status": { "$eq": "pending" } }\n        ]\n      }\n    ]\n  }\n}\n```\n\n#### Comparison Object\n\nA comparison object defines a condition a record must meet to be considered a match. The condition is based on an attribute value or object type.\n\nA comparison object is a JSON object that has the following properties:\n\n| Name      | Type          | Required | Description\n| --------- | ------------- | -------- | -----------\n| FIELD_KEY | string        | yes      | When filtering on a custom field, they must be namedspaced with `custom_object_fields.`. ex. `custom_object_fields.field_key`<br/><br/>When filtering on a standard field, no namespace is required. The following fields are considered standard: `created_at`, `updated_at`, `created_by_user`, `updated_by_user`, `name`, `external_id`\n| OPERATOR  | string        | yes      | [Supported operators](/documentation/custom-data/v2/searching-custom-object-records/) vary by the value\'s data type\n| VALUE     | string, array | yes      | The value you\'re filtering for\n\n* Date values should be in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the records sorted by relevancy with page limits. Without a `sort` parameter, only the first 10,000 records are returned. With a `sort` parameter, all records are returned.\n\n#### Allowed For\n\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      query: v.optional(v.string()),
      sort: v.optional(v.string()),
      'page[before]': v.optional(v.string()),
      'page[after]': v.optional(v.string()),
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CustomObjectRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyRecordsShowByUniqueIdentifier = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/records/show_by_unique_identifier',
    tags: ['Custom Object Records'],
    summary: 'Show Custom Object Record by Unique Identifier',
    description:
      "Returns a custom object record identified by its external id, its name, or the value of one of the custom object's unique fields. Send exactly one identifier per request.\n\n* To identify the record by name, the `is_unique` property on the custom object's name field must be enabled.\n* To identify the record by a unique field, send the field's key as the query parameter, for example `?vin=1HGCM82633A004352`. The field's `is_unique` property must be enabled. For a unique lookup field, the value is the id of the record the field references.\n\nReturns a `400 Bad Request` if more than one identifier is sent, if `name` is sent and the name field isn't unique, or if no identifier is sent. A parameter that isn't the key of a unique field doesn't count as an identifier. Returns a `404 Not Found` if no record matches.\n#### Allowed For\n* Agents\n* End users (when an admin [configures](https://support.zendesk.com/hc/en-us/articles/6034260247066) the custom object to be accessible to end users)\n* Anonymous users (when an admin [allows anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access) for the custom object)\n",
    successDescription: 'Custom Object Record',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier = os
  .route({
    method: 'PUT',
    path: '/api/v2/custom_objects/{custom_object_key}/records/update_by_unique_identifier',
    tags: ['Custom Object Records'],
    summary: 'Update Custom Object Record by Unique Identifier (PUT)',
    description:
      'Same as [Update Custom Object Record by Unique Identifier](#update-custom-object-record-by-unique-identifier), using PUT.\n#### Allowed For\n* Agents',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2CustomObjectsCustomObjectKeyRecordsUpdateByUniqueIdentifier = os
  .route({
    method: 'PATCH',
    path: '/api/v2/custom_objects/{custom_object_key}/records/update_by_unique_identifier',
    tags: ['Custom Object Records'],
    summary: 'Update Custom Object Record by Unique Identifier',
    description:
      "Updates a custom object record identified by its external id, its name, or the value of one of the custom object's unique fields. Unlike [Create or Update Custom Object Record](#create-or-update-custom-object-record), it never creates a record. Send exactly one identifier per request.\n\n* To identify the record by name, the `is_unique` property on the custom object's name field must be enabled.\n* To identify the record by a unique field, send the field's key as the query parameter, for example `?vin=1HGCM82633A004352`. The field's `is_unique` property must be enabled. For a unique lookup field, the value is the id of the record the field references.\n\nThe update rules are the same as for [Update Custom Object Record](#update-custom-object-record):\n* Send a `custom_object_record` object that specifies the properties to update\n* Nest the custom object fields inside a `custom_object_fields` object\n\nReturns a `400 Bad Request` if more than one identifier is sent, if `name` is sent and the name field isn't unique, or if no identifier is sent. A parameter that isn't the key of a unique field doesn't count as an identifier. Returns a `404 Not Found` if no record matches.\n#### Allowed For\n* Agents",
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyTriggers = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers',
    tags: ['Object Triggers'],
    summary: 'List Object Triggers',
    description:
      'Lists all triggers for the specified custom object.\n\n#### Allowed For \n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
    }),
  )
  .output(ObjectTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomObjectsCustomObjectKeyTriggers = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers',
    tags: ['Object Triggers'],
    summary: 'Create Object Trigger',
    description:
      'Creates a new object trigger for a specified object.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({ custom_object_key: v.string(), trigger: v.optional(ObjectTriggerObjectSchema) }),
  )
  .output(ObjectTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyTriggersTriggerId = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers/{trigger_id}',
    tags: ['Object Triggers'],
    summary: 'Show Object Trigger',
    description: 'Returns details of a specific object trigger.\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      trigger_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ObjectTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CustomObjectsCustomObjectKeyTriggersTriggerId = os
  .route({
    method: 'PUT',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers/{trigger_id}',
    tags: ['Object Triggers'],
    summary: 'Update Object Trigger',
    description:
      'Updates a specified object trigger.\n\n**Note**: Updating a condition or action updates both the conditions and actions arrays,\nclearing all existing values of both arrays. Include all your conditions\nand actions when updating any condition or action.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      trigger_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      trigger: v.optional(ObjectTriggerUpdateObjectSchema),
    }),
  )
  .output(ObjectTriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomObjectsCustomObjectKeyTriggersTriggerId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers/{trigger_id}',
    tags: ['Object Triggers'],
    summary: 'Delete Object Trigger',
    description:
      'Deletes a specified object trigger.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      trigger_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyTriggersActive = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers/active',
    tags: ['Object Triggers'],
    summary: 'List Active Object Triggers',
    description:
      'Lists all active object triggers.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
    }),
  )
  .output(ObjectTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyTriggersDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers/definitions',
    tags: ['Object Triggers'],
    summary: 'List Object Trigger Action and Condition Definitions',
    description:
      'Lists the conditions and actions of all triggers for the specified custom object.\n\n#### Allowed For \n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ custom_object_key: v.string() }))
  .output(ObjectTriggerDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomObjectsCustomObjectKeyTriggersDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers/destroy_many',
    tags: ['Object Triggers'],
    summary: 'Delete Many Object Triggers',
    description:
      'Deletes the object triggers corresponding to the provided comma-separated list of ids. \n\n**Note**: You can only bulk-delete triggers associated with one object at a time, specified by the `custom_object_key` in the request.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n\n#### Request Parameters\n\nThe DELETE request takes an `ids` object that lists the\nobject triggers to delete. All of the specified object trigger `ids` must be associated with a single object.\n\n| Name | Description\n| ---- | -----------\n| ids  | The ids of the triggers to delete\n\n#### Example request\n\n```js\n{\n  "ids": "25,23,27,22"\n}\n```\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ custom_object_key: v.string(), ids: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsCustomObjectKeyTriggersSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers/search',
    tags: ['Object Triggers'],
    summary: 'Search Object Triggers',
    description:
      'Returns a list of object triggers that meet your filter or search criteria.\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n\n#### Filter\n\nUse the `filter` query parameter to filter an object trigger search by one or more attributes. For example, the following `filter` argument filters object triggers by the `title` attribute:\n\n```json\n{\n  "json": {\n    "title": "test"\n  }\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      query: v.optional(v.string()),
      filter: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort: v.optional(v.string()),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .output(ObjectTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CustomObjectsCustomObjectKeyTriggersUpdateMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/custom_objects/{custom_object_key}/triggers/update_many',
    tags: ['Object Triggers'],
    summary: 'Update Many Object Triggers',
    description:
      'Updates the position or the active status of multiple object triggers. Any additional properties are ignored.\n\n**Note**: You can only bulk-update triggers associated with one object at a time, specified by the `custom_object_key` in the request.\n\n#### Allowed For\n\n* Administrators\n* Agents in custom roles with the `manage_triggers` permission (Enterprise only)\n\n#### Request Parameters\n\nThe PUT request expects a `triggers` object that lists the object triggers to update. All of the specified object trigger `ids` must be associated with a single object.\n\nYou can specify the following properties for each object trigger you\'re updating:\n\n| Name        | Mandatory | Description\n| --------    | --------- | -----------\n| id          | yes       | The ID of the object trigger to update\n| position    | no        | The new position of the object trigger\n| active      | no        | The active status of the object trigger (true or false)\n\n#### Example Request\n\n```js\n{\n  "triggers": [\n    {"id": 25, "position": 3},\n    {"id": 23, "active": true},\n    {"id": 27, "position": 9, "active": false},\n    {"id": 22, "position": 7}\n  ]\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      triggers: v.optional(v.array(ObjectTriggerBulkUpdateItemSchema)),
    }),
  )
  .output(ObjectTriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsLimitsObjectLimit = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/limits/object_limit',
    tags: ['Custom Objects'],
    summary: 'Custom Objects Limit',
    description:
      'List the current count and the limit for custom objects\n#### Allowed For\n* Admins',
    successDescription: 'Success response',
  })
  .output(CustomObjectLimitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomObjectsLimitsRecordLimit = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_objects/limits/record_limit',
    tags: ['Custom Object Records'],
    summary: 'Custom Object Records Limit',
    description:
      'List the current count and the limit for custom object records\n#### Allowed For\n* Agents',
    successDescription: 'Success response',
  })
  .output(CustomObjectLimitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomRoles = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_roles',
    tags: ['Custom Roles'],
    summary: 'List Custom Roles',
    description:
      '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(CustomRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomRoles = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_roles',
    tags: ['Custom Roles'],
    summary: 'Create Custom Role',
    description:
      '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed for\n\n* Administrators\n* Agents with the `manage_roles` permission\n',
    successDescription: 'Created response',
  })
  .output(CustomRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomRolesCustomRoleId = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_roles/{custom_role_id}',
    tags: ['Custom Roles'],
    summary: 'Show Custom Role',
    description:
      '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed for\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_role_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(CustomRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CustomRolesCustomRoleId = os
  .route({
    method: 'PUT',
    path: '/api/v2/custom_roles/{custom_role_id}',
    tags: ['Custom Roles'],
    summary: 'Update Custom Role',
    description:
      '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed for\n\n* Administrators\nAgents with the `manage_roles` permission\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_role_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(CustomRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomRolesCustomRoleId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_roles/{custom_role_id}',
    tags: ['Custom Roles'],
    summary: 'Delete Custom Role',
    description:
      '#### Availability\n\n* Accounts on the Enterprise plan or above\n\n#### Allowed for\n\n* Administrators\n* Agents with the `manage_roles` permission\n',
    successStatus: 204,
    successDescription: 'No Contetnt response',
  })
  .input(
    v.object({
      custom_role_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CustomStatusDefault = os
  .route({
    method: 'PUT',
    path: '/api/v2/custom_status/default',
    tags: ['Custom Ticket Statuses'],
    summary: 'Bulk Update Default Custom Ticket Status',
    description:
      'Updates the default values for many custom ticket statuses at once.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Updated',
  })
  .input(BulkUpdateDefaultCustomStatusRequestSchema)
  .output(BulkUpdateDefaultCustomStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomStatuses = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_statuses',
    tags: ['Custom Ticket Statuses'],
    summary: 'List Custom Ticket Statuses',
    description:
      'Lists all undeleted custom ticket statuses for the account. No pagination is provided.\n\n#### Allowed For\n\n* End Users\n',
    successDescription: 'List custom ticket statuses',
  })
  .input(
    v.object({
      status_categories: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      default: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CustomStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomStatuses = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_statuses',
    tags: ['Custom Ticket Statuses'],
    summary: 'Create Custom Ticket Status',
    description:
      'Takes a `custom_status` object that specifies the custom ticket status properties to create.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
  })
  .input(CustomStatusCreateRequestSchema)
  .output(CustomStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomStatusesCustomStatusId = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_statuses/{custom_status_id}',
    tags: ['Custom Ticket Statuses'],
    summary: 'Show Custom Ticket Status',
    description: 'Returns the custom ticket status object.\n\n#### Allowed For\n\n* End Users\n',
    successDescription: 'Custom Status',
  })
  .input(
    v.object({
      custom_status_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(CustomStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2CustomStatusesCustomStatusId = os
  .route({
    method: 'PUT',
    path: '/api/v2/custom_statuses/{custom_status_id}',
    tags: ['Custom Ticket Statuses'],
    summary: 'Update Custom Ticket Status',
    description:
      'Takes a `custom_status` object that specifies the properties to update.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Updated',
  })
  .input(
    v.object({
      custom_status_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      custom_status: v.optional(CustomStatusUpdateInputSchema),
    }),
  )
  .output(CustomStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2CustomStatusesCustomStatusId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/custom_statuses/{custom_status_id}',
    tags: ['Custom Ticket Statuses'],
    summary: 'Delete Custom Ticket Status',
    description:
      'Deletes the custom ticket status. The status must first be unassigned\nfrom all active (non-closed) tickets before it can be deleted.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 204,
  })
  .input(
    v.object({
      custom_status_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2CustomStatusesCustomStatusIdTicketFormStatuses = os
  .route({
    method: 'POST',
    path: '/api/v2/custom_statuses/{custom_status_id}/ticket_form_statuses',
    tags: ['Custom Ticket Statuses', 'Ticket Form Statuses'],
    summary: 'Create Ticket Form Statuses for a Custom Status',
    description:
      'Creates one or many tickets form status associations for a custom status.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_status_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2CustomStatusesShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/custom_statuses/show_many',
    tags: ['Custom Ticket Statuses'],
    summary: 'Show Many Custom Ticket Statuses',
    description:
      'Returns the undeleted custom ticket statuses specified by a comma-separated list of ids.\nUp to 100 ids are accepted. If `ids` is not provided, all undeleted custom ticket statuses for the account are returned.\n\nThe response payload matches the [List Custom Ticket Statuses](#list-custom-ticket-statuses) response format.\n\n#### Allowed For\n\n* End Users\n',
    successDescription: 'Custom ticket statuses',
  })
  .input(v.object({ ids: v.optional(v.string()) }))
  .output(CustomStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DeletedTickets = os
  .route({
    method: 'GET',
    path: '/api/v2/deleted_tickets',
    tags: ['Tickets'],
    summary: 'List Deleted Tickets',
    description:
      'Returns a maximum of 100 deleted tickets per page. See [Pagination](/api-reference/introduction/pagination/).\n\nThe results includes all deleted (and not yet archived) tickets that\nhave not yet been [scrubbed](https://support.zendesk.com/hc/en-us/articles/4408845703194#topic_fv5_w51_sdb) in the past 30 days. Archived tickets are\nnot included in the results. See [About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050)\nin the Support Help Center.\n\nThe tickets are ordered chronologically by created date, from oldest to newest.\nThe first ticket listed may not be the oldest ticket in your\naccount due to [ticket archiving](https://support.zendesk.com/hc/en-us/articles/4408887617050).\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n\n#### Rate Limit\n\nYou can make 10 requests every 1 minute using this endpoint.\nWhen making requests beyond page 100, you can make 5 requests every 1 minute. These rate limits apply to both API calls and actions performed in the Admin Center.\nThe rate limiting mechanism behaves as described in\n[Monitoring your request activity](/api-reference/ticketing/account-configuration/usage_limits/#monitoring-your-request-activity) in the API introduction.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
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
      support_type_scope: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(ListDeletedTicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2DeletedTicketsTicketId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/deleted_tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Delete Ticket Permanently',
    description:
      "Permanently deletes a soft-deleted ticket. See [Soft delete](https://support.zendesk.com/hc/en-us/articles/4408834005530#topic_zrm_wbj_1db)\nin the Zendesk GDPR docs. To soft delete a ticket, use the [Delete Ticket](#delete-ticket) endpoint.\n\nThis endpoint enqueues a ticket deletion job and returns a payload with the jobs status.\n\nIf the job succeeds, the ticket is permanently deleted. This operation can't be undone.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work.\nUse the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion.\n\n#### Allowed For\n\n* Agents",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2DeletedTicketsTicketIdRestore = os
  .route({
    method: 'PUT',
    path: '/api/v2/deleted_tickets/{ticket_id}/restore',
    tags: ['Tickets'],
    summary: 'Restore a Previously Deleted Ticket',
    description: '#### Allowed For\n\n* Agents',
    successDescription: 'Empty response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2DeletedTicketsDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/deleted_tickets/destroy_many',
    tags: ['Tickets'],
    summary: 'Delete Multiple Tickets Permanently',
    description:
      "Permanently deletes up to 100 soft-deleted tickets. See [Soft delete](https://support.zendesk.com/hc/en-us/articles/4408834005530#topic_zrm_wbj_1db)\nin the Zendesk GDPR docs. To soft delete tickets, use the [Bulk Delete Tickets](#bulk-delete-tickets) endpoint.\n\nThis endpoint accepts a comma-separated list of up to 100 ticket ids. It enqueues\na ticket deletion job and returns a payload with the jobs status.\n\nIf one ticket fails to be deleted, the endpoint still attempts to delete the others. If the job succeeds,\nthe tickets that were successfully deleted are permanently deleted. This operation can't be undone.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents",
    successDescription: 'Successful response',
  })
  .input(v.object({ ids: v.string() }))
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2DeletedTicketsRestoreMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/deleted_tickets/restore_many',
    tags: ['Tickets'],
    summary: 'Restore Previously Deleted Tickets in Bulk',
    description: '#### Allowed For\n\n* Agents',
    successDescription: 'Empty response',
  })
  .input(v.object({ ids: v.string() }))
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DeletedUsers = os
  .route({
    method: 'GET',
    path: '/api/v2/deleted_users',
    tags: ['Users'],
    summary: 'List Deleted Users',
    description:
      'Returns deleted users, including permanently deleted users.\n\nIf the results contains permanently deleted users, the users\' properties\nthat normally contain personal data, such as `email` and `phone`,\nare null. The `name` property is "Permanently Deleted User".\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
    }),
  )
  .output(DeletedUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DeletedUsersDeletedUserId = os
  .route({
    method: 'GET',
    path: '/api/v2/deleted_users/{deleted_user_id}',
    tags: ['Users'],
    summary: 'Show Deleted User',
    description:
      'Returns users that have been deleted but not permanently yet. See [Permanently Delete User](#permanently-delete-user).\n\n#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      deleted_user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(DeletedUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2DeletedUsersDeletedUserId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/deleted_users/{deleted_user_id}',
    tags: ['Users'],
    summary: 'Permanently Delete User',
    description:
      'Before permanently deleting a user, you must delete the user first. See [Delete User](/api-reference/ticketing/users/users/#delete-user).\n\nWARNING: Permanently deleting a user deletes all of their information. This information is not recoverable.\n\n#### Permanent user deletion rate limit\n\nYou can permanently delete 700 users every 10 minutes.\nThe rate limiting mechanism behaves as described in\n[Rates Limits](/api-reference/introduction/rate-limits/#monitoring-your-request-activity) in the API introduction.\nZendesk recommends that you obey the Retry-After header values.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      deleted_user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(DeletedUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DeletedUsersCount = os
  .route({
    method: 'GET',
    path: '/api/v2/deleted_users/count',
    tags: ['Users'],
    summary: 'Count Deleted Users',
    description:
      'Returns an approximate count of deleted users, including permanently deleted users. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe response includes a `refreshed_at` property in a `count` object that contains a timestamp indicating when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(CountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DeletionSchedules = os
  .route({
    method: 'GET',
    path: '/api/v2/deletion_schedules',
    tags: ['Deletion Schedules'],
    summary: 'List Deletion Schedules',
    description:
      'Lists all deletion schedules for the account. Deletion schedules are used to automatically delete data from the account after a certain period of time.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success Response',
  })
  .output(v.partial(v.object({ deletion_schedules: v.array(DeletionScheduleSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DeletionSchedules = os
  .route({
    method: 'POST',
    path: '/api/v2/deletion_schedules',
    tags: ['Deletion Schedules'],
    summary: 'Create Deletion Schedule',
    description: 'Creates a new deletion schedule.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Success Response',
  })
  .input(v.partial(v.object({ deletion_schedule: DeletionScheduleSchema })))
  .output(v.partial(v.object({ deletion_schedule: DeletionScheduleSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DeletionSchedulesDeletionScheduleId = os
  .route({
    method: 'GET',
    path: '/api/v2/deletion_schedules/{deletion_schedule_id}',
    tags: ['Deletion Schedules'],
    summary: 'Get Deletion Schedule',
    description: 'Gets a deletion schedule by its id.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      deletion_schedule_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.partial(v.object({ deletion_schedule: DeletionScheduleSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2DeletionSchedulesDeletionScheduleId = os
  .route({
    method: 'PUT',
    path: '/api/v2/deletion_schedules/{deletion_schedule_id}',
    tags: ['Deletion Schedules'],
    summary: 'Update Deletion Schedule',
    description:
      'Updates a deletion schedule by its id.\n\n**Note**: Updating a condition updates the conditions array, clearing all existing values of the array. Include all your conditions when updating any condition.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      deletion_schedule_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      deletion_schedule: v.optional(DeletionScheduleSchema),
    }),
  )
  .output(v.partial(v.object({ deletion_schedule: DeletionScheduleSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2DeletionSchedulesDeletionScheduleId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/deletion_schedules/{deletion_schedule_id}',
    tags: ['Deletion Schedules'],
    summary: 'Delete Deletion Schedule',
    description: 'Deletes a deletion schedule by its id.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      deletion_schedule_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DynamicContentItems = os
  .route({
    method: 'GET',
    path: '/api/v2/dynamic_content/items',
    tags: ['Dynamic Content'],
    summary: 'List Items',
    description:
      'Returns a list of all dynamic content items for your account if accessed as an admin or agents who have permission to manage dynamic content.\n\n#### Allowed For\n\n* Admins, Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(DynamicContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DynamicContentItems = os
  .route({
    method: 'POST',
    path: '/api/v2/dynamic_content/items',
    tags: ['Dynamic Content'],
    summary: 'Create Item',
    description:
      "Create a new content item, with one or more variants in the item's `variants` array. See [Specifying item variants](#specifying-item-variants).\n\nThe `default_locale_id` and variant `locale_id` values must be one of the locales the account has active. You can get the list with the [List Locales](/api-reference/ticketing/account-configuration/locales/#list-locales) endpoint.\n\n#### Allowed For\n\n* Admins, Agents\n",
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(DynamicContentRequestSchema)
  .output(DynamicContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DynamicContentItemsDynamicContentItemId = os
  .route({
    method: 'GET',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}',
    tags: ['Dynamic Content'],
    summary: 'Show Item',
    description: '#### Allowed For\n\n* Admins, Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(DynamicContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2DynamicContentItemsDynamicContentItemId = os
  .route({
    method: 'PUT',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}',
    tags: ['Dynamic Content'],
    summary: 'Update Item',
    description:
      'The only attribute you can change is the name.\n\nTo add a variant to the item, or to update or delete the variants of the item, use the [Item Variants API](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/#update-many-variants).\n\n#### Allowed For\n\n* Admins, Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      item: DynamicContentUpdateInputSchema,
    }),
  )
  .output(DynamicContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2DynamicContentItemsDynamicContentItemId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}',
    tags: ['Dynamic Content'],
    summary: 'Delete Item',
    description: '#### Allowed For\n\n* Admins, Agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DynamicContentItemsDynamicContentItemIdVariants = os
  .route({
    method: 'GET',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}/variants',
    tags: ['Dynamic Content Item Variants'],
    summary: 'List Variants',
    description:
      'Returns all the variants of the specified dynamic content item.\n\n#### Allowed For\n\n* Admins\n* Agents who have permission to manage dynamic content\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(DynamicContentVariantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DynamicContentItemsDynamicContentItemIdVariants = os
  .route({
    method: 'POST',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}/variants',
    tags: ['Dynamic Content Item Variants'],
    summary: 'Create Variant',
    description:
      'You can only create one variant for each locale id. If a locale variant already exists, the request is rejected.\n\n#### Allowed For\n\n* Admins, Agents\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      variant: DynamicContentVariantInputSchema,
    }),
  )
  .output(DynamicContentVariantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId = os
  .route({
    method: 'GET',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}/variants/{dynamic_content_variant_id}',
    tags: ['Dynamic Content Item Variants'],
    summary: 'Show Variant',
    description: '#### Allowed For\n\n* Admins, Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      dynamic_content_variant_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(DynamicContentVariantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId = os
  .route({
    method: 'PUT',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}/variants/{dynamic_content_variant_id}',
    tags: ['Dynamic Content Item Variants'],
    summary: 'Update Variant',
    description:
      "Updates the specified variant. You don't need to include all the properties. If you just want to update content, for example, then include just that.\n\nYou can't switch the active state of the default variant of an item. Similarly, you can't switch the default to false if the variant is the default. You must make another variant default instead.\n\n#### Allowed For\n\n* Admins, Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      dynamic_content_variant_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2DynamicContentItemsDynamicContentItemIdVariantsDynamicContentVariantId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}/variants/{dynamic_content_variant_id}',
    tags: ['Dynamic Content Item Variants'],
    summary: 'Delete Variant',
    description: '#### Allowed For\n\n* Admins, Agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      dynamic_content_variant_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2DynamicContentItemsDynamicContentItemIdVariantsCreateMany = os
  .route({
    method: 'POST',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}/variants/create_many',
    tags: ['Dynamic Content Item Variants'],
    summary: 'Create Many Variants',
    description:
      "Creates one or more variants. See [Create Variant](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/#create-variant).\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins, Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2DynamicContentItemsDynamicContentItemIdVariantsUpdateMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/dynamic_content/items/{dynamic_content_item_id}/variants/update_many',
    tags: ['Dynamic Content Item Variants'],
    summary: 'Update Many Variants',
    description:
      "Updates one or more variants. See [Update Variant](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/#update-variant).\n\nYou must specify the variants by id in the body. To get the variant ids, see [List Variants](/api-reference/ticketing/ticket-management/dynamic_content_item_variants/#list-variants).\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins, Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      dynamic_content_item_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2DynamicContentItemsShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/dynamic_content/items/show_many',
    tags: ['Dynamic Content'],
    summary: 'Show Many Items',
    description: '#### Stability\n\n* Development\n\n#### Allowed For\n\n* Admins, Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ identifiers: v.optional(v.string()) }))
  .output(DynamicContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EmailNotifications = os
  .route({
    method: 'GET',
    path: '/api/v2/email_notifications',
    tags: ['Email Notifications'],
    summary: 'List Email Notifications',
    description:
      "Deleted and archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in Zendesk help.\n\n#### Allowed For\n\n* Agents\n\n#### Request parameters\n\n##### Filters\n\n**Important**: You must specify a `filter` query parameter to narrow the scope of the search for this endpoint.\n\n* By notification: `api/v2/email_notifications?filter[notification_id]=7824075373693`\n* By comment: `api/v2/email_notifications?filter[comment_id]=782407`\n* By ticket: `api/v2/email_notifications?filter[ticket_id]=623`\n\n##### Pagination\n\nBy default, a maximum of 100 email notifications are included per page. Use cursor-based pagination parameters (`page[after]` and `page[before]`) to navigate the records (can't be used together in the same request). See [Pagination](/api-reference/introduction/pagination/) for more details.\n\n##### Sorting\n\nBy default, email notifications are sorted by creation time (newest first). The query parameter is not supported for this endpoint.\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      filter: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
          const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
            (acc, [key, value]) => {
              const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
              return name === undefined ? acc : { ...acc, [name]: value }
            },
            {},
          )
          return Object.keys(out).length > 0 ? out : input
        }),
        v.partial(
          v.object({
            comment_id: v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            notification_id: v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            ticket_id: v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(EmailNotificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EmailNotificationsNotificationId = os
  .route({
    method: 'GET',
    path: '/api/v2/email_notifications/{notification_id}',
    tags: ['Email Notifications'],
    summary: 'Show Email Notification',
    description:
      "Shows details on an email notification. You can get the value of the `notification_id` parameter by listing the ticket's outbound emails.\n\nDeleted and archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in Zendesk help.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      notification_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(EmailNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EmailNotificationsShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/email_notifications/show_many',
    tags: ['Email Notifications'],
    summary: 'Show Many Email Notifications',
    description:
      'Shows details of many email notifications. Allows you to query by providing a list of notifications, comments, or tickets IDs.\n\nDeleted and archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in Zendesk help.\n\n#### Allowed For\n\n* Agents\n\n#### Filters\n\n* By notification: `?ids=8433702508541,8433348111869`\n* By comment: `?comment_ids=8433348111741,8433544226045,8433702508413`\n* By ticket: `?ticket_ids=730,723`\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ids: v.optional(v.string()),
      comment_ids: v.optional(v.string()),
      ticket_ids: v.optional(v.string()),
    }),
  )
  .output(EmailNotificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EndUsersUserIdIdentities = os
  .route({
    method: 'GET',
    path: '/api/v2/end_users/{user_id}/identities',
    tags: ['User Identities'],
    summary: 'List End User Identities',
    description:
      'Returns a list of identities for the given end user.\n\nEnd users can only list email and phone number identities.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page for cursor pagination.\n\n#### Allowed For\n\n* Verified end users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'type[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['email', 'phone_number'])),
        ),
      ),
    }),
  )
  .output(UserIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2EndUsersUserIdIdentities = os
  .route({
    method: 'POST',
    path: '/api/v2/end_users/{user_id}/identities',
    tags: ['User Identities'],
    summary: 'Create End User Identity',
    description:
      'Adds an identity to an end user\'s profile.\n\nSupported identity types for end users:\n\n| Type             | Example |\n| ---------------- | ------- |\n| email            | `{ "type" : "email", "value" : "someone@example.com" }` |\n| phone_number     | `{ "type" : "phone_number", "value" : "+1 555-123-4567" }` |\n\n#### Allowed For\n\n* Verified end users\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'type[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['email', 'phone_number'])),
        ),
      ),
      brand_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      identity: EndUserIdentityCreateInputSchema,
    }),
  )
  .output(UserIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EndUsersUserIdIdentitiesUserIdentityId = os
  .route({
    method: 'GET',
    path: '/api/v2/end_users/{user_id}/identities/{user_identity_id}',
    tags: ['User Identities'],
    summary: 'Show End User Identity',
    description:
      'Shows the identity with the given id for a given end user.\n\nEnd users can only view email or phone number identity.\n\n#### Allowed For\n\n* Verified end users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2EndUsersUserIdIdentitiesUserIdentityId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/end_users/{user_id}/identities/{user_identity_id}',
    tags: ['User Identities'],
    summary: 'Delete End User Identity',
    description:
      'Deletes the identity for a given end user.\n\nIn certain cases, a phone number associated with an identity is still visible on the user profile after the identity has been deleted via API.\n\n#### Allowed For\n\n* Verified end users\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2EndUsersUserIdIdentitiesUserIdentityIdMakePrimary = os
  .route({
    method: 'PUT',
    path: '/api/v2/end_users/{user_id}/identities/{user_identity_id}/make_primary',
    tags: ['User Identities'],
    summary: 'Make End User Identity Primary',
    description:
      'Sets the specified identity as primary for the end user. This is a collection-level operation and the correct behavior for an API client is to subsequently reload the entire collection.\n\nAn end user can only make an email identity primary if the email is verified.\n\n#### Allowed For\n\n* Verified end users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2EndUsersUserIdIdentitiesUserIdentityIdRequestVerification = os
  .route({
    method: 'PUT',
    path: '/api/v2/end_users/{user_id}/identities/{user_identity_id}/request_verification',
    tags: ['User Identities'],
    summary: 'Request End User Verification',
    description:
      'Sends the end user a verification email with a link to verify ownership of the email address.\n\n#### Allowed For\n\n* Verified end users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupMemberships = os
  .route({
    method: 'GET',
    path: '/api/v2/group_memberships',
    tags: ['Group Memberships'],
    summary: 'List Memberships',
    description:
      '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .output(GroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2GroupMemberships = os
  .route({
    method: 'POST',
    path: '/api/v2/group_memberships',
    tags: ['Group Memberships'],
    summary: 'Create Membership',
    description:
      'Assigns an agent to a given group.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(CreateGroupMembershipRequestSchema)
  .output(GroupMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupMembershipsGroupMembershipId = os
  .route({
    method: 'GET',
    path: '/api/v2/group_memberships/{group_membership_id}',
    tags: ['Group Memberships'],
    summary: 'Show Membership',
    description:
      "The 'id' is the group membership id, not a group id.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      group_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(GroupMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2GroupMembershipsGroupMembershipId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/group_memberships/{group_membership_id}',
    tags: ['Group Memberships'],
    summary: 'Delete Membership',
    description:
      'Immediately removes a user from a group and schedules a job to unassign all working tickets that are assigned to the given user and group combination.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(
    v.object({
      group_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupMembershipsAssignable = os
  .route({
    method: 'GET',
    path: '/api/v2/group_memberships/assignable',
    tags: ['Group Memberships'],
    summary: 'List Assignable Memberships',
    description:
      'Returns a maximum of 100 group memberships per page.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(GroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2GroupMembershipsCreateMany = os
  .route({
    method: 'POST',
    path: '/api/v2/group_memberships/create_many',
    tags: ['Group Memberships'],
    summary: 'Bulk Create Memberships',
    description:
      "Assigns up to 100 agents to given groups.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion.\n",
    successDescription: 'Success response',
  })
  .input(BulkCreateGroupMembershipsRequestSchema)
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2GroupMembershipsDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/group_memberships/destroy_many',
    tags: ['Group Memberships'],
    summary: 'Bulk Delete Memberships',
    description:
      'Immediately removes users from groups and schedules a job to unassign all working tickets that are assigned to the given user and group combinations.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
    successDescription: 'Success response',
  })
  .input(v.object({ ids: v.optional(v.string()) }))
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupSlasPolicies = os
  .route({
    method: 'GET',
    path: '/api/v2/group_slas/policies',
    tags: ['Group SLA Policies'],
    summary: 'List Group SLA Policies',
    description:
      '#### Availability\n\n* Accounts on the Professional and Enterprise plans\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .output(GroupSLAPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2GroupSlasPolicies = os
  .route({
    method: 'POST',
    path: '/api/v2/group_slas/policies',
    tags: ['Group SLA Policies'],
    summary: 'Create Group SLA Policy',
    description: '#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(GroupSLAPolicyRequestSchema)
  .output(GroupSLAPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupSlasPoliciesGroupSlaPolicyId = os
  .route({
    method: 'GET',
    path: '/api/v2/group_slas/policies/{group_sla_policy_id}',
    tags: ['Group SLA Policies'],
    summary: 'Show Group SLA Policy',
    description:
      '#### Availability\n\n* Accounts on the Professional and Enterprise plans\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(v.object({ group_sla_policy_id: v.string() }))
  .output(GroupSLAPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2GroupSlasPoliciesGroupSlaPolicyId = os
  .route({
    method: 'PUT',
    path: '/api/v2/group_slas/policies/{group_sla_policy_id}',
    tags: ['Group SLA Policies'],
    summary: 'Update Group SLA Policy',
    description: 'Updates the specified policy.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      group_sla_policy_id: v.string(),
      group_sla_policy: GroupSLAPolicyUpdateInputSchema,
    }),
  )
  .output(GroupSLAPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2GroupSlasPoliciesGroupSlaPolicyId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/group_slas/policies/{group_sla_policy_id}',
    tags: ['Group SLA Policies'],
    summary: 'Delete Group SLA Policy',
    description: '#### Allowed For\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(v.object({ group_sla_policy_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupSlasPoliciesDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/group_slas/policies/definitions',
    tags: ['Group SLA Policies'],
    summary: 'Retrieve Supported Filter Definition Items',
    description: '#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .output(GroupSLAPolicyFilterDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2GroupSlasPoliciesReorder = os
  .route({
    method: 'PUT',
    path: '/api/v2/group_slas/policies/reorder',
    tags: ['Group SLA Policies'],
    summary: 'Reorder Group SLA Policies',
    description:
      'Reorders the group SLA policies. The new order is set in a `group_sla_policy_ids` array in the JSON request body.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response. The policies are reordered and the response has no body',
  })
  .input(GroupSLAPolicyReorderRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Groups = os
  .route({
    method: 'GET',
    path: '/api/v2/groups',
    tags: ['Groups'],
    summary: 'List Groups',
    description:
      '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      exclude_deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(GroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Groups = os
  .route({
    method: 'POST',
    path: '/api/v2/groups',
    tags: ['Groups'],
    summary: 'Create Group',
    description:
      '#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage groups (Enterprise only)\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(CreateGroupRequestSchema)
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsGroupId = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/{group_id}',
    tags: ['Groups'],
    summary: 'Show Group',
    description: '#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2GroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/api/v2/groups/{group_id}',
    tags: ['Groups'],
    summary: 'Update Group',
    description: '#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2GroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/groups/{group_id}',
    tags: ['Groups'],
    summary: 'Delete Group',
    description:
      '#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage groups (Enterprise only)\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsGroupIdMemberships = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/{group_id}/memberships',
    tags: ['Group Memberships', 'Groups'],
    summary: 'List Memberships By Group',
    description:
      'Returns a list of all group memberships for a specific group.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(GroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsGroupIdMembershipsAssignable = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/{group_id}/memberships/assignable',
    tags: ['Group Memberships', 'Groups'],
    summary: 'List Assignable Memberships By Group',
    description:
      'Returns a list of assignable group memberships for a specific group.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(GroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsGroupIdUsers = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/{group_id}/users',
    tags: ['Users', 'Groups'],
    summary: 'List Users By Group',
    description:
      '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      role: v.optional(v.string()),
      'role[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      permission_set: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      external_id: v.optional(v.string()),
    }),
  )
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsGroupIdUsersCount = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/{group_id}/users/count',
    tags: ['Users', 'Groups'],
    summary: 'Count Users By Group',
    description:
      "Returns an approximate count of users in the specified group. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe response includes a `refreshed_at` property in a `count` object that contains a timestamp indicating when the count was last updated.\n\n**Note**: When the count exceeds 100,000, the `refreshed_at` property may occasionally be null.\nThis indicates that the count is being updated in the background. The `count` object's `value` property is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      role: v.optional(v.string()),
      'role[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      permission_set: v.optional(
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
  .output(CountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsAssignable = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/assignable',
    tags: ['Groups'],
    summary: 'List Assignable Groups',
    description:
      '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(GroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsAutocomplete = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/autocomplete',
    tags: ['Groups'],
    summary: 'Autocomplete Groups',
    description:
      'Returns an array of groups whose name starts with the value specified in the `name` parameter.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ name: v.string() }))
  .output(GroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsAvailableAgents = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/available_agents',
    tags: ['Groups'],
    summary: 'List Available Agents',
    description:
      'Returns a list of all agents available to be added to groups. The current user must have permission to edit group memberships.\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 1000 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to edit group memberships\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(AvailableAgentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/count',
    tags: ['Groups'],
    summary: 'Count Groups',
    description:
      'Returns an approximate count of groups. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `refreshed_at` may occasionally be null. This indicates that the count is being updated in the background, and the `value` property of the `count` object is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(GroupsCountObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2GroupsDefault = os
  .route({
    method: 'GET',
    path: '/api/v2/groups/default',
    tags: ['Groups'],
    summary: 'Show Default Group',
    description: '#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ImportsTickets = os
  .route({
    method: 'POST',
    path: '/api/v2/imports/tickets',
    tags: ['Ticket Import'],
    summary: 'Ticket Import',
    description: '#### Allowed For\n\n* Admins',
    successStatus: 201,
    successDescription: 'Successfully created',
  })
  .input(
    v.object({
      archive_immediately: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ticket: v.optional(TicketImportInputSchema),
    }),
  )
  .output(TicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ImportsTicketsCreateMany = os
  .route({
    method: 'POST',
    path: '/api/v2/imports/tickets/create_many',
    tags: ['Ticket Import'],
    summary: 'Ticket Bulk Import',
    description: 'Accepts an array of up to 100 ticket objects.\n\n#### Allowed For\n\n* Admins',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      archive_immediately: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      tickets: v.optional(v.array(TicketImportInputSchema)),
    }),
  )
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalIncrementalResourceSample = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/{incremental_resource}/sample',
    tags: ['Incremental Export'],
    summary: 'Incremental Sample Export',
    description:
      'Use this endpoint to test the incremental export format. It\'s more strict in terms of rate limiting,\nat 10 requests per 20 minutes instead of 10 requests per minute. It also returns only up to 50\nresults per request. Otherwise, it\'s identical to the above APIs.\n\nUse the `incremental_resource` parameter to specify the resource. Possible values are "tickets", "ticket_events", "users", or "organizations".\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      incremental_resource: v.string(),
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TimeBasedExportIncrementalTicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalCustomObjectsCustomObjectKeyCursor = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/custom_objects/{custom_object_key}/cursor',
    tags: ['Custom Object Records', 'Incremental Export'],
    summary: 'Incremental Custom Object Record Export, Cursor Based',
    description:
      'Returns the custom object records that changed since the start time. This endpoint supports \ncursor-based incremental exports for custom object records.\n\nThis endpoint only supports cursor-based pagination and does not support offset-based pagination.\nCursor-based exports provide more consistent performance and response body sizes. For more information, \nsee [Cursor-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#cursor-based-incremental-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\n#### Allowed For\n\n* Admins\n* Agents with custom object read permissions\n\n#### Rate Limiting\n\nYou can make up to 10 requests per minute to this endpoint.\n\n#### Notes\n\n- `start_time` is only required for the initial request for the pages in the record set, then `cursor` is required for all subsequent requests\n- The `start_time` must be more than 60 seconds ago\n- Deleted records will have their field values replaced with "[DELETED]" unless excluded via filter\n- Photo fields are excluded from incremental export responses\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      custom_object_key: v.string(),
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      'filter[exclude_deleted]': v.optional(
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
  .output(IncrementalCustomObjectRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalOrganizations = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/organizations',
    tags: ['Incremental Export'],
    summary: 'Incremental Organization Export',
    description:
      '#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Organizations sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ExportIncrementalOrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalRoutingAttributeValues = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/routing/attribute_values',
    tags: ['Incremental Skill Based Routing'],
    summary: 'Incremental Attributes Values Export',
    description:
      "Returns a stream of changes that occurred on routing attribute values.\n\n#### Allowed For\n\n* Admins\n\n#### Parameters\n\nOptional\n\n| Name   | Type   | Comment\n| ------ | ------ | -------\n| cursor | string | The `cursor` parameter is a non-human-readable argument you can use to move forward or backward in time. The cursor is a read-only URL parameter that's only available in API responses. See [Pagination](#pagination).\n",
    successDescription: 'Success response',
  })
  .output(IncrementalSkillBasedRoutingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalRoutingAttributes = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/routing/attributes',
    tags: ['Incremental Skill Based Routing'],
    summary: 'Incremental Attributes Export',
    description:
      "Returns a stream of changes that occurred on routing attributes.\n\n#### Allowed For\n\n* Admins\n\n#### Parameters\n\nOptional\n\n\n| Name   | Type   | Comment\n| ------ | ------ | -------\n| cursor | string | The `cursor` parameter is a non-human-readable argument you can use to move forward or backward in time. The cursor is a read-only URL parameter that's only available in API responses. See [Pagination](#pagination).\n",
    successDescription: 'Success response',
  })
  .output(IncrementalSkillBasedRoutingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalRoutingInstanceValues = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/routing/instance_values',
    tags: ['Incremental Skill Based Routing'],
    summary: 'Incremental Instance Values Export',
    description:
      "Returns a stream of changes that occurred on routing instance values. Changes are grouped by `attribute_value_id`,\nwith associate type events listed alongside unassociate type events based on the unassociate event’s timestamp.\n\n#### Allowed For\n\n* Admins\n\n#### Parameters\n\nOptional\n\n| Name   | Type   | Comment\n| ------ | ------ | -------\n| cursor | string | The `cursor` parameter is a non-human-readable argument you can use to move forward or backward in time. The cursor is a read-only URL parameter that's only available in API responses. See [Pagination](#pagination).\n",
    successDescription: 'Success response',
  })
  .output(IncrementalSkillBasedRoutingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalTicketEvents = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/ticket_events',
    tags: ['Incremental Export'],
    summary: 'Incremental Ticket Event Export',
    description:
      'Returns a stream of changes that occurred on tickets, excluding events occuring within one minute of the request. Each event is tied\nto an update on a ticket and contains all the fields that were updated in that\nchange. For more information, see:\n\n- [Exporting ticket events](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#exporting-ticket-events) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api)\n- [Time-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#time-based-incremental-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api)\n\nYou can include comments in the event stream by using the `comment_events`\nsideload. See Sideloading below. If you don\'t specify the sideload, any comment\npresent in the ticket update is described only by Boolean `comment_present`\nand `comment_public` object properties in the event\'s `child_events` array.\nThe comment itself is not included.\n\nThe `child_events` within a parent `ticket_event` are ordered by `id` by default, \nwhich reflects the order the changes were actually applied. For example, when \nseveral "Change" events touch the same field in one update, the child event with \nthe highest id is the final value of that field.\n\n#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nThe endpoint supports the `comment_events` sideload. Any comment present in the ticket\nupdate is listed as an object in the event\'s `child_events` array. Example:\n\n```js\n"child_events": [\n  {\n    "id": 91048994488,\n    "via": {\n      "channel": "api",\n      "source": {"from":{},"to":{},"rel":null}},\n    "via_reference_id":null,\n    "type": "Comment",\n    "author_id": 5031726587,\n    "body": "This is a comment",\n    "html_body": "&lt;div class="zd-comment"&gt;&lt;p dir="auto"&gt;This is a comment&lt;/p&gt;",\n    "public": true,\n    "attachments": [],\n    "audit_id": 91048994468,\n    "created_at": "2009-06-25T10:15:18Z",\n    "event_type": "Comment"\n  },\n  ...\n],\n...\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      support_type_scope: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .output(ExportIncrementalTicketEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalTicketMetricEvents = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/ticket_metric_events',
    tags: ['Ticket Metric Events'],
    summary: 'List Ticket Metric Events',
    description:
      'Returns ticket metric events that occurred on or after the start time.\n\nCursor pagination returns a maximum of 100 records per page. Events are listed in chronological order.\n\nIf the results are not paginated, events will be returned as a time-based incremental export.\n\nSee [Time-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#time-based-incremental-exports).\n\n#### Pagination\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Admins',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      include_changes: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exclude_deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalTickets = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/tickets',
    tags: ['Incremental Export'],
    summary: 'Incremental Ticket Export, Time Based',
    description:
      "Returns the tickets that changed since the start time. For more information,\nsee [Exporting tickets](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#exporting-tickets) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\nThis endpoint supports time-based incremental exports.\nFor more information, see [Time-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#time-based-incremental-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api). You can also return tickets using cursor-based pagination. See [Incremental Ticket Export, Cursor Based](#incremental-ticket-export-cursor-based).\n\nThe results include tickets that were updated by the system. See\n[Excluding system-updated tickets](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#excluding-system-updated-tickets-time-based-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\nThe endpoint can return tickets with an `updated_at` time that's earlier than the\n`start_time` time. The reason is that the API compares the `start_time` with the ticket's\n`generated_timestamp` value, not its `updated_at` value. The `updated_at` value is\nupdated only if the update generates a [ticket event](#incremental-ticket-event-export).\nThe `generated_timestamp` value is updated for all ticket updates, including system\nupdates. If a system update occurs after a ticket event, the unchanged\n`updated_at` time will become earlier relative to the updated `generated_timestamp`\ntime.\n\n#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Tickets sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints). For performance reasons,\n`last_audits` sideloads aren't supported.\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      support_type_scope: v.optional(v.string()),
    }),
  )
  .output(TimeBasedExportIncrementalTicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalTicketsCursor = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/tickets/cursor',
    tags: ['Incremental Export'],
    summary: 'Incremental Ticket Export, Cursor Based',
    description:
      "Returns the tickets that changed since the start time. For more information,\nsee [Exporting tickets](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#exporting-tickets) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\nThis endpoint supports cursor-based incremental exports.\nCursor-based exports are highly encouraged because they provide more consistent performance and\nresponse body sizes. For more information, see [Cursor-based incremental exports](/documentation/ticketing/managing-tickets/using-the-incremental-export-api#cursor-based-incremental-exports) in [Using the Incremental Exports API](/documentation/ticketing/managing-tickets/using-the-incremental-export-api).\n\n\n\n#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Tickets sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints). For performance reasons,\n`last_audits` sideloads aren't supported.\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      support_type_scope: v.optional(v.string()),
    }),
  )
  .output(CursorBasedExportIncrementalTicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalUsers = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/users',
    tags: ['Incremental Export'],
    summary: 'Incremental User Export, Time Based',
    description:
      '#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Users sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(TimeBasedExportIncrementalUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2IncrementalUsersCursor = os
  .route({
    method: 'GET',
    path: '/api/v2/incremental/users/cursor',
    tags: ['Incremental Export'],
    summary: 'Incremental User Export, Cursor Based',
    description:
      '#### Allowed For\n\n * Admins\n\n#### Sideloading\n\nSee [Users sideloads](/documentation/ticketing/using-the-zendesk-api/side_loading/#supported-endpoints).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(CursorBasedExportIncrementalUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementAssetTypes = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/asset_types',
    tags: ['ITAM Asset Types'],
    summary: 'List Asset Types',
    description: 'Lists all asset types.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
  .output(ItamAssetTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ItAssetManagementAssetTypes = os
  .route({
    method: 'POST',
    path: '/api/v2/it_asset_management/asset_types',
    tags: ['ITAM Asset Types'],
    summary: 'Create Asset Type',
    description:
      'Creates an asset type. To set an icon at the same time, send a\n`multipart/form-data` request instead of JSON — see the "Create asset\ntype with a photo" code sample.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
  })
  .input(ItamAssetTypeCreateRequestSchema)
  .output(ItamAssetTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementAssetTypesAssetTypeId = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/asset_types/{asset_type_id}',
    tags: ['ITAM Asset Types'],
    summary: 'Show Asset Type',
    description: 'Returns an asset type with the specified id.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Asset type',
  })
  .input(v.object({ asset_type_id: v.string() }))
  .output(ItamAssetTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ItAssetManagementAssetTypesAssetTypeId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/it_asset_management/asset_types/{asset_type_id}',
    tags: ['ITAM Asset Types'],
    summary: 'Delete Asset Type',
    description:
      'Deletes an asset type with the specified id. The deletion will fail if\nthe asset type is one of the predefined standard asset types, is a base asset\ntype, has child asset types, has asset records, or still\nhas custom field keys assigned to it.\n\n#### Allowed For\n\n* Admins',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ asset_type_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ItAssetManagementAssetTypesAssetTypeId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/it_asset_management/asset_types/{asset_type_id}',
    tags: ['ITAM Asset Types'],
    summary: 'Update Asset Type',
    description:
      'Updates an existing asset type. All fields are optional. Your request should include only the\nproperties you want to change.\n\nThe update will fail if you attempt to change the asset type\'s `parent_id`, the asset type\'s `name` isn\'t unique, the hierarchy depth limit would be exceeded, the asset type is one of the predefined standard asset types.\n\nTo set an icon, send a `multipart/form-data` request\ninstead of JSON — see the "Adding a photo to an asset type" code sample.\nTo remove an existing icon, send `"photo": null` in a normal JSON\nrequest.\n\n#### Allowed For\n\n* Admins',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementAssetTypesAssetTypeIdFields = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/asset_types/{asset_type_id}/fields',
    tags: ['ITAM Asset Fields'],
    summary: 'List Asset Fields',
    description:
      'Lists all standard and custom fields for an asset type.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
  .input(v.object({ asset_type_id: v.string() }))
  .output(ItamAssetTypeFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementAssetTypesAssetTypeIdFieldsAssetTypeFieldId = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/asset_types/{asset_type_id}/fields/{asset_type_field_id}',
    tags: ['ITAM Asset Fields'],
    summary: 'Show Asset Field',
    description: 'Returns an asset field with the specified id.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Asset field',
  })
  .input(
    v.object({
      asset_type_id: v.string(),
      asset_type_field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ItamAssetFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementAssets = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/assets',
    tags: ['ITAM Assets'],
    summary: 'List Assets',
    description:
      'Lists all assets for all asset types.\n\n#### Filtering\n\nUse the `filter[ids]` or `filter[external_ids]` query parameters to filter results by asset IDs or external IDs. Both parameters accept comma-separated values.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      'filter[ids]': v.optional(v.string()),
      'filter[external_ids]': v.optional(v.string()),
    }),
  )
  .output(ItamAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ItAssetManagementAssets = os
  .route({
    method: 'POST',
    path: '/api/v2/it_asset_management/assets',
    tags: ['ITAM Assets'],
    summary: 'Create Asset',
    description: 'Creates an asset.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
  })
  .input(ItamAssetCreateRequestSchema)
  .output(ItamAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementAssetsAssetId = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/assets/{asset_id}',
    tags: ['ITAM Assets'],
    summary: 'Show Asset',
    description: 'Returns the asset with the specified id.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Asset',
  })
  .input(v.object({ asset_id: v.string() }))
  .output(ItamAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ItAssetManagementAssetsAssetId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/it_asset_management/assets/{asset_id}',
    tags: ['ITAM Assets'],
    summary: 'Delete Asset',
    description: 'Deletes an asset with the specified id.\n\n#### Allowed For\n\n* Admins',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ asset_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ItAssetManagementAssetsAssetId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/it_asset_management/assets/{asset_id}',
    tags: ['ITAM Assets'],
    summary: 'Update Asset',
    description:
      "Updates an individual asset. This request takes an `asset` object that specifies the properties to update, with custom field values nested within a `custom_field_values` object. Values are updated only for the properties specified in the request. Any asset properties that aren't specified in the request are unaffected, and their values are preserved for the asset.\n\n#### Allowed For\n\n* Admins",
    successDescription: 'Success response',
  })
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
            location_id: v.pipe(v.nullable(v.string()), v.description('Id of the asset location')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ItAssetManagementAssetsJobs = os
  .route({
    method: 'POST',
    path: '/api/v2/it_asset_management/assets/jobs',
    tags: ['ITAM Assets'],
    summary: 'Asset Bulk Jobs',
    description:
      'Queues a background job to perform bulk actions on up to 100 asset records per request.\nTakes a `job` object with two nested fields:\n* `action`, one of:\n    * `"create"`\n    * `"update"`\n    * `"delete"`\n    * `"delete_by_external_id"`\n* `items`\n    * For a `"create"` action, an array of JSON objects representing the assets being created\n    * For an `"update"` action, an array of JSON objects representing the assets being updated (must include `id` attribute)\n    * For a `"delete"` action, an array of strings representing Zendesk asset ids\n    * For a `"delete_by_external_id"` action, an array of strings representing external ids\n\nNote: For create and update actions, the `asset_type_id`, `status_id`, and `location_id` fields can be specified using either the ID or the name of the resource. For example, you can use `"asset_type_id": "01K9BW852KHGF59W0TM02J2F6H"` or `"asset_type": "Laptop"`.\n\n#### Allowed For\n* Admins\n\n#### Response\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job\'s completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n',
    successStatus: 201,
  })
  .input(ItamAssetBulkJobRequestSchema)
  .output(ItamAssetBulkJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementAssetsSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/assets/search',
    tags: ['ITAM Assets'],
    summary: 'Search Assets',
    description:
      "Returns an array of assets with values in text-based fields that match the search query.\n\nIf the query includes multiple words or numbers, it's treated as a space-separated list of search terms and assets with values matching one or more of the terms are returned. For example, `query=laptop Apple 2024` is encoded as `query=laptop%20Apple%202024` and treated as three distinct search terms: `laptop`, `Apple`, and `2024`. Every asset record with a text field containing 'laptop', 'Apple', or '2024' is returned.\n\nIf you need to search by more complex logic, use the [Filtered Search API](/api-reference/it-asset-management/assets/#filtered-search-of-assets) endpoint.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the assets sorted by relevancy with page limits. Without a `sort` parameter, only the first 10,000 assets are returned. If your request includes a `sort` parameter, all assets are returned.\n\n#### Allowed For\n\n* Agents",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      query: v.string(),
      sort: v.optional(v.string()),
      'page[before]': v.optional(v.string()),
      'page[after]': v.optional(v.string()),
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ItamAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ItAssetManagementAssetsSearch = os
  .route({
    method: 'POST',
    path: '/api/v2/it_asset_management/assets/search',
    tags: ['ITAM Assets'],
    summary: 'Filtered Search of Assets',
    description:
      'Returns an array of assets that meet the complex search and filter criteria. For simple searches limited to text fields, use the [Search Assets API](/api-reference/it-asset-management/assets/#search-assets) endpoint instead.\n\nFilters can contain either an individual [comparison object](#comparison-object) or an array of [comparison objects](#comparison-object) within logical namespaces.\n\nA filter is a JSON object that has the following properties:\n\n| Name      | Type   | Required | Description\n| --------- | ------ | -------- | -----------\n| ATTRIBUTE | object | no       | A [comparison object](#comparison-object) specifying an attribute value condition to be met for assets to match.<br/><br/>Examples are marked below.\n| $and      | array  | no       | Array of comparison objects combined using logical AND\n| $or       | array  | no       | Array of comparison objects combined using logical OR\n\n##### Examples\n\n```js\n{\n  "filter": {\n    "model": { "$eq": "MacBook Pro" } // ATTRIBUTE (standard field)\n  }\n}\n```\n\n```js\n{\n  "filter": {\n    "custom_object_fields.ip_address": { "$eq": "192.168.1.1" } // ATTRIBUTE (custom field)\n  }\n}\n```\n\n```js\n// $or\n{\n  "filter": {\n    "$or": [\n      { "model": { "$eq": "MacBook Pro" } }, // ATTRIBUTE\n      { "model": { "$eq": "ThinkPad X1" } } // ATTRIBUTE\n    ]\n  }\n}\n```\n\n#### Comparison Object\n\nA comparison object is essentially an \'if\' statement that returns all asset records that meet the specified condition. Conditions are based on attribute values.\n\nA comparison object is a JSON object that has the following properties:\n\n| Name      | Type          | Required | Description\n| --------- | ------------- | -------- | -----------\n| FIELD_KEY | string        | yes      | To filter on a custom asset field, you must prepend `custom_object_fields.` on the field key. For example: `custom_object_fields.ip_address`<br/><br/>The following standard asset fields can be used without needing to prepend a namespace: `asset_type`, `user`, `organization`, `location`, `model`, `purchase_date`, `status`\n| OPERATOR  | string        | yes      | A comparison operator, such as `$eq`\n| VALUE     | string, array | yes      | The value you\'re filtering for\n\n* Date values should be in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n* Returns the assets sorted by relevancy with page limits. Requests with a `sort` parameter return all assets; requests without a `sort` parameter return the first 10,000 assets only.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.string()),
      'page[before]': v.optional(v.string()),
      'page[after]': v.optional(v.string()),
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(ItamAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementFields = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/fields',
    tags: ['ITAM Asset Fields'],
    summary: 'List Fields',
    description:
      'Lists all asset fields.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
    }),
  )
  .output(ItamAssetFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ItAssetManagementFields = os
  .route({
    method: 'POST',
    path: '/api/v2/it_asset_management/fields',
    tags: ['ITAM Asset Fields'],
    summary: 'Create Field',
    description: 'Creates an asset field.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(ItamAssetFieldGlobalCreateRequestSchema)
  .output(ItamAssetFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementFieldsId = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/fields/{id}',
    tags: ['ITAM Asset Fields'],
    summary: 'Show Field',
    description: 'Shows an asset field.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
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
  .output(ItamAssetFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ItAssetManagementFieldsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/it_asset_management/fields/{id}',
    tags: ['ITAM Asset Fields'],
    summary: 'Delete Field',
    description: 'Deletes an asset field.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ItAssetManagementFieldsId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/it_asset_management/fields/{id}',
    tags: ['ITAM Asset Fields'],
    summary: 'Update Field',
    description: 'Updates an asset field.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementLocations = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/locations',
    tags: ['ITAM Asset Locations'],
    summary: 'List Asset Locations',
    description:
      'Lists all locations.\n\n#### Pagination\n\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
    }),
  )
  .output(ItamAssetLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ItAssetManagementLocations = os
  .route({
    method: 'POST',
    path: '/api/v2/it_asset_management/locations',
    tags: ['ITAM Asset Locations'],
    summary: 'Create Asset Location',
    description: 'Creates a location.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
  })
  .input(ItamAssetLocationCreateRequestSchema)
  .output(ItamAssetLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementLocationsLocationId = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/locations/{location_id}',
    tags: ['ITAM Asset Locations'],
    summary: 'Show Asset Location',
    description: 'Returns the location with the specified id.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Location',
  })
  .input(v.object({ location_id: v.string() }))
  .output(ItamAssetLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ItAssetManagementLocationsLocationId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/it_asset_management/locations/{location_id}',
    tags: ['ITAM Asset Locations'],
    summary: 'Delete Asset Location',
    description: 'Deletes a location with the specified id.\n\n#### Allowed For\n\n* Admins',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ location_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ItAssetManagementLocationsLocationId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/it_asset_management/locations/{location_id}',
    tags: ['ITAM Asset Locations'],
    summary: 'Update Asset Location',
    description: 'Updates an existing location.\n\n#### Allowed For\n\n* Admins',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementStatuses = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/statuses',
    tags: ['ITAM Asset Statuses'],
    summary: 'List Asset Statuses',
    description: 'Lists all statuses.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
  .output(ItamAssetStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ItAssetManagementStatuses = os
  .route({
    method: 'POST',
    path: '/api/v2/it_asset_management/statuses',
    tags: ['ITAM Asset Statuses'],
    summary: 'Create Asset Status',
    description: 'Creates a status.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
  })
  .input(ItamAssetStatusCreateRequestSchema)
  .output(ItamAssetStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ItAssetManagementStatusesStatusId = os
  .route({
    method: 'GET',
    path: '/api/v2/it_asset_management/statuses/{status_id}',
    tags: ['ITAM Asset Statuses'],
    summary: 'Show Asset Status',
    description: 'Returns the status with the specified id.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Asset Status',
  })
  .input(v.object({ status_id: v.string() }))
  .output(ItamAssetStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ItAssetManagementStatusesStatusId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/it_asset_management/statuses/{status_id}',
    tags: ['ITAM Asset Statuses'],
    summary: 'Delete Asset Status',
    description:
      'Deletes a status with the specified id. Standard (system-defined) statuses cannot be deleted.\nStatuses assigned to assets cannot be deleted.\n\n#### Allowed For\n\n* Admins',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ status_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2ItAssetManagementStatusesStatusId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/it_asset_management/statuses/{status_id}',
    tags: ['ITAM Asset Statuses'],
    summary: 'Update Asset Status',
    description:
      'Updates an existing status. Standard (system-defined) statuses cannot be\nmodified. `category` cannot be changed after the status is created — it\ncan only be set on create.\n\n#### Allowed For\n\n* Admins',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      status_id: v.string(),
      status: v.optional(
        v.partial(
          v.object({
            description: v.pipe(v.nullable(v.string()), v.description('Description of the status')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2JobStatuses = os
  .route({
    method: 'GET',
    path: '/api/v2/job_statuses',
    tags: ['Job Statuses'],
    summary: 'List Job Statuses',
    description:
      'Shows the statuses for background jobs. Statuses are sorted first by completion date and then by creation date in descending order.\n\n#### Allowed For:\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
    }),
  )
  .output(JobStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2JobStatusesJobStatusId = os
  .route({
    method: 'GET',
    path: '/api/v2/job_statuses/{job_status_id}',
    tags: ['Job Statuses'],
    summary: 'Show Job Status',
    description:
      'Shows the status of a background job. User-migration jobs additionally\nreturn migration preview, execution, or validation results. Existing job\nformats are unchanged. Prefer the polling URL returned when work is accepted,\nand inspect result items as well as the outer job status.\n\n#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(v.object({ job_status_id: v.string() }))
  .output(v.union([JobStatusResponseSchema, UserMigrationJobStatusResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2JobStatusesShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/job_statuses/show_many',
    tags: ['Job Statuses'],
    summary: 'Show Many Job Statuses',
    description:
      'Accepts a comma-separated list of job status ids.\n\n#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(v.object({ ids: v.string() }))
  .output(JobStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Locales = os
  .route({
    method: 'GET',
    path: '/api/v2/locales',
    tags: ['Locales'],
    summary: 'List Locales',
    description:
      'Lists the translation locales available for the account.\n\n**Note**: You can alter the list by passing an updated `locale_ids` array to the [Update Account Settings](/api-reference/ticketing/account-configuration/account_settings/#update-account-settings) endpoint.\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .output(LocalesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LocalesLocaleId = os
  .route({
    method: 'GET',
    path: '/api/v2/locales/{locale_id}',
    tags: ['Locales'],
    summary: 'Show Locale',
    description: '#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success Response',
  })
  .input(v.object({ locale_id: v.string() }))
  .output(LocaleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LocalesAgent = os
  .route({
    method: 'GET',
    path: '/api/v2/locales/agent',
    tags: ['Locales'],
    summary: 'List Locales for Agent',
    description:
      'Lists the translation locales that have been localized for agents on a specific account.\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .output(LocalesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LocalesCurrent = os
  .route({
    method: 'GET',
    path: '/api/v2/locales/current',
    tags: ['Locales'],
    summary: 'Show Current Locale',
    description:
      'This works like [Show Locale](#show-locale), but instead of taking a locale id as an argument, it renders the locale of the user performing the request.\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .output(LocaleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LocalesDetectBestLocale = os
  .route({
    method: 'GET',
    path: '/api/v2/locales/detect_best_locale',
    tags: ['Locales'],
    summary: 'Detect Best Language for User',
    description: '#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .output(LocaleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2LocalesPublic = os
  .route({
    method: 'GET',
    path: '/api/v2/locales/public',
    tags: ['Locales'],
    summary: 'List Available Public Locales',
    description:
      'Lists the translation locales that are available to all accounts.\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .output(LocalesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Macros = os
  .route({
    method: 'GET',
    path: '/api/v2/macros',
    tags: ['Macros'],
    summary: 'List Macros',
    description:
      'Lists all shared and personal macros available to the current user. For admins, the API returns all macros for the account, including the personal macros of agents and other admins.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      include: v.optional(v.string()),
      access: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      only_viewable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      sort: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(MacrosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Macros = os
  .route({
    method: 'POST',
    path: '/api/v2/macros',
    tags: ['Macros'],
    summary: 'Create Macro',
    description: '#### Allowed For\n* Agents\n',
  })
  .input(v.partial(v.object({ macro: MacroInputSchema })))
  .output(v.partial(v.object({ macro: MacroObjectSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosMacroId = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/{macro_id}',
    tags: ['Macros'],
    summary: 'Show Macro',
    description: '#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      macro_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(MacroResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2MacrosMacroId = os
  .route({
    method: 'PUT',
    path: '/api/v2/macros/{macro_id}',
    tags: ['Macros'],
    summary: 'Update Macro',
    description: '#### Allowed For\n* Agents\n',
  })
  .input(
    v.object({
      macro_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      macro: v.optional(MacroInputSchema),
    }),
  )
  .output(v.partial(v.object({ macro: MacroObjectSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2MacrosMacroId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/macros/{macro_id}',
    tags: ['Macros'],
    summary: 'Delete Macro',
    description: '#### Allowed For\n* Agents, with restrictions applying on certain actions\n',
    successStatus: 204,
  })
  .input(
    v.object({
      macro_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosMacroIdApply = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/{macro_id}/apply',
    tags: ['Macros'],
    summary: 'Show Changes to Ticket',
    description:
      "Returns the changes the macro would make to a ticket. It doesn't actually\nchange a ticket. You can use the response data in a subsequent API call\nto the [Tickets](/api-reference/ticketing/tickets/tickets/) endpoint to update the ticket.\n\nThe response includes only the ticket fields that would be changed by the\nmacro. To get the full ticket object after the macro is applied,\nsee [Show Ticket After Changes](#show-ticket-after-changes).\n\n#### Allowed For\n* Agents\n",
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      macro_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      normalize_comment: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(MacroApplyTicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosMacroIdAttachments = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/{macro_id}/attachments',
    tags: ['Macros'],
    summary: 'List Macro Attachments',
    description: 'Lists the attachments associated with a macro.\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      macro_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(MacroAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2MacrosMacroIdAttachments = os
  .route({
    method: 'POST',
    path: '/api/v2/macros/{macro_id}/attachments',
    tags: ['Macros'],
    summary: 'Create Macro Attachment',
    description:
      'Allows an attachment to be uploaded and associated with a macro at the same time.\n\n**Note:** A macro can be associated with up to five attachments.\n\n#### Allowed For\n\n* Agents\n',
    successStatus: 201,
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      macro_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(MacroAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosActions = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/actions',
    tags: ['Macros'],
    summary: 'List Supported Actions for Macros',
    description: '#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .output(v.partial(v.object({ actions: v.array(v.any()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosActive = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/active',
    tags: ['Macros'],
    summary: 'List Active Macros',
    description:
      'Lists all active shared and personal macros available to the current user.\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      include: v.optional(v.string()),
      access: v.optional(v.string()),
      category: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(MacrosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2MacrosAttachments = os
  .route({
    method: 'POST',
    path: '/api/v2/macros/attachments',
    tags: ['Macros'],
    summary: 'Create Unassociated Macro Attachment',
    description:
      'Allows an attachment to be uploaded that can be associated with a macro at a later time.\n\n**Note:** To ensure an uploaded attachment is not lost, associate it with a macro as soon as possible. From time to time, old attachments that are not not associated with any macro are purged.\n\n#### Allowed For\n\n* Agents\n',
    successStatus: 201,
    successDescription: 'Created Response',
  })
  .output(MacroAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/attachments/{attachment_id}',
    tags: ['Macros'],
    summary: 'Show Macro Attachment',
    description:
      'Shows the properties of the specified macro attachment.\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      attachment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(MacroAttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosAttachmentsAttachmentIdContent = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/attachments/{attachment_id}/content',
    tags: ['Macros'],
    summary: 'Download Macro Attachment',
    description:
      "Downloads the file content of the specified macro attachment.\n\nThe response `Content-Type` matches the attachment's content type.\n\n#### Allowed For\n* Agents\n",
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      attachment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosCategories = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/categories',
    tags: ['Macros'],
    summary: 'List Macro Categories',
    description:
      'Lists all macro categories available to the current user.\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .output(MacroCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/definitions',
    tags: ['Macros'],
    summary: 'List Macro Action Definitions',
    description:
      'Returns the definitions of the actions a macro can perform. For example,\none action can set the status of a ticket. The definition of the action\nincludes a title ("Status"), a type ("list"), and possible values. For a\nlist of support actions, see [Actions reference](/documentation/ticketing/reference-guides/actions-reference).\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success Response',
  })
  .output(v.partial(v.object({ definitions: v.partial(v.object({ actions: v.array(v.any()) })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2MacrosDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/macros/destroy_many',
    tags: ['Macros'],
    summary: 'Bulk Delete Macros',
    description:
      'Deletes the macros corresponding to the provided comma-separated list of IDs.\n\n#### Allowed For\n* Agents\n',
    successStatus: 204,
  })
  .input(
    v.object({
      ids: v.pipe(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosGroups = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/groups',
    tags: ['Macros'],
    summary: 'List Macro Groups',
    description:
      'Lists active groups associated with at least one macro.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(GroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosMostUsed = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/most_used',
    tags: ['Macros'],
    summary: 'List Most Used Macros',
    description:
      'Returns up to 10 most used macros for the current user.\nWhen there are no most used macros, an empty array is returned.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success Response',
  })
  .output(MostUsedMacrosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosNew = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/new',
    tags: ['Macros'],
    summary: 'Show Macro Replica',
    description:
      'Returns an unpersisted macro representation derived from a ticket or macro.\n\nThe endpoint takes one of the following query parameters: `macro_id` or `ticket_id`. If you include both, `macro_id` is used.\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      macro_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(MacroResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MacrosSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/macros/search',
    tags: ['Macros'],
    summary: 'Search Macros',
    description:
      '#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      include: v.optional(v.string()),
      access: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      only_viewable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      query: v.string(),
    }),
  )
  .output(MacrosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2MacrosUpdateMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/macros/update_many',
    tags: ['Macros'],
    summary: 'Update Many Macros',
    description:
      'Updates the provided macros with the specified changes.\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Success Response',
  })
  .input(MacroUpdateManyInputSchema)
  .output(MacrosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthClients = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/clients',
    tags: ['OAuth Clients'],
    summary: 'List Clients',
    description:
      '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(OAuthClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OauthClients = os
  .route({
    method: 'POST',
    path: '/api/v2/oauth/clients',
    tags: ['OAuth Clients'],
    summary: 'Create Client',
    description:
      '#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n\n#### Allowed scopes\n\nYou can optionally set a `scope` property on the client to restrict which scopes it is\npermitted to request during the OAuth authorization flow. The value is a space-separated\nstring of scope values. When set, any token request using this client must only include\nscopes from this list. If a client requests a scope not included in its allowed scopes,\nthe request fails with a `400 Bad Request` response and an `invalid_scope` error. If\n`scope` is omitted, no scope restrictions are applied to the client.\n\nFor the full list of valid scope values, see [Scopes](/api-reference/ticketing/oauth/grant_type_tokens/#scope).\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .output(OauthClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthClientsOauthClientId = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/clients/{oauth_client_id}',
    tags: ['OAuth Clients'],
    summary: 'Show Client',
    description:
      '#### Allowed for\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      oauth_client_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OauthClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2OauthClientsOauthClientId = os
  .route({
    method: 'PUT',
    path: '/api/v2/oauth/clients/{oauth_client_id}',
    tags: ['OAuth Clients'],
    summary: 'Update Client',
    description:
      '#### Allowed for\n * Admins\n * Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      oauth_client_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OauthClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OauthClientsOauthClientId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/oauth/clients/{oauth_client_id}',
    tags: ['OAuth Clients'],
    summary: 'Delete Client',
    description:
      '#### Allowed for\n * Admins\n * Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(
    v.object({
      oauth_client_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2OauthClientsOauthClientIdGenerateSecret = os
  .route({
    method: 'PUT',
    path: '/api/v2/oauth/clients/{oauth_client_id}/generate_secret',
    tags: ['OAuth Clients'],
    summary: 'Generate Secret',
    description:
      '#### Allowed for\n * Admins\n * Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      oauth_client_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OauthClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthGlobalClients = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/global_clients',
    tags: ['Global Clients'],
    summary: 'List Global OAuth Clients',
    description:
      'Returns all the global OAuth clients that users on your account have authorized.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(GlobalClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthGlobalClientsGlobalClientId = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/global_clients/{global_client_id}',
    tags: ['Global Clients'],
    summary: 'Show Global OAuth Client',
    description:
      'Returns the global OAuth client associated with the ID sent on the request.\n\n#### Allowed for\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      global_client_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(GlobalClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthGlobalClientsTokenSummary = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/global_clients/token_summary',
    tags: ['Global Clients'],
    summary: 'Show Token summary for Global OAuth Clients',
    description:
      'Returns information about tokens for the global clients that your account has authorized.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      global_client_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      include_expired: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(GlobalClientsTokenSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthTokens = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/tokens',
    tags: ['OAuth Tokens'],
    summary: 'List Tokens',
    description:
      'Returns the properties of the tokens for the current user. Admins can view OAuth token properties for all users using the [all](/api-reference/ticketing/oauth/oauth_tokens/#parameters) parameter. To filter the list by OAuth client, use the [client_id](/api-reference/ticketing/oauth/oauth_tokens/#parameters) parameter for a local OAuth client ID, or the [global_client_id](/api-reference/ticketing/oauth/oauth_tokens/#parameters) parameter for a global OAuth client ID. For security reasons, only the first 10 characters of each access token are included.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      client_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      global_client_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(OAuthTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthTokensOauthTokenId = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/tokens/{oauth_token_id}',
    tags: ['OAuth Tokens'],
    summary: 'Show Token',
    description:
      "Returns the properties of the specified token. For security reasons, only the first 10 characters of the access token are included.\n\nIn the first endpoint, `id` is a token id, not the full token.\n\nIn the second endpoint, include an `Authorization: Bearer` header with the full token to get its associated properties. Example:\n\n```sh\ncurl https://{subdomain}.zendesk.com/api/v2/oauth/tokens/current \\\n  -H 'Authorization: Bearer ${authToken}'\n```\n\n#### Allowed for\n\n* Admins, Agents, End Users\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      oauth_token_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OAuthTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OauthTokensOauthTokenId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/oauth/tokens/{oauth_token_id}',
    tags: ['OAuth Tokens'],
    summary: 'Revoke Token',
    description: '#### Allowed for\n * Admins, Agents, End Users\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(
    v.object({
      oauth_token_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OauthTokensCurrent = os
  .route({
    method: 'GET',
    path: '/api/v2/oauth/tokens/current',
    tags: ['OAuth Tokens'],
    summary: 'Show Current Token',
    description:
      'Returns the properties of the current token. Include an `Authorization: Bearer` header with the full token to get its associated properties.\n\nFor security reasons, only the first 10 characters of the access token are included.\n\n#### Allowed for\n\n* Admins, Agents, End Users\n',
    successDescription: 'Success response',
  })
  .output(OAuthTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OauthTokensCurrent = os
  .route({
    method: 'DELETE',
    path: '/api/v2/oauth/tokens/current',
    tags: ['OAuth Tokens'],
    summary: 'Revoke Current Token',
    description:
      'Revokes the current OAuth token. Include an `Authorization: Bearer` header with the full token.\n\n#### Allowed for\n\n* Admins, Agents, End Users\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OauthTokensDeleteMany = os
  .route({
    method: 'POST',
    path: '/api/v2/oauth/tokens/delete_many',
    tags: ['OAuth Tokens'],
    summary: 'Revoke Many Tokens',
    description:
      'Revokes multiple OAuth tokens in a single request. Pass the IDs of the tokens to revoke in the `token_ids` array.\n\n#### Allowed For\n\n* Admins\n* Agents with the `manage_api_credentials` permission\n',
    successDescription: 'Success response (empty body)',
  })
  .input(OAuthTokensDeleteManyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationFields = os
  .route({
    method: 'GET',
    path: '/api/v2/organization_fields',
    tags: ['Organization Fields'],
    summary: 'List Organization Fields',
    description:
      'Returns a list of custom organization fields in your account. Fields are returned in the order that you specify in your organization fields configuration in Zendesk Support. Clients should cache this resource for the duration of their API usage and map the key for each organization field to the values returned under the `organization_fields` attribute on the [organization](/api-reference/ticketing/organizations/organizations/) resource.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      resolve_dc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(OrganizationFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OrganizationFields = os
  .route({
    method: 'POST',
    path: '/api/v2/organization_fields',
    tags: ['Organization Fields'],
    summary: 'Create Organization Field',
    description:
      'Creates any of the following custom field types:\n\n* text (default when no "type" is specified)\n* textarea\n* checkbox\n* date\n* integer\n* decimal\n* regexp\n* dropdown\n* lookup\n* multiselect\n\nSee [About custom field types](https://support.zendesk.com/hc/en-us/articles/4408838961562) in Zendesk help.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(OrganizationFieldRequestSchema)
  .output(OrganizationFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationFieldsOrganizationFieldId = os
  .route({
    method: 'GET',
    path: '/api/v2/organization_fields/{organization_field_id}',
    tags: ['Organization Fields'],
    summary: 'Show Organization Field',
    description: '#### Allowed for\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
    }),
  )
  .output(OrganizationFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2OrganizationFieldsOrganizationFieldId = os
  .route({
    method: 'PUT',
    path: '/api/v2/organization_fields/{organization_field_id}',
    tags: ['Organization Fields'],
    summary: 'Update Organization Field',
    description:
      '#### Updating a Dropdown (Tagger) or Multiselect Field\n\nDropdown and multiselect fields return an array of `custom_field_options` which specify the name, value, and order of dropdown or multiselect options. When updating a dropdown or multiselect field, note the following information:\n\n- All options must be passed on update. Options that are not passed will be removed. As a result, these values will be removed from any organizations\n- To create a new option, pass a null `id` along with the `name` and `value`\n- To update an existing option, pass its `id` along with the `name` and `value`\n- To reorder an option, reposition it in the `custom_field_options` array relative to the other options\n- To remove an option, omit it from the list of options upon update\n\n#### Example Request\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/organization_fields/{organization_field_id} \\\n  -H "Content-Type: application/json" -X PUT \\\n  -d \'{"organization_field": {"custom_field_options": [{"id": 124, "name": "Option 2", "value": "option_2"}, {"id": 123, "name": "Option 1", "value": "option_1"}, {"id": 125, "name": "Option 3", "value": "option_3"}]}}\' \\\n  -v -H "Authorization: Bearer {access_token}"\n```\n#### Allowed for\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OrganizationFieldsOrganizationFieldId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/organization_fields/{organization_field_id}',
    tags: ['Organization Fields'],
    summary: 'Delete Organization Field',
    description: '#### Allowed for\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      organization_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2OrganizationFieldsReorder = os
  .route({
    method: 'PUT',
    path: '/api/v2/organization_fields/reorder',
    tags: ['Organization Fields'],
    summary: 'Reorder Organization Field',
    description: '#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(OrganizationFieldsReorderRequestSchema)
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationMemberships = os
  .route({
    method: 'GET',
    path: '/api/v2/organization_memberships',
    tags: ['Organization Memberships'],
    summary: 'List Memberships',
    description:
      'Returns a list of organization memberships for the account, user or organization in question.\n\n**Note**: When returning organization memberships for a user, organization memberships are sorted with the default organization first, and then by organization name.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n- Agents\n- End users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .output(OrganizationMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OrganizationMemberships = os
  .route({
    method: 'POST',
    path: '/api/v2/organization_memberships',
    tags: ['Organization Memberships'],
    summary: 'Create Membership',
    description:
      'Assigns a user to a given organization. Returns an error with status 422 if the user is already assigned to the organization.\n\n#### Allowed For\n\n* Admins\n* Agents when creating a new organization membership for an end user\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(OrganizationMembershipRequestSchema)
  .output(OrganizationMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationMembershipsOrganizationMembershipId = os
  .route({
    method: 'GET',
    path: '/api/v2/organization_memberships/{organization_membership_id}',
    tags: ['Organization Memberships'],
    summary: 'Show Membership',
    description: '#### Allowed for\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OrganizationMembershipsOrganizationMembershipId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/organization_memberships/{organization_membership_id}',
    tags: ['Organization Memberships'],
    summary: 'Delete Membership',
    description:
      'Immediately removes a user from an organization and schedules a job to unassign all working tickets currently assigned to the user and organization combination. The `organization_id` of the unassigned tickets is set to null.\n\n#### Allowed for\n\n* Admins\n* Agents when deleting an organization membership for an end user\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      organization_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OrganizationMembershipsCreateMany = os
  .route({
    method: 'POST',
    path: '/api/v2/organization_memberships/create_many',
    tags: ['Organization Memberships'],
    summary: 'Create Many Memberships',
    description:
      "Accepts an array of up to 100 organization membership objects.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n* Admins\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(OrganizationMembershipCreateManyRequestSchema)
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OrganizationMembershipsDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/organization_memberships/destroy_many',
    tags: ['Organization Memberships'],
    summary: 'Bulk Delete Memberships',
    description:
      "Immediately removes a user from an organization and schedules a job to unassign all working tickets currently assigned to the user and organization combination. The `organization_id` of the unassigned tickets is set to null.\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ids: v.optional(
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
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationMergesOrganizationMergeId = os
  .route({
    method: 'GET',
    path: '/api/v2/organization_merges/{organization_merge_id}',
    tags: ['Organizations'],
    summary: 'Show Organization Merge',
    description:
      'Retrieves the details of a specific organization merge operation. This endpoint is useful for obtaining the status and outcome of a merge that was previously initiated. It provides information such as the winning and losing organization IDs, the status of the merge, and the associated URLs.\n\nThis endpoint can be used to determine if a merge is still in progress, has completed successfully, or has encountered an error.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(v.object({ organization_merge_id: v.string() }))
  .output(OrganizationMergeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v2/organization_subscriptions',
    tags: ['Organization Subscriptions'],
    summary: 'List Organization Subscriptions',
    description:
      '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n* End users\n\nFor end users, the response will only list the subscriptions created by the requesting end user.',
    successDescription: 'Successful response',
  })
  .output(OrganizationSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OrganizationSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v2/organization_subscriptions',
    tags: ['Organization Subscriptions'],
    summary: 'Create Organization Subscription',
    description:
      "#### Allowed For:\n\n* Agents\n* End users\n\nEnd users can only subscribe to shared organizations in which they're members.",
    successDescription: 'Successful response',
  })
  .input(OrganizationSubscriptionCreateRequestSchema)
  .output(OrganizationSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationSubscriptionsOrganizationSubscriptionId = os
  .route({
    method: 'GET',
    path: '/api/v2/organization_subscriptions/{organization_subscription_id}',
    tags: ['Organization Subscriptions'],
    summary: 'Show Organization Subscription',
    description:
      '#### Allowed For:\n\n* Agents\n* End users\n\nFor end users, the response will only list the subscriptions created by the requesting end user.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      organization_subscription_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OrganizationSubscriptionsOrganizationSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/organization_subscriptions/{organization_subscription_id}',
    tags: ['Organization Subscriptions'],
    summary: 'Delete Organization Subscription',
    description: '#### Allowed For:\n\n* Agents\n* End users',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      organization_subscription_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Organizations = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations',
    tags: ['Organizations'],
    summary: 'List Organizations',
    description:
      '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents, with certain restrictions\n\nIf the agent has a custom agent role that restricts their access to only users in their own organization, a 403 Forbidden error is returned. See [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help.\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(OrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Organizations = os
  .route({
    method: 'POST',
    path: '/api/v2/organizations',
    tags: ['Organizations'],
    summary: 'Create Organization',
    description:
      'You must provide a unique `name` for each organization. Normally\nthe system doesn\'t allow records to be created with identical names.\nHowever, a race condition can occur if you make two or more identical\nPOSTs very close to each other, causing the records to have identical\norganization names.\n\n**Note**: Leading and trailing whitespace in `name` is automatically trimmed before validation. This means that names differing only by whitespace are treated as duplicates. For example, "API Company" and "API Company " are considered the same name.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage organizations (Enterprise only)\n',
    successStatus: 201,
  })
  .input(CreateOrganizationRequestSchema)
  .output(OrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}',
    tags: ['Organizations'],
    summary: 'Show Organization',
    description: '#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(OrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2OrganizationsOrganizationId = os
  .route({
    method: 'PUT',
    path: '/api/v2/organizations/{organization_id}',
    tags: ['Organizations'],
    summary: 'Update Organization',
    description:
      '#### Allowed For\n\n* Admins\n* Agents\n\nAgents with no permissions restrictions can only update "notes" on organizations.\n\n**Note:** Updating an organization\'s `domain_names` property overwrites all existing `domain_names` values. To prevent this, submit a complete list of `domain_names` for the organization in your request.\n\n#### Example Request\n\n```js\n{\n  "organization": {\n    "notes": "Something interesting"\n  }\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      organization: v.optional(OrganizationUpdateInputSchema),
    }),
  )
  .output(OrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OrganizationsOrganizationId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/organizations/{organization_id}',
    tags: ['Organizations'],
    summary: 'Delete Organization',
    description:
      '#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage organizations (Enterprise only)\n',
    successStatus: 204,
    successDescription: 'No Content Response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OrganizationsOrganizationIdMerge = os
  .route({
    method: 'POST',
    path: '/api/v2/organizations/{organization_id}/merge',
    tags: ['Organizations'],
    summary: 'Merge Organization With Another Organization',
    description:
      'Merges two organizations by moving all users, tickets, and domain names from the organization specified by `{organization_id}` to the organization specified by `winner_id`. After the merge:\n\n- The "losing" organization will be deleted.\n- Other organization fields and their values will not be carried over to the "winning" organization.\n- The merge operation creates an `Organization Merge` record which contains a status indicating the progress of the merge.\n\n**Note**: This operation is irreversible.\n\n#### Merge Statuses\n\n| Status | Description |\n|--------|-------------|\n| new | A job has been queued to merge the two organizations. |\n| in progress | The job to merge the two organizations has started. |\n| error | An error occurred during the merge job. The merge can be retried by repeating the API call. | \n| complete | The merge has been completed successfully. |\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdMerges = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/merges',
    tags: ['Organizations'],
    summary: 'List Organization Merges',
    description:
      'Retrieves a list of all organization merge operations associated with a given organization. This endpoint allows you to track the history of merge actions for an organization, including ongoing and completed merges.\n\nEach entry in the list contains details such as the ID of the merge, the winning and losing organization IDs, the current status of the merge, and a URL to access the `Organization Merge` record.\n\n#### Pagination\n\n- Cursor pagination is used for this endpoint.\n- A maximum of 100 records can be returned per page.\n\nSee [Pagination](/api-reference/introduction/pagination/) for more details.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationMergeListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdOrganizationMemberships = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/organization_memberships',
    tags: ['Organization Memberships'],
    summary: 'List Organization Memberships by Organization',
    description:
      'Returns a list of organization memberships for the account, user or organization in question.\n\n**Note**: When returning organization memberships for a user, organization memberships are sorted with the default organization first, and then by organization name.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n- Agents\n- End users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdRelated = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/related',
    tags: ['Organizations'],
    summary: "Show Organization's Related Information",
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationsRelatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdRequests = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/requests',
    tags: ['Requests'],
    summary: 'List Organization Requests',
    description:
      'Returns a list of requests for a specific organization.\n\n#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
    }),
  )
  .output(RequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/subscriptions',
    tags: ['Organization Subscriptions', 'Organizations'],
    summary: 'List Subscriptions By Organization',
    description:
      'Returns a list of organization subscriptions for a specific organization.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n* End users\n\nFor end users, the response will only list the subscriptions created by the requesting end user.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdTags = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/tags',
    tags: ['Tags'],
    summary: 'List Organization Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TagsByObjectIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OrganizationsOrganizationIdTags = os
  .route({
    method: 'POST',
    path: '/api/v2/organizations/{organization_id}/tags',
    tags: ['Tags'],
    summary: 'Set Organization Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2OrganizationsOrganizationIdTags = os
  .route({
    method: 'PUT',
    path: '/api/v2/organizations/{organization_id}/tags',
    tags: ['Tags'],
    summary: 'Add Organization Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OrganizationsOrganizationIdTags = os
  .route({
    method: 'DELETE',
    path: '/api/v2/organizations/{organization_id}/tags',
    tags: ['Tags'],
    summary: 'Remove Organization Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TagsByObjectIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdTickets = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/tickets',
    tags: ['Tickets'],
    summary: 'List Organization Tickets',
    description:
      'Returns a list of tickets for a specific organization.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'List tickets',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdTicketsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/tickets/count',
    tags: ['Tickets'],
    summary: 'Count Organization Tickets',
    description:
      'Returns an approximate count of tickets for a specific organization. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents\n',
    successDescription: 'Count of tickets',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdUsers = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/users',
    tags: ['Users'],
    summary: 'List Organization Users',
    description:
      'Returns a list of users for a specific organization.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      role: v.optional(v.string()),
      'role[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      permission_set: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      external_id: v.optional(v.string()),
      sort_by: v.optional(v.picklist(['id', 'name', 'created_at', 'updated_at'])),
      sort_order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsOrganizationIdUsersCount = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/{organization_id}/users/count',
    tags: ['Users'],
    summary: 'Count Organization Users',
    description:
      "Returns an approximate count of users for a specific organization. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe response includes a `refreshed_at` property in a `count` object that contains a timestamp indicating when the count was last updated.\n\n**Note**: When the count exceeds 100,000, the `refreshed_at` property may occasionally be null.\nThis indicates that the count is being updated in the background. The `count` object's `value` property is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      role: v.optional(v.string()),
      'role[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      permission_set: v.optional(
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
  .output(CountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsAutocomplete = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/autocomplete',
    tags: ['Organizations'],
    summary: 'Autocomplete Organizations',
    description:
      'Returns an array of organizations whose name starts with the\nvalue specified in the `name` parameter.\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      name: v.string(),
      field_id: v.optional(v.string()),
      source: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(OrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/count',
    tags: ['Organizations'],
    summary: 'Count Organizations',
    description:
      'Returns an approximate count of organizations. If the count exceeds\n100,000, it is updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates\nwhen the count was last updated.\n\nWhen the count exceeds 100,000, the `refreshed_at` property may\noccasionally be null. This indicates that the count is being\nupdated in the background and the `value` property of the `count` object is limited to\n100,000 until the update is complete.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(CountOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OrganizationsCreateMany = os
  .route({
    method: 'POST',
    path: '/api/v2/organizations/create_many',
    tags: ['Organizations'],
    summary: 'Create Many Organizations',
    description:
      "Accepts an array of up to 100 organization objects.\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents, with restrictions applying on certain actions\n",
    successDescription: 'Success response',
  })
  .input(CreateManyOrganizationsRequestSchema)
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2OrganizationsCreateOrUpdate = os
  .route({
    method: 'POST',
    path: '/api/v2/organizations/create_or_update',
    tags: ['Organizations'],
    summary: 'Create Or Update Organization',
    description:
      "Creates an organization if it doesn't already exist, or updates\nan existing organization. Using this method means one less call\nto check if an organization exists before creating it. You need\nto specify the id or external id when updating\nan organization to avoid a duplicate error response. Name is\nnot available as a matching criteria.\n\n#### Allowed For\n\n* Agents, with restrictions on certain actions\n",
    successDescription: 'Success response',
  })
  .input(CreateOrUpdateOrganizationRequestSchema)
  .output(OrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2OrganizationsDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/organizations/destroy_many',
    tags: ['Organizations'],
    summary: 'Bulk Delete Organizations',
    description:
      "Accepts a comma-separated list of up to 100 organization ids or external ids.\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage organizations (Enterprise only)\n",
    successDescription: 'Success response',
  })
  .input(v.object({ ids: v.optional(v.string()), external_ids: v.optional(v.string()) }))
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/search',
    tags: ['Organizations'],
    summary: 'Search Organizations',
    description:
      "Returns an array of organizations matching the criteria. You may search by an organization's `external_id` or `name`, but not both:\n\n#### Searching by `external_id`\n\nIf you set the `external_id` value of an organization to associate it to an external record, you can use it to search for the organization.\n\nFor an organization to be returned, its `external_id` must exactly match the value provided (case insensitive).\n\n#### Searching by `name`\n\nFor an organization to be returned, its `name` must exactly match the value provided (case insensitive).\n\n#### Allowed For:\n\n* Admins\n* Agents assigned to a custom role with permissions to add or modify organizations (Enterprise only)\n\nSee [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help.\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      external_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(OrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OrganizationsShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/organizations/show_many',
    tags: ['Organizations'],
    summary: 'Show Many Organizations',
    description:
      'Accepts a comma-separated list of up to 100 organization ids or external ids.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ ids: v.optional(v.string()), external_ids: v.optional(v.string()) }))
  .output(OrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2OrganizationsUpdateMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/organizations/update_many',
    tags: ['Organizations'],
    summary: 'Update Many Organizations',
    description:
      'Bulk or batch updates up to 100 organizations.\n\n#### Bulk update\n\nTo make the same change to multiple organizations, use the following endpoint and data format:\n\n`https://{subdomain}.zendesk.com/api/v2/organizations/update_many?ids=1,2,3`\n\n```js\n{\n  "organization": {\n    "notes": "Priority"\n  }\n}\n```\n\n#### Batch update\n\nTo make different changes to multiple organizations, use the following endpoint and data format:\n\n`https://{subdomain}.zendesk.com/api/v2/organizations/update_many`\n\n```js\n{\n  "organizations": [\n    { "id": 1, "notes": "Priority" },\n    { "id": 2, "notes": "Normal" }\n  ]\n}\n```\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job\'s completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins\n* Agents\n\nAgents with no permissions restrictions can only update "notes" on organizations.\n',
    successDescription: 'Success response',
  })
  .input(v.object({ ids: v.optional(v.string()), external_ids: v.optional(v.string()) }))
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Problems = os
  .route({
    method: 'GET',
    path: '/api/v2/problems',
    tags: ['Tickets'],
    summary: 'List Ticket Problems',
    description:
      'The response is always ordered by `updated_at` in descending order\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ListTicketProblemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ProblemsAutocomplete = os
  .route({
    method: 'POST',
    path: '/api/v2/problems/autocomplete',
    tags: ['Tickets'],
    summary: 'Autocomplete Problems',
    description:
      'Returns tickets whose type is "problem" and whose subject contains the string specified in the `text` parameter.\n\nYou can specify the `text` parameter in the request body rather than the query string. Example:\n\n`{"text": "fire"}`\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Successful response',
  })
  .input(v.object({ text: v.optional(v.string()) }))
  .output(ListTicketProblemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PushNotificationDevicesDestroyMany = os
  .route({
    method: 'POST',
    path: '/api/v2/push_notification_devices/destroy_many',
    tags: ['Push Notification Devices'],
    summary: 'Bulk Unregister Push Notification Devices',
    description:
      'Unregisters the mobile devices that are receiving push notifications. Specify the devices as an array of mobile device tokens.\n\n#### Allowed for\n\n* Admins',
    successDescription: 'Successful response',
  })
  .input(PushNotificationDevicesRequestSchema)
  .output(v.pipe(v.string(), v.description('empty'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Queues = os
  .route({
    method: 'GET',
    path: '/api/v2/queues',
    tags: ['Omnichannel Routing Queues'],
    summary: 'List queues',
    description: 'Returns all active queues for an account.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .output(QueuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Queues = os
  .route({
    method: 'POST',
    path: '/api/v2/queues',
    tags: ['Omnichannel Routing Queues'],
    summary: 'Create Queue',
    description:
      'Creates a queue. Accepts a JSON queue definition as the request body.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(QueueRequestSchema)
  .output(QueueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2QueuesQueueId = os
  .route({
    method: 'GET',
    path: '/api/v2/queues/{queue_id}',
    tags: ['Omnichannel Routing Queues'],
    summary: 'Show Queue',
    description: 'Returns a queue for the given queue id.\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ queue_id: v.string() }))
  .output(QueueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2QueuesQueueId = os
  .route({
    method: 'PUT',
    path: '/api/v2/queues/{queue_id}',
    tags: ['Omnichannel Routing Queues'],
    summary: 'Update Queue',
    description:
      'Updates the queue definition for a given queue id.\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(v.object({ queue_id: v.string(), queue: QueueUpdateInputSchema }))
  .output(QueueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2QueuesQueueId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/queues/{queue_id}',
    tags: ['Omnichannel Routing Queues'],
    summary: 'Delete Queue',
    description: 'Deletes the queue and related records.\n#### Allowed For\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ queue_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2QueuesDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/queues/definitions',
    tags: ['Omnichannel Routing Queues'],
    summary: 'List Queue Definitions',
    description:
      'Returns the definitions of the queues and the\ndefinitions of the conditions under which a queue can execute. The\ndefinition of the action includes a title ("Status"), a type ("list"), and\npossible values. The definition of the condition includes the same fields\nas well as the possible operators.\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .output(DefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2QueuesOrder = os
  .route({
    method: 'PATCH',
    path: '/api/v2/queues/order',
    tags: ['Omnichannel Routing Queues'],
    summary: 'Reorder Queues',
    description:
      'Alters the evaluation order of OCR queues in the account.\nThe evaluation order is set in a `queue_ids` array in the request body.\n\nYou must include every queue id in your account to reorder the OCR queues. If not, the endpoint will return 400 Bad Request.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 204,
  })
  .input(QueuesReorderRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RecipientAddresses = os
  .route({
    method: 'GET',
    path: '/api/v2/recipient_addresses',
    tags: ['Support Addresses'],
    summary: 'List Support Addresses',
    description:
      'Lists all the support addresses for the account.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .output(SupportAddressesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2RecipientAddresses = os
  .route({
    method: 'POST',
    path: '/api/v2/recipient_addresses',
    tags: ['Support Addresses'],
    summary: 'Create Support Address',
    description:
      "Adds a Zendesk or external support address to your account.\n\nTo add a Zendesk address, use the following syntax: `{local-part}@{accountname}.zendesk.com`.\nExample: 'sales-team@example.zendesk.com'. The [local-part](https://en.wikipedia.org/wiki/Email_address#Local-part) can be anything you like.\n\nTo add an external email address such as help@omniwearshop.com, the email must already exist and you must set up forwarding on your email server. The exact steps depend on your mail server. See [Forwarding incoming email to Zendesk Support](https://support.zendesk.com/hc/en-us/articles/4408836514202). After setting up forwarding, run the [Verify Support Address Forwarding](#verify-support-address-forwarding) endpoint. The address won't work in Zendesk Support until it's been verified.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to manage channels and extensions. See the system permissions in [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help\n",
    successStatus: 201,
    successDescription: 'Created response',
  })
  .output(SupportAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RecipientAddressesSupportAddressId = os
  .route({
    method: 'GET',
    path: '/api/v2/recipient_addresses/{support_address_id}',
    tags: ['Support Addresses'],
    summary: 'Show Support Address',
    description: '#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      support_address_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SupportAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2RecipientAddressesSupportAddressId = os
  .route({
    method: 'PUT',
    path: '/api/v2/recipient_addresses/{support_address_id}',
    tags: ['Support Addresses'],
    summary: 'Update Support Address',
    description:
      "Updates an existing support address for your account.\n\nYou can't use this endpoint to update a support address's `email` property.\nInstead, you can create a new address using the [Create Support\nAddress](#create-support-address) endpoint.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to manage channels and extensions. See the system permissions in [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      support_address_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SupportAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2RecipientAddressesSupportAddressId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/recipient_addresses/{support_address_id}',
    tags: ['Support Addresses'],
    summary: 'Delete Support Address',
    description:
      'Deletes a support address.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to manage channels and extensions. See the system permissions in [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      support_address_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2RecipientAddressesSupportAddressIdVerify = os
  .route({
    method: 'PUT',
    path: '/api/v2/recipient_addresses/{support_address_id}/verify',
    tags: ['Support Addresses'],
    summary: 'Verify Support Address Forwarding',
    description:
      'Sends a test email to the specified support address to verify that email forwarding for the address works. An external support address won\'t work in Zendesk Support until it\'s verified.\n\n**Note**: You don\'t need to verify Zendesk system support addresses.\n\nThe endpoint takes the following body: `{"type": "forwarding"}`. The value of the `type` property defaults to "forwarding" if none is specified, but the values "spf" and "dns" are also accepted.\n\nUse this endpoint after [adding](#create-support-address) an external support address to Zendesk Support and setting up forwarding on your email server. See [Forwarding incoming email to Zendesk Support](https://support.zendesk.com/hc/en-us/articles/4408836514202).\n\nThe endpoint doesn\'t return the results of the test. Instead, use the [Show Support Address](#show-support-address) endpoint to check that the `forwarding_status` property is "verified".\n\nOther verification checks can also be performed using this API. These include SPF checks and DNS checks.\n\nWhen calling the endpoint with `type` set to "spf", it will queries the DNS records to check that the SPF records for Zendesk are present for outbound emails.\n\nWhen calling the endpoint with `type` set to "dns", it runs checks on your CNAME records to make sure they are set up properly in your DNS.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to manage channels and extensions. See the system permissions in [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      support_address_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RelationshipsDefinitionsTargetType = os
  .route({
    method: 'GET',
    path: '/api/v2/relationships/definitions/{target_type}',
    tags: ['Lookup Relationships'],
    summary: 'Filter Definitions',
    description:
      "Returns filter definitions based on the given target type.  Target types\ninclude users (zen:user), tickets (zen:ticket), organizations (zen:organization), or custom objects (zen:custom_object:CUSTOM_OBJECT_KEY).\nThe returned filter definitions are the options that you can use to build a custom field or ticket field's\n`relationship_filter`.\n",
    successDescription: 'Success response',
  })
  .input(v.object({ target_type: v.string(), source_type: v.optional(v.string()) }))
  .output(RelationshipFilterDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RemoteAuthentications = os
  .route({
    method: 'GET',
    path: '/api/v2/remote_authentications',
    tags: ['Remote Authentications'],
    summary: 'List Remote Authentications',
    description: '#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      brand_id: v.optional(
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
  .output(RemoteAuthenticationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Requests = os
  .route({
    method: 'GET',
    path: '/api/v2/requests',
    tags: ['Requests'],
    summary: 'List Requests',
    description:
      '#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### High volume requests\n\nRequesting a large number of tickets may return intermittent "503 Service Unavailable" errors. Workarounds:\n\n- Use cursor pagination with a smaller page size. Example: GET /api/v2/requests?page[size]=100. If you continue to see timeouts, try a smaller value, such as 50 or 25. \n- Use [Search Requests](/api-reference/ticketing/tickets/ticket-requests/#search-requests) instead.  \n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      status: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(RequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Requests = os
  .route({
    method: 'POST',
    path: '/api/v2/requests',
    tags: ['Requests'],
    summary: 'Create Request',
    description:
      "Accepts a `request` object that sets one or more properties.\n\n#### Allowed for\n\n* End users\n* Anonymous users (rate limit of 5 requests per hour for [trial accounts](/documentation/developer-tools/getting-started/getting-a-trial-or-sponsored-account-for-development/))\n\n#### Additional properties\n\nIn addition to the writable request properties in the [JSON Format table](#json-format) above, you can set the following properties when creating a request.\n\n| Name                | Type   | Mandatory | Comment\n| ----------------    | -------| --------- | -------\n| comment             | object | yes       | Describes the problem, incident, question, or task. See [Request comments](#request-comments)\n| collaborators       | array  | no        | Adds collaborators (cc's) to the request. An email notification is sent to them when the ticket is created. See [Setting collaborators](/documentation/ticketing/managing-tickets/creating-and-managing-requests#setting-collaborators)\n| requester           | object | yes*      | \\*Required for anonymous requests. Specifies the requester of the anonymous request. See [Creating anonymous requests](/documentation/ticketing/managing-tickets/creating-and-managing-requests#creating-anonymous-requests)\n\n#### Creating follow-up requests\n\nOnce a ticket is closed (as distinct from solved), it can't be reopened. However, you can create a new request that references the closed ticket. To create the follow-up request, include a `via_followup_source_id` property in the `request` object that specifies the closed ticket. The parameter only works with closed tickets. It has no effect with other tickets.\n",
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(RequestCreateRequestSchema)
  .output(RequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RequestsRequestId = os
  .route({
    method: 'GET',
    path: '/api/v2/requests/{request_id}',
    tags: ['Requests'],
    summary: 'Show Request',
    description:
      '#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| users            | The email ccs for a request by side-loading users\n\n#### Allowed For\n\n* End Users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      request_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(RequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2RequestsRequestId = os
  .route({
    method: 'PUT',
    path: '/api/v2/requests/{request_id}',
    tags: ['Requests'],
    summary: 'Update Request',
    description:
      'Updates a request with a comment or collaborators (cc\'s). The end user who created the request can also use it to mark the request as solved. The endpoint can\'t be used to update other request attributes.\n\n#### Writable properties\nThis endpoint can only update the following properties in the request.\n\n| Name                     | Type    | Required | Description                                          |\n| ------------------------ | ------- | -------- | ---------------------------------------------------- |\n| comment                  | object  | no       | Adds a comment to the request. See [Request comments](#request-comments) |\n| solved                   | boolean | no       | Marks the request as solved. Example: `{"request": {"solved": "true"}}`. End users can mark requests as solved only if the request\'s `can_be_solved_by_me` property is true. The property is true only when the ticket is assigned to an agent and the ticket type is not a problem but a question, task, or incident |\n| additional_collaborators | array   | no       | Adds collaborators to the request. An email notification is sent to them when the ticket is updated. See [Adding collaborators](/documentation/ticketing/managing-tickets/creating-and-managing-requests#adding-collaborators) |\n\n#### Allowed For\n\n* End users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      request_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      request: v.optional(RequestUpdateInputSchema),
    }),
  )
  .output(RequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RequestsRequestIdComments = os
  .route({
    method: 'GET',
    path: '/api/v2/requests/{request_id}/comments',
    tags: ['Requests'],
    summary: 'Listing Comments',
    description:
      '#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Sorting\n\nBy default, comments are sorted by creation date in ascending order.\n\nWhen using cursor pagination, use the following parameter to change the sort order:\n\n| Name   | Type   | Required | Comments\n| ------ | ------ | -------- | --------\n| `sort` | string | no       | Possible values are "created_at" (ascending order) or "-created_at" (descending order)\n\nWhen using offset pagination, use the following parameters to change the sort order:\n\n| Name         | Type   | Required | Comments\n| ------------ | ------ | -------- | --------\n| `sort_by`    | string | no       | One of `created_at`, `updated_at`\n| `sort_order` | string | no       | One of `asc`, `desc`\n\n#### Allowed For\n\n* End Users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      request_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      since: v.optional(v.string()),
      role: v.optional(v.string()),
    }),
  )
  .output(TicketCommentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RequestsRequestIdCommentsTicketCommentId = os
  .route({
    method: 'GET',
    path: '/api/v2/requests/{request_id}/comments/{ticket_comment_id}',
    tags: ['Requests'],
    summary: 'Getting Comments',
    description: '#### Allowed For\n\n* End Users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      request_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_comment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketCommentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RequestsCcd = os
  .route({
    method: 'GET',
    path: '/api/v2/requests/ccd',
    tags: ['Requests'],
    summary: 'List CCD Requests',
    description:
      "Lists requests where the authenticated end user is CC'd.\n\n#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n",
    successDescription: 'Success response',
  })
  .input(v.object({ sort_by: v.optional(v.string()), sort_order: v.optional(v.string()) }))
  .output(RequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RequestsOpen = os
  .route({
    method: 'GET',
    path: '/api/v2/requests/open',
    tags: ['Requests'],
    summary: 'List Open Requests',
    description:
      'Lists requests with the "open" status for the authenticated end user.\n\n#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(v.object({ sort_by: v.optional(v.string()), sort_order: v.optional(v.string()) }))
  .output(RequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RequestsSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/requests/search',
    tags: ['Requests'],
    summary: 'Search Requests',
    description:
      'Examples:\n\n* `GET /api/v2/requests/search?query=printer`\n* `GET /api/v2/requests/search?query=printer&organization_id=1`\n* `GET /api/v2/requests/search?query=printer&cc_id=true`\n* `GET /api/v2/requests/search?query=printer&status=hold,open`\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Results limit\n\nThe Search Requests endpoint returns up to 1,000 results per query, with a maximum of 100 results per page. See [Pagination](/api-reference/ticketing/introduction/#pagination). If you request a page past the limit (`page=11` at 100 results per page), a 422 Insufficient Resource Error is returned.\n\n#### Allowed For\n\n* End Users\n',
    successDescription: 'Success response',
  })
  .input(v.object({ query: v.optional(v.string()) }))
  .output(RequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RequestsSolved = os
  .route({
    method: 'GET',
    path: '/api/v2/requests/solved',
    tags: ['Requests'],
    summary: 'List Solved Requests',
    description:
      'Lists requests with the "solved" status for the authenticated end user.\n\n#### Allowed for\n\n* End Users\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(v.object({ sort_by: v.optional(v.string()), sort_order: v.optional(v.string()) }))
  .output(RequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ResourceCollections = os
  .route({
    method: 'GET',
    path: '/api/v2/resource_collections',
    tags: ['Resource Collections'],
    summary: 'List Resource Collections',
    description: 'Lists resource collections for the account.\n\n#### Allowed for\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(ResourceCollectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ResourceCollections = os
  .route({
    method: 'POST',
    path: '/api/v2/resource_collections',
    tags: ['Resource Collections'],
    summary: 'Create Resource Collection',
    description:
      'Creates a resource collection from a provided `payload` object. The `payload` object is specified the same way as the content of a requirements.json file in a Zendesk app. See [Specifying Apps Requirements](/documentation/apps/app-developer-guide/apps_requirements/) in the Zendesk Apps framework docs.\n\nThe response includes a [job\nstatus](/api-reference/ticketing/ticket-management/job_statuses/) for creation of the specified resources.\n\n#### Allowed for\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ResourceCollectionsResourceCollectionId = os
  .route({
    method: 'GET',
    path: '/api/v2/resource_collections/{resource_collection_id}',
    tags: ['Resource Collections'],
    summary: 'Show Resource Collection',
    description:
      'Retrieves details for a specified resource collection.\n\n#### Allowed for\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      resource_collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ResourceCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ResourceCollectionsResourceCollectionId = os
  .route({
    method: 'PUT',
    path: '/api/v2/resource_collections/{resource_collection_id}',
    tags: ['Resource Collections'],
    summary: 'Update Resource Collection',
    description:
      'Updates a resource collection using a provided `payload` object. The `payload` object  is specified the same way as the content of a requirements.json file in a Zendesk app. See [Specifying Apps Requirements](/documentation/apps/app-developer-guide/apps_requirements/) in the Zendesk Apps framework docs.\n\nThe response includes a [job\nstatus](/api-reference/ticketing/ticket-management/job_statuses/) for the resource updates.\n\n#### Allowed for\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      resource_collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ResourceCollectionsResourceCollectionId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/resource_collections/{resource_collection_id}',
    tags: ['Resource Collections'],
    summary: 'Delete Resource Collection',
    description:
      "Deletes a specified resource collection.\n\nThe response includes a [job\nstatus](/api-reference/ticketing/ticket-management/job_statuses/) for deletion of the collection's resources.\n\n#### Allowed for\n\n* Admins\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      resource_collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RoutingAgentsUserIdInstanceValues = os
  .route({
    method: 'GET',
    path: '/api/v2/routing/agents/{user_id}/instance_values',
    tags: ['Skill Based Routing'],
    summary: 'List Agent Attribute Values',
    description:
      'Returns an attribute value.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SkillBasedRoutingAttributeValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2RoutingAgentsUserIdInstanceValues = os
  .route({
    method: 'POST',
    path: '/api/v2/routing/agents/{user_id}/instance_values',
    tags: ['Skill Based Routing'],
    summary: 'Set Agent Attribute Values',
    description:
      'Adds the specified attributes if no attributes exists, or replaces all existing attributes with the specified attributes.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RoutingAgentsInstanceValues = os
  .route({
    method: 'GET',
    path: '/api/v2/routing/agents/instance_values',
    tags: ['Skill Based Routing'],
    summary: 'List Attribute Values for Many Agents',
    description:
      "Accepts a comma-separated list of up to 100 agent ids and returns attribute values for each agent in the list.\n\n#### Allowed For\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n\n#### Pagination\n* [Cursor pagination](/api-reference/introduction/pagination/#cursor-pagination) only.\nNote: `page[before]` and `page[after]` can't be used together in the same request.\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      'filter[agent_ids]': v.string(),
      'page[before]': v.optional(v.string()),
      'page[after]': v.optional(v.string()),
      'page[size]': v.optional(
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
      ),
    }),
  )
  .output(ManySkillBasedRoutingAttributeValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2RoutingAgentsInstanceValuesJobs = os
  .route({
    method: 'POST',
    path: '/api/v2/routing/agents/instance_values/jobs',
    tags: ['Skill Based Routing', 'Job Statuses'],
    summary: 'Bulk Set Agent Attribute Values Jobs',
    description:
      'Adds, replaces or removes multiple attributes for up to 100 agents.\n\n#### Allowed For\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n\n#### Available Parameters\n\nThe request takes a data object with the following properties:\n| Name       | Type   | Required | Description                                                                                                                                                                                                                                       |\n| ---------- | ------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| action     | string | true     | The action to perform on the attribute values. One of the following: "upsert", "update", "delete"                                                                                                                                                 |\n| attributes | object | true     | The attribute values to update. See [Attribute Values](#attribute-values). `agent_skill_priority` is optional. If not provided, it keeps the current priority or defaults to `NORMAL` when adding new attribute values.                           |\n| items      | array  | true     | The list of agent ids                                                                                                                                                                                                                             |\n\nAction can be one of the following:\n  * upsert: Adds new attribute values to the agents\n  * update: Replaces all the current attribute values of the agents with the new values\n  * delete: Removes specified attribute values from the agents\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job\'s completion.\n',
    successDescription: 'Success response',
  })
  .input(BulkSkillBasedRoutingAttributeValuesRequestSchema)
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RoutingAttributes = os
  .route({
    method: 'GET',
    path: '/api/v2/routing/attributes',
    tags: ['Skill Based Routing'],
    summary: 'List Account Attributes',
    description:
      'Returns a list of attributes for the account.\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| attribute_values | The attribute values available on the account\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
    successDescription: 'Success response',
  })
  .input(v.object({ include: v.optional(v.string()) }))
  .output(SkillBasedRoutingAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2RoutingAttributes = os
  .route({
    method: 'POST',
    path: '/api/v2/routing/attributes',
    tags: ['Skill Based Routing'],
    summary: 'Create Attribute',
    description:
      'Creates an attribute.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .output(SkillBasedRoutingAttributeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RoutingAttributesAttributeId = os
  .route({
    method: 'GET',
    path: '/api/v2/routing/attributes/{attribute_id}',
    tags: ['Skill Based Routing'],
    summary: 'Show Attribute',
    description:
      'Returns an attribute.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
    successDescription: 'Success response',
  })
  .input(v.object({ attribute_id: v.string() }))
  .output(SkillBasedRoutingAttributeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2RoutingAttributesAttributeId = os
  .route({
    method: 'PUT',
    path: '/api/v2/routing/attributes/{attribute_id}',
    tags: ['Skill Based Routing'],
    summary: 'Update Attribute',
    description:
      'Updates an attribute.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
    successDescription: 'Success response',
  })
  .input(v.object({ attribute_id: v.string() }))
  .output(SkillBasedRoutingAttributeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2RoutingAttributesAttributeId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/routing/attributes/{attribute_id}',
    tags: ['Skill Based Routing'],
    summary: 'Delete Attribute',
    description:
      'Deletes an attribute.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(v.object({ attribute_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RoutingAttributesAttributeIdValues = os
  .route({
    method: 'GET',
    path: '/api/v2/routing/attributes/{attribute_id}/values',
    tags: ['Skill Based Routing'],
    summary: 'List Attribute Values for an Attribute',
    description:
      'Returns a list of attribute values for a provided attribute.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
    successDescription: 'Success response',
  })
  .input(v.object({ attribute_id: v.string() }))
  .output(SkillBasedRoutingAttributeValuesWithoutPriorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2RoutingAttributesAttributeIdValues = os
  .route({
    method: 'POST',
    path: '/api/v2/routing/attributes/{attribute_id}/values',
    tags: ['Skill Based Routing'],
    summary: 'Create Attribute Value',
    description:
      'Creates an attribute value.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(v.object({ attribute_id: v.string() }))
  .output(SkillBasedRoutingAttributeValueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RoutingAttributesAttributeIdValuesAttributeValueId = os
  .route({
    method: 'GET',
    path: '/api/v2/routing/attributes/{attribute_id}/values/{attribute_value_id}',
    tags: ['Skill Based Routing'],
    summary: 'Show Attribute Value',
    description:
      'Returns an attribute value.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
    successDescription: 'Success response',
  })
  .input(v.object({ attribute_id: v.string(), attribute_value_id: v.string() }))
  .output(SkillBasedRoutingAttributeValueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2RoutingAttributesAttributeIdValuesAttributeValueId = os
  .route({
    method: 'PUT',
    path: '/api/v2/routing/attributes/{attribute_id}/values/{attribute_value_id}',
    tags: ['Skill Based Routing'],
    summary: 'Update Attribute Value',
    description:
      'Updates the name and ticket conditions of a skill. When a ticket is created, the skill is applied to a ticket  if the ticket meets the specified condition or conditions. See the [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference/) for more information.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
    successDescription: 'Success response',
  })
  .input(v.object({ attribute_id: v.string(), attribute_value_id: v.string() }))
  .output(SkillBasedRoutingAttributeValueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2RoutingAttributesAttributeIdValuesAttributeValueId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/routing/attributes/{attribute_id}/values/{attribute_value_id}',
    tags: ['Skill Based Routing'],
    summary: 'Delete Attribute Value',
    description:
      'Deletes an attribute value.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(v.object({ attribute_id: v.string(), attribute_value_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2RoutingAttributesAttributeIdValuesAttributeValueId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/routing/attributes/{attribute_id}/values/{attribute_value_id}',
    tags: ['Skill Based Routing'],
    summary: 'Update Attribute Value',
    description:
      'Updates the name and ticket conditions of a skill. When a ticket is created, the skill is applied to a ticket  if the ticket meets the specified condition or conditions. See the [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference/) for more information.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
    successDescription: 'Success response',
  })
  .input(v.object({ attribute_id: v.string(), attribute_value_id: v.string() }))
  .output(SkillBasedRoutingAttributeValueResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RoutingAttributesDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/routing/attributes/definitions',
    tags: ['Skill Based Routing'],
    summary: 'List Routing Attribute Definitions',
    description:
      'Returns the condition definitions that can be configured to apply attributes to a ticket.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n',
    successDescription: 'Success response',
  })
  .output(SkillBasedRoutingAttributeDefinitionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RoutingRequirementsFulfilled = os
  .route({
    method: 'GET',
    path: '/api/v2/routing/requirements/fulfilled',
    tags: ['Skill Based Routing'],
    summary: 'List Tickets Fulfilled by a User',
    description:
      "Returns a list of ticket ids that contain attributes matching the current user's attributes. Accepts a `ticket_ids` parameter for relevant tickets to check for matching attributes.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_ids: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SkillBasedRoutingTicketFulfilledResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RoutingTicketsTicketIdInstanceValues = os
  .route({
    method: 'GET',
    path: '/api/v2/routing/tickets/{ticket_id}/instance_values',
    tags: ['Skill Based Routing'],
    summary: 'List Ticket Attribute Values',
    description:
      'Returns a list of attributes values for the ticket.\n\n#### Allowed For\n\n* Agents\n* Light agents and contributors\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SkillBasedRoutingAttributeValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2RoutingTicketsTicketIdInstanceValues = os
  .route({
    method: 'POST',
    path: '/api/v2/routing/tickets/{ticket_id}/instance_values',
    tags: ['Skill Based Routing'],
    summary: 'Set Ticket Attribute Values',
    description:
      'Adds the specified attributes if no attributes exists, or replaces all existing attributes with the specified attributes.\n\nAttribute value ids that are valid UUIDs but unknown or deleted are ignored; a malformed id causes a 422 response.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom role with permission to manage skills](https://support.zendesk.com/hc/en-us/articles/4408882153882)\n* Agents, when the account setting for editing ticket skills is enabled for all agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SatisfactionRatings = os
  .route({
    method: 'GET',
    path: '/api/v2/satisfaction_ratings',
    tags: ['Satisfaction Ratings'],
    summary: 'List Satisfaction Ratings',
    description:
      'Returns all rating changes and states over the lifetime of a ticket, not just the ticket\'s final rating. For example, if a survey is offered to a user, the user rates it "bad", and later updates it to "good", the endpoint returns three separate entries for that ticket ("offered", "bad", and "good"). To filter tickets by their current, final rating, use the [Search API](/api-reference/ticketing/ticket-management/search/) instead.\n\n#### Allowed For\n* Admins\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Filters\n\n| Parameter  | Value\n| ---------- | -----\n| score      | offered, unoffered, received, received\\_with\\_comment, received\\_without\\_comment,<br/>good, good\\_with\\_comment, good\\_without\\_comment,<br/>bad, bad\\_with\\_comment, bad\\_without\\_comment\n| start_time | Time of the oldest satisfaction rating, as a [Unix epoch time](https://www.epochconverter.com/)\n| end_time   | Time of the most recent satisfaction rating, as a [Unix epoch time](https://www.epochconverter.com/)\n\nIf you specify an unqualified score such as `good`, the results include all the records with and without comments.\n\nExamples:\n\n* `/api/v2/satisfaction_ratings?score=bad`\n* `/api/v2/satisfaction_ratings?score=bad&start_time=1498151194`\n* `/api/v2/satisfaction_ratings?start_time=1340384793&end_time=1371920793`\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(SatisfactionRatingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SatisfactionRatingsSatisfactionRatingId = os
  .route({
    method: 'GET',
    path: '/api/v2/satisfaction_ratings/{satisfaction_rating_id}',
    tags: ['Satisfaction Ratings'],
    summary: 'Show Satisfaction Rating',
    description:
      'Returns a specific satisfaction rating. You can get the id from\nthe [List Satisfaction Ratings](#list-satisfaction-ratings) endpoint.\n\n#### Allowed For\n\n * Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      satisfaction_rating_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SatisfactionRatingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SatisfactionRatingsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/satisfaction_ratings/count',
    tags: ['Satisfaction Ratings'],
    summary: 'Count Satisfaction Ratings',
    description:
      'Returns an approximate count of satisfaction ratings in the account. If the count exceeds 100,000, the count will return a cached result. This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Admins',
    successDescription: 'Count of satisfaction ratings',
  })
  .output(SatisfactionRatingsCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SatisfactionReasons = os
  .route({
    method: 'GET',
    path: '/api/v2/satisfaction_reasons',
    tags: ['Satisfaction Reasons'],
    summary: 'List Reasons for Satisfaction Rating',
    description: 'List all reasons for an account\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .output(SatisfactionReasonsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SatisfactionReasonsSatisfactionReasonId = os
  .route({
    method: 'GET',
    path: '/api/v2/satisfaction_reasons/{satisfaction_reason_id}',
    tags: ['Satisfaction Reasons'],
    summary: 'Show Reason for Satisfaction Rating',
    description: '#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      satisfaction_reason_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SatisfactionReasonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SavedSearches = os
  .route({
    method: 'GET',
    path: '/api/v2/saved_searches',
    tags: ['Saved Searches'],
    summary: 'List Saved Searches',
    description:
      'Returns all saved searches for the requesting agent.\n\n#### Allowed For\n- Agents',
    successDescription: 'Successful response',
  })
  .output(SavedSearchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SavedSearches = os
  .route({
    method: 'POST',
    path: '/api/v2/saved_searches',
    tags: ['Saved Searches'],
    summary: 'Create Saved Search',
    description:
      'Creates a saved search for the requesting agent. An agent can have at most 20 saved searches,\nand names must be unique per agent.\n\n#### Allowed For\n- Agents',
    successStatus: 201,
    successDescription: 'Successfully created',
  })
  .input(SavedSearchInputSchema)
  .output(SavedSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2SavedSearchesId = os
  .route({
    method: 'PUT',
    path: '/api/v2/saved_searches/{id}',
    tags: ['Saved Searches'],
    summary: 'Update Saved Search',
    description:
      'Updates the name, type, and query of the saved search with the specified id for the requesting\nagent. Names must remain unique per agent.\n\n#### Allowed For\n- Agents (own saved searches only)',
    successDescription: 'Successfully updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2SavedSearchesId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/saved_searches/{id}',
    tags: ['Saved Searches'],
    summary: 'Delete Saved Search',
    description:
      'Deletes the saved search with the specified id for the requesting agent.\n\n#### Allowed For\n- Agents (own saved searches only)',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Search = os
  .route({
    method: 'GET',
    path: '/api/v2/search',
    tags: ['Search'],
    summary: 'List Search Results',
    description:
      'Returns the search results. See [Query syntax](#query-syntax) for details on the `query` parameter.\n\nUse the ampersand character (&) to append the `sort_by` or `sort_order` parameters to the URL.\n\nFor examples, see [Searching with Zendesk API](/documentation/ticketing/using-the-zendesk-api/searching-with-the-zendesk-api).\n\nThis endpoint has its own rate limit. The rate limit counts towards the global API rate limit. See [Limits](#limits).\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Offset pagination only\n\nOffset pagination may result in duplicate results when paging. You can also use the\n[Export Search Results](/api-reference/ticketing/ticket-management/search/#export-search-results) endpoint, which\nuses cursor-based pagination and doesn\'t return duplicate results. See\n[Using cursor pagination](/api-reference/introduction/pagination/#using-cursor-pagination) for more information.\n\n\n#### Errors JSON Format\n\nErrors are represented as JSON objects which have the following keys:\n\n| Name                  | Type                 | Comment\n| --------------------- | ---------------------| --------------------\n| error                 | string               | The type of error. Examples: "unavailable", "invalid"\n| description           | string               |\n\n##### Example Error\n```js\n{\n  "error": "unavailable",\n  "description": "Sorry, we could not complete your search query. Please try again in a moment."\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      query: v.string(),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      brand_id: v.optional(
        v.union([
          v.literal('all'),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SearchCount = os
  .route({
    method: 'GET',
    path: '/api/v2/search/count',
    tags: ['Search'],
    summary: 'Show Results Count',
    description:
      'Returns the number of items matching the query rather than the items. The search string works the same as a regular search.\n\n#### Allowed For\n\n- Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      query: v.string(),
      brand_id: v.optional(
        v.union([
          v.literal('all'),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ]),
      ),
    }),
  )
  .output(SearchCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SearchExport = os
  .route({
    method: 'GET',
    path: '/api/v2/search/export',
    tags: ['Search'],
    summary: 'Export Search Results',
    description:
      "Exports a set of results. See [Query syntax](#query-syntax) for the syntax of the `query` parameter.\n\nUse this endpoint for search queries that will return more than 1000 results. The result set is ordered only by the `created_at` attribute.\n\nThe search only returns results of a single object type. The following object types are supported: ticket, organization, user, or group.\n\nYou must specify the type in the `filter[type]` parameter. Searches with type in the query string will result in an error.\n\n#### Allowed For\n\n- Agents\n\n#### Pagination\n\n- Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 1000 records per page. The number of results shown in a page is determined by the `page[size]` parameter.\n\n**Note**: You may experience a speed reduction or a timeout if you request 1000 results per page and you have many archived tickets in the results. Try reducing the number of results per page. We recommend 100 results per page.\n\nThe cursor specified by the `after_cursor` property in a response expires after one hour.\n\nFor more information on cursor-based pagination, see the following articles:\n\n- [Comparing cursor pagination and offset pagination](/documentation/developer-tools/pagination/comparing-cursor-pagination-and-offset-pagination)\n- [Paginating through lists using cursor pagination](/documentation/developer-tools/pagination/paginating-through-lists-using-cursor-pagination)\n\n#### Export Search Results Limits\n\nThis API endpoint is rate-limited to 100 requests per minute per account. The limit also counts towards the global API rate limit.\n\n#### Response Format\n\n| Name                  | Type                 | Comment\n| --------------------- | ---------------------| --------------------\n| links[next]           | string               | URL to the next page of results\n| meta[has_more]        | string               | Boolean indicating if there are more results\n| meta[after_cursor]    | string               | Cursor object returned from the Search Service\n| results               | array                | May consist of tickets, users, groups, or organizations, as specified by the `filter[type]` parameter\n\nThe response is similar to the response of `GET /api/v2/search?`, with a few changes:\n\n* `links` - Has the following nested properties: `prev` and `next`. These replace the `next_page` and `prev_page` links. The `prev` property is always null because backward pagination is not supported. The `next` property may include an auto-generated link to the next page of results.\n* `meta` - Has the following nested properties: `has_more` and `after_cursor`. The `has_more` property indicates whether the next page has more results. The `after_cursor` property is the cursor used to paginate to the next page. It expires after one hour.\n\nThere's no `count` property.\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      query: v.string(),
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'page[after]': v.optional(v.string()),
      'filter[type]': v.string(),
      include: v.optional(v.string()),
    }),
  )
  .output(SearchExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SecuritySettings = os
  .route({
    method: 'GET',
    path: '/api/v2/security_settings',
    tags: ['Security Settings'],
    summary: 'Show Security Settings',
    description: '#### Allowed For\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      brand_id: v.optional(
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
  .output(SecuritySettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Sessions = os
  .route({
    method: 'GET',
    path: '/api/v2/sessions',
    tags: ['Sessions'],
    summary: 'List Sessions',
    description:
      "If authenticated as an admin, returns all the account's sessions. If authenticated as an agent or end user, returns only the sessions of the user making the request.\n\n#### Pagination\n\n- Cursor pagination only\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Admins, Agents, End users\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(SessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SharingAgreements = os
  .route({
    method: 'GET',
    path: '/api/v2/sharing_agreements',
    tags: ['Sharing Agreements'],
    summary: 'List Sharing Agreements',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(SharingAgreementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SharingAgreements = os
  .route({
    method: 'POST',
    path: '/api/v2/sharing_agreements',
    tags: ['Sharing Agreements'],
    summary: 'Create Sharing Agreement',
    description: '#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(SharingAgreementCreateRequestSchema)
  .output(SharingAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SharingAgreementsSharingAgreementId = os
  .route({
    method: 'GET',
    path: '/api/v2/sharing_agreements/{sharing_agreement_id}',
    tags: ['Sharing Agreements'],
    summary: 'Show a Sharing Agreement',
    description: 'Returns a sharing agreement for your account.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      sharing_agreement_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SharingAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2SharingAgreementsSharingAgreementId = os
  .route({
    method: 'PUT',
    path: '/api/v2/sharing_agreements/{sharing_agreement_id}',
    tags: ['Sharing Agreements'],
    summary: 'Update a Sharing Agreement',
    description:
      'Returns an updated sharing agreement. Only `status` is allowed to be updated.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      sharing_agreement_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sharing_agreement: SharingAgreementUpdateInputSchema,
    }),
  )
  .output(SharingAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2SharingAgreementsSharingAgreementId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/sharing_agreements/{sharing_agreement_id}',
    tags: ['Sharing Agreements'],
    summary: 'Delete a Sharing Agreement',
    description: 'Deletes a sharing agreement.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      sharing_agreement_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Skips = os
  .route({
    method: 'GET',
    path: '/api/v2/skips',
    tags: ['Ticket Skips'],
    summary: 'List All Skips',
    description:
      'Lists all skips. Archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in\nthe Support Help Center.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n* Agents with "View only" or higher reports permissions in Support.\n  These permissions are distinct from Explore permissions.\n* Agents retrieving their own skips\n',
    successDescription: 'Success response',
  })
  .input(v.object({ sort_order: v.optional(v.picklist(['asc', 'desc'])) }))
  .output(TicketSkipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Skips = os
  .route({
    method: 'POST',
    path: '/api/v2/skips',
    tags: ['Ticket Skips'],
    summary: 'Record a New Skip for the Current User',
    description: 'Record a new ticket skip for the current user.\n\n#### Allowed For\n\n* Agents\n',
    successStatus: 201,
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SlasPolicies = os
  .route({
    method: 'GET',
    path: '/api/v2/slas/policies',
    tags: ['SLA Policies'],
    summary: 'List SLA Policies',
    description:
      '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .output(SLAPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SlasPolicies = os
  .route({
    method: 'POST',
    path: '/api/v2/slas/policies',
    tags: ['SLA Policies'],
    summary: 'Create SLA Policy',
    description:
      '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(SLAPolicyRequestSchema)
  .output(SLAPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SlasPoliciesSlaPolicyId = os
  .route({
    method: 'GET',
    path: '/api/v2/slas/policies/{sla_policy_id}',
    tags: ['SLA Policies'],
    summary: 'Show SLA Policy',
    description:
      '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      sla_policy_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SLAPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2SlasPoliciesSlaPolicyId = os
  .route({
    method: 'PUT',
    path: '/api/v2/slas/policies/{sla_policy_id}',
    tags: ['SLA Policies'],
    summary: 'Update SLA Policy',
    description:
      'Updates the specified policy.\n\n#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      sla_policy_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sla_policy: SLAPolicyUpdateInputSchema,
    }),
  )
  .output(SLAPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2SlasPoliciesSlaPolicyId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/slas/policies/{sla_policy_id}',
    tags: ['SLA Policies'],
    summary: 'Delete SLA Policy',
    description:
      '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      sla_policy_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SlasPoliciesDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/slas/policies/definitions',
    tags: ['SLA Policies'],
    summary: 'Retrieve Supported Filter Definition Items',
    description:
      '#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .output(SLAPolicyFilterDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2SlasPoliciesReorder = os
  .route({
    method: 'PUT',
    path: '/api/v2/slas/policies/reorder',
    tags: ['SLA Policies'],
    summary: 'Reorder SLA Policies',
    description:
      'Reorders the SLA policies. The new order is set in a `sla_policy_ids` array in the JSON request body.\n\n#### Availability\n\n* Accounts on the Support Professional or Suite Growth plan or above\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(SLAPoliciesReorderRequestSchema)
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SuspendedTickets = os
  .route({
    method: 'GET',
    path: '/api/v2/suspended_tickets',
    tags: ['Suspended Tickets'],
    summary: 'List Suspended Tickets',
    description:
      '#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n\n#### Sorting\n\nYou can sort the tickets with the `sort_by` and `sort_order` query string parameters.\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(SuspendedTicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SuspendedTicketsId = os
  .route({
    method: 'GET',
    path: '/api/v2/suspended_tickets/{id}',
    tags: ['Suspended Tickets'],
    summary: 'Show Suspended Ticket',
    description:
      '#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
    successDescription: 'Success response',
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
  .output(SuspendedTicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2SuspendedTicketsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/suspended_tickets/{id}',
    tags: ['Suspended Tickets'],
    summary: 'Delete Suspended Ticket',
    description: '#### Allowed For\n\n* Unrestricted agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2SuspendedTicketsIdRecover = os
  .route({
    method: 'PUT',
    path: '/api/v2/suspended_tickets/{id}/recover',
    tags: ['Suspended Tickets'],
    summary: 'Recover Suspended Ticket',
    description:
      '**Note**: During recovery, the API sets the requester to the authenticated agent who called the API, not the original requester. This prevents the ticket from being re-suspended after recovery. To preserve the original requester, use the [Recover Multiple Suspended Tickets](#recover-multiple-suspended-tickets) endpoint with the single ticket.\n\nThis endpoint does not queue an asynchronous job that can be tracked from [Job Statuses](/api-reference/ticketing/ticket-management/job_statuses/). Instead, it processes the request with a synchronous response.\n   - If the recovery is successful, it returns a 200 with the restored ticket as a `ticket` object in the response.\n   - If the recovery fails, it returns a 422 with no response body.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
    successDescription: 'Success response',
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
  .output(RecoverSuspendedTicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SuspendedTicketsAttachments = os
  .route({
    method: 'POST',
    path: '/api/v2/suspended_tickets/attachments',
    tags: ['Suspended Tickets'],
    summary: 'Suspended Ticket Attachments',
    description:
      'Makes copies of any attachments on a suspended ticket and returns them as [attachment tokens](/api-reference/ticketing/tickets/ticket-attachments/). If the  ticket is manually recovered, you can include the attachment tokens on the new ticket.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
    successDescription: 'Success response',
  })
  .output(SuspendedTicketsAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2SuspendedTicketsBulkRecover = os
  .route({
    method: 'PUT',
    path: '/api/v2/suspended_tickets/bulk_recover',
    tags: ['Suspended Tickets'],
    summary: 'Bulk Recover Suspended Tickets',
    description:
      'Enqueues a bulk job to recover multiple suspended tickets. Returns a job status that can be tracked via the Job Statuses API.\n\nUnlike the [Recover Multiple Suspended Tickets](#recover-multiple-suspended-tickets) endpoint which processes tickets synchronously, this endpoint queues an asynchronous job for processing large batches.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
    successDescription: 'Job successfully enqueued',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2SuspendedTicketsDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/suspended_tickets/destroy_many',
    tags: ['Suspended Tickets'],
    summary: 'Delete Multiple Suspended Tickets',
    description:
      'Accepts up to 100 ids (the auto-generated id, not the ticket id.)\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(v.object({ ids: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2SuspendedTicketsExport = os
  .route({
    method: 'POST',
    path: '/api/v2/suspended_tickets/export',
    tags: ['Suspended Tickets'],
    summary: 'Export Suspended Tickets',
    description:
      'Exports a list of suspended tickets for the Zendesk Support instance. To export the list, the endpoint enqueues a job to create a CSV file with the data. When done, Zendesk sends the requester an email containing a link to the CSV file. In the CSV, tickets are sorted by the update timestamp in ascending order.\n\n #### Allowed For\n\n * Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n * Unrestricted agents on all other plans\n\n #### Rate limits\n\n Limited to one request per minute and up to one million records in return. The rate-limiting mechanism behaves identically to the one described in [Usage limits](/api-reference/ticketing/account-configuration/usage_limits/#monitoring-your-request-activity).\n We recommend using the `Retry-After` header value as described in [Catching errors caused by rate limiting](/documentation/ticketing/using-the-zendesk-api/best-practices-for-avoiding-rate-limiting#catch).\n',
    successDescription: 'Ok',
  })
  .output(SuspendedTicketsExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2SuspendedTicketsRecoverMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/suspended_tickets/recover_many',
    tags: ['Suspended Tickets'],
    summary: 'Recover Multiple Suspended Tickets',
    description:
      'Accepts up to 100 ids (the auto-generated id, not the ticket id.) Note that suspended tickets that fail to be recovered are still included in the response.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage suspended tickets on Enterprise plans\n* Unrestricted agents on all other plans\n',
    successDescription: 'Success response',
  })
  .input(v.object({ ids: v.string() }))
  .output(RecoverSuspendedTicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Tags = os
  .route({
    method: 'GET',
    path: '/api/v2/tags',
    tags: ['Tags'],
    summary: 'List Tags',
    description:
      'Lists up to the 20,000 most popular tags in the last 60 days, in decreasing popularity.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(TagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TagsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/tags/count',
    tags: ['Tags'],
    summary: 'Count Tags',
    description:
      'Returns an approximate count of tags. If the count exceeds 100,000, it\nis updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates when\nthe count was last updated.\n\n**Note**: When the count exceeds 100,000, the `refreshed_at` property in the `count` object may\noccasionally be null. This indicates that the count is being\nupdated in the background and the `value` property in the `count` object is limited to\n100,000 until the update is complete.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(TagCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TargetFailures = os
  .route({
    method: 'GET',
    path: '/api/v2/target_failures',
    tags: ['Target Failures'],
    summary: 'List Target Failures',
    description:
      'Returns the 25 most recent target failures, per target.\n\n#### Stability\n\n* Development\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .output(TargetFailuresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TargetFailuresTargetFailureId = os
  .route({
    method: 'GET',
    path: '/api/v2/target_failures/{target_failure_id}',
    tags: ['Target Failures'],
    summary: 'Show Target Failure',
    description: '#### Stability\n\n* Development\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      target_failure_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TargetFailureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Targets = os
  .route({
    method: 'GET',
    path: '/api/v2/targets',
    tags: ['Targets'],
    summary: 'List Targets',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(TargetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Targets = os
  .route({
    method: 'POST',
    path: '/api/v2/targets',
    tags: ['Targets'],
    summary: 'Create Target',
    description: '#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .output(TargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TargetsTargetId = os
  .route({
    method: 'GET',
    path: '/api/v2/targets/{target_id}',
    tags: ['Targets'],
    summary: 'Show Target',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      target_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TargetsTargetId = os
  .route({
    method: 'PUT',
    path: '/api/v2/targets/{target_id}',
    tags: ['Targets'],
    summary: 'Update Target',
    description: '#### Allowed For\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      target_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TargetsTargetId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/targets/{target_id}',
    tags: ['Targets'],
    summary: 'Delete Target',
    description: '#### Allowed For\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      target_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TaskListTemplates = os
  .route({
    method: 'GET',
    path: '/api/v2/task_list_templates',
    tags: ['Task List Templates'],
    summary: 'List Task List Templates',
    description:
      "Lists all task list templates. The template's tasks aren't included in the response.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .output(TaskListTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TaskListTemplates = os
  .route({
    method: 'POST',
    path: '/api/v2/task_list_templates',
    tags: ['Task List Templates'],
    summary: 'Create Task List Template',
    description: 'Creates a task list template.\n\n#### Allowed For\n\n* Admins',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(TaskListTemplateCreateRequestSchema)
  .output(TaskListTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TaskListTemplatesTaskListTemplateId = os
  .route({
    method: 'GET',
    path: '/api/v2/task_list_templates/{task_list_template_id}',
    tags: ['Task List Templates'],
    summary: 'Show Task List Template',
    description:
      "Returns the task list template with the specified id. The template's tasks aren't included in the response.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(v.object({ task_list_template_id: v.string() }))
  .output(TaskListTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TaskListTemplatesTaskListTemplateId = os
  .route({
    method: 'PUT',
    path: '/api/v2/task_list_templates/{task_list_template_id}',
    tags: ['Task List Templates'],
    summary: 'Update Task List Template',
    description:
      "Creates, modifies, or deletes tasks in a task list template. Only the tasks included in the `task_list_template` object in the request are updated. Tasks that aren't specified in the request are unchanged.\n\n#### Allowed For\n\n* Admins",
    successDescription: 'Success response',
  })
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
                    name: v.optional(v.pipe(v.string(), v.description('The new name of the task'))),
                    position: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The new position of the task within the task list template'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TaskListTemplatesTaskListTemplateId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/task_list_templates/{task_list_template_id}',
    tags: ['Task List Templates'],
    summary: 'Delete Task List Template',
    description:
      'Deletes a task list template with the specified id.\n\n#### Allowed For\n\n* Admins',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ task_list_template_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TaskListTemplatesTaskListTemplateIdTasks = os
  .route({
    method: 'GET',
    path: '/api/v2/task_list_templates/{task_list_template_id}/tasks',
    tags: ['Task List Templates'],
    summary: 'Get Tasks by Task List Template Id',
    description:
      'Returns the tasks for the specified task list template.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ task_list_template_id: v.string() }))
  .output(TasksByTaskListTemplateIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TaskListsTaskListId = os
  .route({
    method: 'GET',
    path: '/api/v2/task_lists/{task_list_id}',
    tags: ['Task Lists'],
    summary: 'Show Task List',
    description:
      'Returns the task list with the specified id. The response includes `is_completed`, which indicates whether all task items in the list have been completed. Works for both template-based and custom task lists.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ task_list_id: v.string() }))
  .output(TaskListInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TaskListsTaskListId = os
  .route({
    method: 'PUT',
    path: '/api/v2/task_lists/{task_list_id}',
    tags: ['Task Lists'],
    summary: 'Update Custom Task List',
    description:
      'Updates the name or description of a custom task list. Only custom task lists (those without a template) can be updated.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TaskListsTaskListId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/task_lists/{task_list_id}',
    tags: ['Task Lists'],
    summary: 'Delete Task List',
    description: 'Deletes the task list with the specified id.\n\n#### Allowed For\n\n* Agents',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ task_list_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TaskListsTaskListIdTaskItems = os
  .route({
    method: 'GET',
    path: '/api/v2/task_lists/{task_list_id}/task_items',
    tags: ['Task Lists'],
    summary: 'List Task Items',
    description:
      'Returns all task items for the specified task list. Works for both template-based and custom task lists. Each item includes an `is_custom` field indicating whether it was added directly to the task list or inherited from a template.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ task_list_id: v.string() }))
  .output(TaskItemInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TaskListsTaskListIdTaskItems = os
  .route({
    method: 'POST',
    path: '/api/v2/task_lists/{task_list_id}/task_items',
    tags: ['Task Lists'],
    summary: 'Create Custom Task Item',
    description:
      'Adds a task item to the specified custom task list. The task list must be a custom task list (not created from a template). Creating a task item increments `task_count` on the parent task list.\n\n`name` is required. `description` is optional.\n\n#### Allowed For\n\n* Agents',
    successStatus: 201,
    successDescription: 'Created response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TaskListsTaskListIdTaskItemsTaskItemId = os
  .route({
    method: 'GET',
    path: '/api/v2/task_lists/{task_list_id}/task_items/{task_item_id}',
    tags: ['Task Lists'],
    summary: 'Show Task Item',
    description:
      'Returns the task item with the specified id. Works for both template-based and custom task items.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ task_list_id: v.string(), task_item_id: v.string() }))
  .output(TaskItemInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TaskListsTaskListIdTaskItemsTaskItemId = os
  .route({
    method: 'PUT',
    path: '/api/v2/task_lists/{task_list_id}/task_items/{task_item_id}',
    tags: ['Task Lists'],
    summary: 'Update Task Item',
    description:
      'Updates a task item. Available fields depend on the item type:\n\n**Any task item:** Use `completed` to mark the item complete (`true`) or incomplete (`false`). This is reflected as `is_completed` in the response. Completing all task items in a task list automatically marks the task list as completed.\n\n**Custom task items only:** Also supports updating `name` and `description`. Template-based task items cannot be renamed.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TaskListsTaskListIdTaskItemsTaskItemId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/task_lists/{task_list_id}/task_items/{task_item_id}',
    tags: ['Task Lists'],
    summary: 'Delete Custom Task Item',
    description:
      'Deletes the specified custom task item from its task list. Only custom task items (those not inherited from a template) can be deleted. Deleting a task item decrements `task_count` on the parent task list.\n\n#### Allowed For\n\n* Agents',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ task_list_id: v.string(), task_item_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketAudits = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_audits',
    tags: ['Ticket Audits'],
    summary: 'List All Ticket Audits',
    description:
      'Returns ticket audits. Archived tickets are not included in the response. Use the [List Audits for a Ticket](#list-audits-for-a-ticket) endpoint to\nretrieve audit records for an archived ticket. To learn more about archived tickets, see [About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050).\n\nThis endpoint should not be used for capturing change data. When continually chasing the tail of a cursor, some records will be skipped. For this use case, use the [Incremental Ticket Event Export API](/api-reference/ticketing/ticket-management/incremental_exports/#incremental-ticket-event-export).\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      'page[before]': v.optional(v.string()),
      'page[after]': v.optional(v.string()),
      'page[size]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(TicketAuditsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketContentPins = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_content_pins',
    tags: ['Ticket Content Pins'],
    summary: 'List Ticket Content Pins',
    description:
      'Lists the content pins for a specific ticket. Content pins are used to pin related content such as articles to a ticket for quick access. This endpoint returns the content pins associated with the specified ticket id.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ ticket_id: v.optional(v.string()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketContentPins = os
  .route({
    method: 'POST',
    path: '/api/v2/ticket_content_pins',
    tags: ['Ticket Content Pins'],
    summary: 'Create Ticket Content Pin',
    description:
      'Creates a new content pin for a specific ticket. Content pins allow you to link to articles, community posts, or external content for easy reference.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successStatus: 201,
    successDescription: 'Content pin created successfully',
  })
  .input(
    v.partial(
      v.object({
        ticket_content_pin: v.object({
          content_id: v.pipe(v.string(), v.description('The id of the content to pin')),
          content_type: v.pipe(v.string(), v.description('The type of content being pinned.')),
          locale: v.optional(
            v.pipe(
              v.string(),
              v.description('The locale for the content pin. This is required only for articles.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketContentPinsContentPinId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ticket_content_pins/{content_pin_id}',
    tags: ['Ticket Content Pins'],
    summary: 'Delete Content Pin from Ticket',
    description: 'Deletes a specific content pin from a ticket.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Content pin deleted successfully',
  })
  .input(v.object({ content_pin_id: v.string() }))
  .output(v.partial(v.object({ ticket_content_pin: TicketContentPinSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFields = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_fields',
    tags: ['Ticket Fields'],
    summary: 'List Ticket Fields',
    description:
      'Returns a list of all system and custom ticket fields in your account.\n\nFor end users, only the ticket fields with visible_in_portal set to true are returned.\n\nCursor pagination returns a maximum of 100 records per page and fields are returned in the order specified by their id.\n\nIf the results are not paginated, every field is returned in the response and fields are returned in the order specified by the position.\n\nYou can adjust the position of ticket fields by:\n\n- Using the [Update Ticket Field](/api-reference/ticketing/tickets/ticket_fields/#update-ticket-field) endpoint\n- Using the [Reorder Ticket Fields](/api-reference/ticketing/tickets/ticket_fields/#reorder-ticket-fields) endpoint\n- Ticket Fields page in the Admin Center (**Admin Center** > **Manage** > **Ticket** > **Fields** > **Actions** > **Edit order**)\n\nThese adjustments determine the order in which fields are displayed in various locations. For accounts without access to multiple ticket forms, the order will also be used to display field values within tickets. However, for accounts with access to multiple ticket forms, the field order on the ticket page is defined within each form.\n\nConsider caching this resource to use with the [Tickets](/api-reference/ticketing/tickets/tickets/#json-format) API.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- No pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| users            | The user or users that created the ticket field\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      locale: v.optional(v.string()),
      creator: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      active_forms_count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      only_system_fields: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_anonymous_availability: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TicketFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketFields = os
  .route({
    method: 'POST',
    path: '/api/v2/ticket_fields',
    tags: ['Ticket Fields'],
    summary: 'Create Ticket Field',
    description:
      'Creates any of the following custom field types:\n\n| Custom field type | Description                                                                                                                                                     |\n|-------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| text              | Default custom field type when `type` is not specified                                                                                                          |\n| textarea          | For multi-line text                                                                                                                                             |\n| checkbox          | To capture a boolean value. Allowed values are true or false. Optionally, you can specify a tag to be added to the ticket when the value is true.               |\n| date              | Example: 2021-04-16                                                                                                                                             |\n| integer           | String composed of numbers. May contain an optional decimal point                                                                                               |\n| decimal           | For numbers containing decimals                                                                                                                                 |\n| regexp            | Matches the Regex pattern found in the custom field settings                                                                                                    |\n| partialcreditcard | A credit card number. Only the last 4 digits are retained                                                                                                       |\n| multiselect       | Enables users to choose multiple options from a dropdown menu. It contains one or more tag values belonging to the field\'s options.                             |\n| tagger            | Single-select dropdown menu. It contains one or more tag values belonging to the field\'s options. Example: ( {"id": 21938362, "value": ["hd_3000", "hd_5555"]}) |\n| lookup            | A field to create a relationship (see [lookup relationships](/api-reference/ticketing/lookup_relationships/lookup_relationships/)) to another object such as a user, ticket, or organization |\n| multi_lookup      | A field to create a relationship to multiple records of the same object type. See [About multi-lookup relationship fields](/api-reference/ticketing/lookup_relationships/lookup_relationships/#about-multi-lookup-relationship-fields) |\n\n**Note**: Tags can\'t be re-used across custom ticket fields. For example, if you configure a tag for a checkbox field, you can\'t use that tag value for a dropdown (tagger) field option. The use of tags isn\'t validated and can prevent editing in the future.\n\nSee [About custom field types](https://support.zendesk.com/hc/en-us/articles/4408838961562) in the Zendesk Help Center.\n\n#### Allowed For\n\n* Admins\n\n#### Field limits\n\nWe recommend the following best practices for ticket fields limits. Creating more than these amounts can affect performance.\n\n* 400 ticket fields per account if your account doesn\'t have ticket forms\n* 400 ticket fields per ticket form if your account has ticket forms\n\nThe following field types have their own limits, enforced on creation:\n\n* Two `multi_lookup` fields per account. See [Creating multi-lookup relationship fields](/api-reference/ticketing/lookup_relationships/lookup_relationships/#creating-multi-lookup-relationship-fields)\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(TicketFieldRequestSchema)
  .output(TicketFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFieldsTicketFieldId = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_fields/{ticket_field_id}',
    tags: ['Ticket Fields'],
    summary: 'Show Ticket Field',
    description:
      '#### Allowed for\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| users            | The user or users that created the ticket field\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      creator: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TicketFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketFieldsTicketFieldId = os
  .route({
    method: 'PUT',
    path: '/api/v2/ticket_fields/{ticket_field_id}',
    tags: ['Ticket Fields'],
    summary: 'Update Ticket Field',
    description:
      '#### Updating drop-down field options\n\nYou can also use the update endpoint to add, update, or remove options in a drop-down custom field. Updating field options for multi-select fields works exactly the same as drop-down field options.\n\n**Important**: Unless you want to remove some options, you must specify all existing options in any update request. Omitting an option removes it from the drop-down field, which removes its values from any tickets or macros.\n\nUse the `custom_field_options` attribute to update the options. The attribute consists of an array of option objects, with each object consisting of a `name`, `value` and `allow_solving` property. The properties correspond to the "Title", "Tag" and "Required to solve" boxes in the admin interface. Example request body:\n\n```json\n{"ticket_field": {\n    "custom_field_options": [\n      {"name": "Apple Pie", "value": "apple", "allow_solving": true},\n      {"name": "Pecan Pie", "value": "pecan", "allow_solving": false}\n    ]\n  }\n}\n```\n\n#### Example Request\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/ticket_fields/{id} \\\n  -d \'{"ticket_field": {"custom_field_options": [{"name": "Apple Pie", "value": "apple", "allow_solving": true}, {"name": "Pecan Pie", "value": "pecan", "allow_solving": false}]}}\' \\\n  -H "Content-Type: application/json" -X PUT \\\n  -v -H "Authorization: Bearer {access_token}"\n```\n\n#### Example Response\n\n```http\nStatus: 200 OK\n\n{\n  "ticket_field": {\n    "id":21938362,\n    "type":"tagger",\n    "title":"Pies",\n    ...\n    "custom_field_options": [\n      {\n        "id":21029772,\n        "name":"Apple Pie",\n        "raw_name":"Apple Pie",\n        "value":"apple",\n        "default":false,\n        "allow_solving":true\n      },\n      ...\n    ]\n  }\n}\n```\n\n#### Allowed for\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      creator: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ticket_field: TicketFieldUpdateInputSchema,
    }),
  )
  .output(TicketFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketFieldsTicketFieldId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ticket_fields/{ticket_field_id}',
    tags: ['Ticket Fields'],
    summary: 'Delete Ticket Field',
    description: '#### Allowed for\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      ticket_field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      creator: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFieldsTicketFieldIdOptions = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_fields/{ticket_field_id}/options',
    tags: ['Ticket Fields'],
    summary: 'List Ticket Field Options',
    description:
      'Returns a list of custom ticket field options for the given drop-down ticket field.\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(CustomFieldOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketFieldsTicketFieldIdOptions = os
  .route({
    method: 'POST',
    path: '/api/v2/ticket_fields/{ticket_field_id}/options',
    tags: ['Ticket Fields'],
    summary: 'Create or Update Ticket Field Option',
    description:
      'Creates or updates an option for the given drop-down ticket field.\n\nTo update an option, include the id of the option in the `custom_field_option` object. Example:\n\n`{"custom_field_option": {"id": 10002, "name": "Pineapples", ... }`\n\nIf an option exists for the given ID, the option will be updated. Otherwise, a new option will be created.\n\nIf the `id` is omitted, the endpoint looks up an existing option with a matching `value` and updates it (returning a 200 status), rather than creating a new option. A new option is only created if no option with the given `value` exists (returning a 201 status).\n\n#### Response\n\nReturns one of the following status codes:\n\n- 200 with `Location: /api/v2/ticket_fields/{ticket_field_id}/options` if the ticket field option already exists in the database\n- 201 with `Location: /api/v2/ticket_fields/{ticket_field_id}/options` if the ticket field option is new\n\n#### Allowed For\n\n* Admins\n\n#### Rate Limit\nYou can make 100 requests every 1 minute using this endpoint.\nThe rate limiting mechanism behaves as described in\n[Monitoring your request activity](/api-reference/ticketing/account-configuration/usage_limits/#monitoring-your-request-activity) in the API introduction.\n\n#### Field Option Limits\n\n* 2000 options per ticket field\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_fields/{ticket_field_id}/options/{ticket_field_option_id}',
    tags: ['Ticket Fields'],
    summary: 'Show Ticket Field Option',
    description: '#### Allowed for\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_field_option_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(CustomFieldOptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketFieldsTicketFieldIdOptionsTicketFieldOptionId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ticket_fields/{ticket_field_id}/options/{ticket_field_option_id}',
    tags: ['Ticket Fields'],
    summary: 'Delete Ticket Field Option',
    description: '#### Allowed for\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      ticket_field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_field_option_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFieldsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_fields/count',
    tags: ['Ticket Fields'],
    summary: 'Count Ticket Fields',
    description:
      'Returns an approximate count of system and custom ticket fields in the account. If the count exceeds 100,000, the count will return a cached result.  This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
    successDescription: 'Count of ticket fields',
  })
  .output(TicketFieldCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketFieldsReorder = os
  .route({
    method: 'PUT',
    path: '/api/v2/ticket_fields/reorder',
    tags: ['Ticket Fields'],
    summary: 'Reorder Ticket Fields',
    description:
      '#### Allowed For\n* Admins\n\n#### Request Parameters\n\nYou can pass in the following parameter in the payload:\n\n| Name                | Type   | Comment\n| ------------------- | ------ | --------\n| ticket_field_ids    | array  | An array of ticket field ids. Example: "[2, 23, 46, 50]". Not all ticket_field_ids are necessary in the payload; only those provided will be assigned to the first positions. Missing IDs will be assigned incremental positions automatically.\n',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFieldsShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_fields/show_many',
    tags: ['Ticket Fields'],
    summary: 'Show Many Ticket Fields',
    description:
      'Returns multiple ticket fields in a single request.\n\nProvide either:\n- `ids` — a comma-separated list of ticket field IDs, or\n- `keys` — a comma-separated list of ticket field keys\n\nUp to 100 values are accepted.\n\nThe response payload matches the List Ticket Fields [response format](/api-reference/ticketing/tickets/ticket_fields/#example-responses).\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name  | Will sideload                         |\n|-------|---------------------------------------|\n| users | The user or users that created fields |\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ids: v.optional(v.string()),
      keys: v.optional(v.string()),
      creator: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exclude_sub_selection_options: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TicketFieldsShowManyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFormStatuses = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_form_statuses',
    tags: ['Ticket Form Statuses'],
    summary: 'List Ticket Form Statuses',
    description:
      'Fetches all of the ticket form statuses for the account.\n\nSupports filtering by ticket form ID and other criteria using query parameters.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.optional(v.string()),
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              custom_status_id: v.pipe(
                v.string(),
                v.description('Filter by custom status ID (comma-separated)'),
              ),
              id: v.pipe(v.string(), v.description('Filter by status ID (comma-separated)')),
            }),
          ),
        ),
      ),
    }),
  )
  .output(TicketFormStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFormStatusesShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_form_statuses/show_many',
    tags: ['Ticket Form Statuses'],
    summary: 'Show Many Ticket Form Statuses',
    description:
      'Fetches all of the ticket form statuses specified by a comma separated list of ids.\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .input(v.object({ ids: v.string() }))
  .output(TicketFormStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketForms = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_forms',
    tags: ['Ticket Forms'],
    summary: 'List Ticket Forms',
    description:
      'Returns a list of all ticket forms for your account if accessed as an admin or agent. End users only see ticket forms that have `end_user_visible` set to true.\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      end_user_visible: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      fallback_to_default: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      form_type: v.optional(v.picklist(['standard', 'service_catalog', 'all'])),
      associated_to_brand: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      locale: v.optional(v.string()),
    }),
  )
  .output(TicketFormsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketForms = os
  .route({
    method: 'POST',
    path: '/api/v2/ticket_forms',
    tags: ['Ticket Forms'],
    summary: 'Create Ticket Form',
    description: '#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(TicketFormRequestSchema)
  .output(TicketFormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFormsTicketFormId = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_forms/{ticket_form_id}',
    tags: ['Ticket Forms'],
    summary: 'Show Ticket Form',
    description: '#### Allowed For\n\n* Admins, Agents, and End Users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketFormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketFormsTicketFormId = os
  .route({
    method: 'PUT',
    path: '/api/v2/ticket_forms/{ticket_form_id}',
    tags: ['Ticket Forms'],
    summary: 'Update Ticket Form',
    description: '#### Allowed For\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_form: TicketFormUpdateInputSchema,
    }),
  )
  .output(TicketFormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketFormsTicketFormId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ticket_forms/{ticket_form_id}',
    tags: ['Ticket Forms'],
    summary: 'Delete Ticket Form',
    description: '#### Allowed For\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketFormsTicketFormIdClone = os
  .route({
    method: 'POST',
    path: '/api/v2/ticket_forms/{ticket_form_id}/clone',
    tags: ['Ticket Forms'],
    summary: 'Clone an Already Existing Ticket Form',
    description: '#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFormsTicketFormIdTicketFormStatuses = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_forms/{ticket_form_id}/ticket_form_statuses',
    tags: ['Ticket Forms', 'Ticket Form Statuses'],
    summary: 'List Ticket Form Statuses of a Ticket Form',
    description:
      'Fetches all of the associated ticket form statuses of a ticket form.\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketFormStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketFormsTicketFormIdTicketFormStatuses = os
  .route({
    method: 'POST',
    path: '/api/v2/ticket_forms/{ticket_form_id}/ticket_form_statuses',
    tags: ['Ticket Forms', 'Ticket Form Statuses'],
    summary: 'Create Ticket Form Statuses',
    description:
      'Creates one or many ticket form status associations\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_form_status: v.array(TicketFormStatusesCreateParamsSchema),
    }),
  )
  .output(TicketFormStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketFormsTicketFormIdTicketFormStatuses = os
  .route({
    method: 'PUT',
    path: '/api/v2/ticket_forms/{ticket_form_id}/ticket_form_statuses',
    tags: ['Ticket Forms', 'Ticket Form Statuses'],
    summary: 'Bulk Update Ticket Form Statuses of a Ticket Form',
    description:
      'Updates or deletes ticket form status associations. This is a bulk operation that can both add and remove ticket form status associations for a form in one call.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_form_status: v.array(TicketFormStatusesUpdateParamsSchema),
    }),
  )
  .output(TicketFormStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketFormsTicketFormIdTicketFormStatuses = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ticket_forms/{ticket_form_id}/ticket_form_statuses',
    tags: ['Ticket Form Statuses'],
    summary: 'Delete Ticket Form Statuses',
    description:
      'Deletes all of of the ticket form statuses by id.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successStatus: 204,
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.optional(v.pipe(v.array(v.string()), v.description('List of ids to delete'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId = os
  .route({
    method: 'PUT',
    path: '/api/v2/ticket_forms/{ticket_form_id}/ticket_form_statuses/{ticket_form_status_id}',
    tags: ['Ticket Forms', 'Ticket Form Statuses'],
    summary: 'Update Ticket Form Status By Id',
    description:
      'Updates or deletes ticket form status association by id.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketFormsTicketFormIdTicketFormStatusesTicketFormStatusId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/ticket_forms/{ticket_form_id}/ticket_form_statuses/{ticket_form_status_id}',
    tags: ['Ticket Form Statuses'],
    summary: 'Delete Ticket Form Status By Id',
    description: 'Deletes a ticket form status by id.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_form_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_form_status_id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketFormsReorder = os
  .route({
    method: 'PUT',
    path: '/api/v2/ticket_forms/reorder',
    tags: ['Ticket Forms'],
    summary: 'Reorder Ticket Forms',
    description:
      '#### Allowed For\n* Admins\n\n#### Request Parameters\n\nYou can pass in the following parameter in the payload:\n\n| Name                | Type   | Comment\n| ------------------- | ------ | --------\n| ticket_form_ids     | array  | An array of ticket form ids. Example: "[2, 23, 46, 50]"\n',
    successDescription: 'Success response',
  })
  .input(ReorderTicketFormsRequestSchema)
  .output(TicketFormsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketFormsShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_forms/show_many',
    tags: ['Ticket Forms'],
    summary: 'Show Many Ticket Forms',
    description:
      'Takes an `ids` query parameter that accepts a comma-separated list of up to 100 ticket form ids. This endpoint is used primarily by the [mobile SDK](/documentation/classic-web-widget-sdks/) and the [Web Widget](/api-reference/widget/introduction/).\n\n#### Allowed For\n\n* Anyone\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ids: v.string(),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      end_user_visible: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      fallback_to_default: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      associated_to_brand: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TicketFormsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketMetrics = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_metrics',
    tags: ['Ticket Metrics'],
    summary: 'List Ticket Metrics',
    description:
      'Returns a list of tickets with their metrics.\n\nTickets are ordered chronologically by created date, from newest to oldest.\nThe last ticket listed may not be the absolute oldest ticket in your account\ndue to ticket archiving.\n\nArchived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in\nZendesk help.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(TicketMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketMetricsTicketMetricId = os
  .route({
    method: 'GET',
    path: '/api/v2/ticket_metrics/{ticket_metric_id}',
    tags: ['Ticket Metrics'],
    summary: 'Show Ticket Metrics',
    description:
      'Returns a specific metric, or the metrics of a specific ticket.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ ticket_metric_id: v.string() }))
  .output(TicketMetricsByTicketMetricIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Tickets = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets',
    tags: ['Tickets'],
    summary: 'List Tickets',
    successDescription: 'List tickets',
  })
  .input(
    v.object({
      external_id: v.optional(v.string()),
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
      support_type_scope: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .output(TicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Tickets = os
  .route({
    method: 'POST',
    path: '/api/v2/tickets',
    tags: ['Tickets'],
    summary: 'Create Ticket',
    successStatus: 201,
    successDescription: 'Create ticket',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketId = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Show Ticket',
    description:
      "Returns a number of ticket properties, but doesn't include the full comment thread. The initial comment is available in the ticket's [description property](/api-reference/ticketing/tickets/tickets/#json-format). To retrieve all the ticket's comments, use [List Comments](/api-reference/ticketing/tickets/ticket_comments/#list-comments).\n\n#### Allowed For\n* Agents",
    successDescription: 'Ticket',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include: v.optional(v.string()),
      reduced_payload_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      remove_duplicate_fields: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketsTicketId = os
  .route({
    method: 'PUT',
    path: '/api/v2/tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Update Ticket',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketsTicketId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Delete Ticket',
    description:
      '#### Allowed For\n\n* Admins\n* Agents with permission to delete tickets\n\nAgent delete permissions are set in Support. See\n[Deleting tickets](https://support.zendesk.com/hc/en-us/articles/4408883872538)\nin the Support Help Center.\n\n#### Ticket deletion rate limit\n\nYou can delete 400 tickets every 1 minute using this endpoint.\nThe rate limiting mechanism behaves as described in\n[Rate limits](/api-reference/introduction/rate-limits/) in the API introduction.\nZendesk recommends that you obey the Retry-After header values.\nTo delete many tickets, you may use [Bulk Delete Tickets](/api-reference/ticketing/tickets/tickets/#bulk-delete-tickets).',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdAudits = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/audits',
    tags: ['Ticket Audits'],
    summary: 'List Audits for a Ticket',
    description:
      'Lists the audits for a specified ticket.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n**Note**: Audits for [Archived Tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) do not support pagination for this endpoint.\n\n#### Allowed for\n\n* Agents\n',
    successDescription: 'OK response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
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
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      filter_events: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sort_order: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(TicketAuditsResponseNoneCursorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdAuditsTicketAuditId = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/audits/{ticket_audit_id}',
    tags: ['Ticket Audits'],
    summary: 'Show Audit',
    description: '#### Allowed for\n\n* Agents\n',
    successDescription: 'OK response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_audit_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketAuditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketsTicketIdAuditsTicketAuditIdMakePrivate = os
  .route({
    method: 'PUT',
    path: '/api/v2/tickets/{ticket_id}/audits/{ticket_audit_id}/make_private',
    tags: ['Ticket Audits'],
    summary: 'Change a Comment From Public To Private',
    description: '#### Allowed for\n\n* Agents\n',
    successDescription: 'description',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_audit_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdAuditsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/audits/count',
    tags: ['Ticket Audits'],
    summary: 'Count Audits for a Ticket',
    description:
      'Returns an approximate count of audits for a specified ticket. If the count exceeds 100,000, the count will return a cached result.  This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: If the total number of audits for a ticket exceeds 100,000, this endpoint returns a count of 100,000 with a `count[refreshed_at]` value of null. This value is cached for 24 hours, during which any requests returns the same count and timestamp. After 24 hours, the endpoint temporarily shows the same count again before providing an updated total.\n\n#### Allowed for\n\n* Agents\n',
    successDescription: 'Count of audits on a ticket',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketAuditsCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdCollaborators = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/collaborators',
    tags: ['Tickets'],
    summary: 'List Collaborators for a Ticket',
    description: '#### Allowed For\n\n* Agents',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ListTicketCollaboratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdComments = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/comments',
    tags: ['Ticket Comments'],
    summary: 'List Comments',
    description:
      'Returns the comments added to the ticket.\n\nEach comment may include a `content_url` for an attachment or a `recording_url` for a voice comment that points to a file that may be hosted externally. For security reasons, take care not to inadvertently send Zendesk authentication credentials to third parties when attempting to access these files. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/).\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Sorting\n\nBy default, comments are sorted by creation date in ascending order.\n\nWhen using cursor pagination, use the following parameter to change the sort order:\n\n| Name   | Type   | Required | Comments\n| ------ | ------ | -------- | --------\n| `sort` | string | no       | Possible values are "created_at" (ascending order) or "-created_at" (descending order)\n\nWhen using offset pagination, use the following parameters to change the sort order:\n\n| Name         | Type   | Required | Comments\n| ------------ | ------ | -------- | --------\n| `sort_order` | string | no       | One of `asc`, `desc`. Defaults to `asc`\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_inline_images: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort_order: v.optional(v.picklist(['asc', 'desc'])),
      sort: v.optional(v.picklist(['created_at', '-created_at'])),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
    }),
  )
  .output(TicketCommentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketsTicketIdCommentsCommentIdAttachmentsAttachmentIdRedact = os
  .route({
    method: 'PUT',
    path: '/api/v2/tickets/{ticket_id}/comments/{comment_id}/attachments/{attachment_id}/redact',
    tags: ['Attachments'],
    summary: 'Redact Comment Attachment',
    description:
      'Redaction allows you to permanently remove attachments from an existing comment on a ticket. Once removed from a comment, the attachment is replaced with an empty "redacted.txt" file.\n\nThe redaction is permanent. It is not possible to undo redaction or see what was removed. Once a ticket is closed, redacting its attachments is no longer possible.\n\nAlso, if you want to redact an inline attachment, you can use the `include_inline_images` parameter in the [List Comments](/api-reference/ticketing/tickets/ticket_comments/#list-comments) operation to obtain the inline attachment ID, and use it in the request URL.\n\n#### Allowed For\n\n* Admins\n* Agents when [deleting tickets is enabled for agents on professional accounts](https://support.zendesk.com/hc/en-us/articles/4408832689818)\n* Agents assigned to a custom role with permissions to redact ticket content (Enterprise only)\n',
    successDescription: 'OK response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      comment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      attachment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(AttachmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketsTicketIdCommentsTicketCommentIdMakePrivate = os
  .route({
    method: 'PUT',
    path: '/api/v2/tickets/{ticket_id}/comments/{ticket_comment_id}/make_private',
    tags: ['Ticket Comments'],
    summary: 'Make Comment Private',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'description',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_comment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketsTicketIdCommentsTicketCommentIdRedact = os
  .route({
    method: 'PUT',
    path: '/api/v2/tickets/{ticket_id}/comments/{ticket_comment_id}/redact',
    tags: ['Ticket Comments'],
    summary: 'Redact String in Comment',
    description:
      'Permanently removes words or strings from a ticket comment. Specify the string to redact in an object with a `text` property. Example: `\'{"text": "987-65-4320"}\'`. The characters of the word or string are replaced by the ▇ symbol.\n\nIf the comment was made by email, the endpoint also attempts to redact the string from the original email retained by Zendesk for audit purposes.\n\n**Note**: If you use the rich text editor, support for redacting formatted text (bold, italics, hyperlinks) is limited.\n\nRedaction is permanent. You can\'t undo the redaction or see *what* was removed. Once a ticket is closed, you can no longer redact strings from its comments.\n\nTo use this endpoint, the "Agents can delete tickets" option must be enabled in the Zendesk Support admin interface at **Admin** > **Settings** > **Agents**.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_comment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdCommentsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/comments/count',
    tags: ['Ticket Comments'],
    summary: 'Count Ticket Comments',
    description:
      'Returns an approximate count of the comments added to the ticket. If the count exceeds 100,000, the count will return a cached result.  This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
    successDescription: 'Count of ticket comments',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketCommentsCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdConversationLog = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/conversation_log',
    tags: ['Conversation Log'],
    summary: 'List Conversation log for Ticket',
    description:
      'Lists the conversation log events for a specified ticket.\n\n#### Pagination\n\n- Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed for\n\n* Agents\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(ConversationLogResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdEmailCcs = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/email_ccs',
    tags: ['Tickets'],
    summary: 'List Email CCs for a Ticket',
    description:
      "Returns any users cc'd on the ticket.\n\n#### Availability\n\nThe [CCs and Followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) feature must be enabled in Zendesk Support.\n\nIf the feature is not enabled, the default CC functionality is used. In that case, use [List Collaborators](/api-reference/ticketing/tickets/tickets/#list-collaborators-for-a-ticket) to list the users cc'ed on the ticket.\n\n#### Allowed For\n\n* Agents",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ListTicketEmailCCsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdFollowers = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/followers',
    tags: ['Tickets'],
    summary: 'List Followers for a Ticket',
    description:
      'Returns any users who follow the ticket.\n\n#### Availability\n\nThe [CCs and Followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) feature must be enabled in Zendesk Support.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ListTicketFollowersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdGroupSlasPolicyMetrics = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/group_slas/policy_metrics',
    tags: ['Group SLA Policies', 'Tickets'],
    summary: 'List Ticket Group SLA Policy Metrics',
    description:
      'Returns the Group SLA (OLA) policy metrics for a specific ticket.\n\n#### Availability\n\n* Accounts on the Enterprise plan\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdIncidents = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/incidents',
    tags: ['Tickets'],
    summary: 'List Ticket Incidents',
    description:
      '#### Allowed For\n\n* Agents\n\n#### Pagination\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ListTicketIncidentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdMacrosMacroIdApply = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/macros/{macro_id}/apply',
    tags: ['Macros'],
    summary: 'Show Ticket After Changes',
    description:
      "Returns the full ticket object as it would be after applying the macro to the ticket.\nIt doesn't actually change the ticket.\n\nTo get only the ticket fields that would be changed by the macro,\nsee [Show Changes to Ticket](#show-changes-to-ticket).\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success Response',
  })
  .input(
    v.object({
      macro_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      normalize_comment: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(MacroApplyTicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketsTicketIdMarkAsSpam = os
  .route({
    method: 'PUT',
    path: '/api/v2/tickets/{ticket_id}/mark_as_spam',
    tags: ['Tickets'],
    summary: 'Mark Ticket as Spam and Suspend Requester',
    description: '#### Allowed For\n\n* Agents',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketsTicketIdMerge = os
  .route({
    method: 'POST',
    path: '/api/v2/tickets/{ticket_id}/merge',
    tags: ['Tickets'],
    summary: 'Merge Tickets into Target Ticket',
    description:
      "Merges one or more tickets into the ticket with the specified id.\n\nSee [Merging tickets](https://support.zendesk.com/hc/en-us/articles/4408882445594)\nin the Support Help Center for ticket merging rules.\n\nAny attachment to the source ticket is copied to the target ticket.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents\n\nAgents in the Enterprise account must have merge permissions.\nSee [Creating custom roles and assigning agents](https://support.zendesk.com/hc/en-us/articles/4408882153882) in Zendesk help.\n\n#### Available parameters\n\nThe request takes a data object with the following properties:\n\n| Name                     | Type    | Required | Comments                                                |\n| ------------------------ | ------- | -------- | ------------------------------------------------------- |\n| ids                      | array   | yes      | Ids of tickets to merge into the target ticket          |\n| target_comment           | string  | no       | Private comment to add to the target ticket. This comment is optional but strongly recommended |\n| source_comment           | string  | no       | Private comment to add to the source ticket. This comment is optional but strongly recommended |\n| target_comment_is_public | boolean | no       | Whether comments in the target ticket are public or private   |\n| source_comment_is_public | boolean | no       | Whether comments in the source tickets are public or private |\n\n`target_comment` and `source_comment` can be used to provide a reason for the merge for recordkeeping purposes. If the source ticket has attachments, they are included in `target_comment`.\n\nComments are private and can't be modified in the following cases:\n\n  * Any of the sources or target tickets are private\n  * Any of the sources or target tickets were created through X (formerly Twitter), Facebook or the Channel framework\n\nIn any other case, comments default to private but can be modified with the comment privacy parameters.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
        v.pipe(v.boolean(), v.description('Whether comment in target ticket is public or private')),
      ),
    }),
  )
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdMetricEvents = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/metric_events',
    tags: ['Ticket Metric Events', 'Tickets'],
    summary: 'List Ticket Metric Events by Ticket',
    description:
      'Lists the ticket metric events for a specific ticket. Returns a sorted list by\nmetric instance, grouped by metric name.\n\n#### Allowed For\n\n* Admins, Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdMetrics = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/metrics',
    tags: ['Ticket Metrics', 'Tickets'],
    summary: 'Show Ticket Metrics By Ticket',
    description: 'Returns the metrics for a specific ticket.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketMetricsByTicketMetricIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdParentTicketTasks = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/parent_ticket_tasks',
    tags: ['Task Lists'],
    summary: 'List Parent Ticket References',
    description:
      'Returns parent tickets and task items that link to the specified subticket. If the ticket has no parent task links, `parent_ticket_tasks` is empty.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ParentTicketTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdRelated = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/related',
    tags: ['Tickets'],
    summary: 'Ticket Related Information',
    description:
      'The request returns a data object with the following properties:\n\n| Name                | Type    | Comment\n| ------------------- | ------- | -------\n| topic_id            | string  | Related topic in the Web portal (deprecated feature)\n| jira_issue_ids      | array   | Array of associated jira issues\n| followup_source_ids | array   | Sources to follow up\n| from_archive        | boolean | Is true if the current ticket is archived\n| incidents           | integer | A count of related incident occurrences\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketRelatedInformationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketsTicketIdSatisfactionRating = os
  .route({
    method: 'POST',
    path: '/api/v2/tickets/{ticket_id}/satisfaction_rating',
    tags: ['Satisfaction Ratings'],
    summary: 'Create a Satisfaction Rating',
    description:
      'Creates a CSAT rating for a solved ticket, or for a ticket that was previously\nsolved and then reopened.\n\nOnly the end user listed as the ticket requester can create a satisfaction rating for the ticket.\n\nOnly "good" and "bad" are valid values for the score when creating a rating. Other states, like "offered", are not valid and will result in a 422 error.\n\n#### Allowed For\n\n* End user who requested the ticket\n\nThe end user must be a verified user.\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      satisfaction_rating: SatisfactionRatingInputSchema,
    }),
  )
  .output(SatisfactionRatingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdSkips = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/skips',
    tags: ['Ticket Skips', 'Tickets'],
    summary: 'List Ticket Skips By Ticket',
    description:
      'Returns the skips for a specific ticket.\n\nArchived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in\nthe Support Help Center.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n* Agents with "View only" or higher reports permissions in Support.\n  These permissions are distinct from Explore permissions.\n* Agents retrieving their own skips\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sort_order: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(TicketSkipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdSlasPolicyMetrics = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/slas/policy_metrics',
    tags: ['SLA Policies', 'Tickets'],
    summary: 'List Ticket SLA Policy Metrics',
    description:
      'Returns the SLA policy metrics for a specific ticket.\n\n#### Availability\n\n* Accounts on the Enterprise plan\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdTags = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/tags',
    tags: ['Tags'],
    summary: 'List Resource Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TagsByObjectIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketsTicketIdTags = os
  .route({
    method: 'POST',
    path: '/api/v2/tickets/{ticket_id}/tags',
    tags: ['Tags'],
    summary: 'Set Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketsTicketIdTags = os
  .route({
    method: 'PUT',
    path: '/api/v2/tickets/{ticket_id}/tags',
    tags: ['Tags'],
    summary: 'Add Tags',
    description:
      'You can also add tags to multiple tickets with the [Update Many\nTickets](/api-reference/ticketing/tickets/tickets/#update-many-tickets) endpoint.\n\n#### Safe Update\n\nIf the same ticket is updated by multiple API requests at\nthe same time, some tags could be lost because of ticket\nupdate collisions. Include `updated_stamp` and `safe_update`\nproperties in the request body to make a safe update.\n\nFor `updated_stamp`, retrieve and specify the ticket\'s\nlatest `updated_at` timestamp. The tag update only occurs\nif the `updated_stamp` timestamp matches the ticket\'s\nactual `updated_at` timestamp at the time of the request.\nIf the timestamps don\'t match (in other words, if the\nticket was updated since you retrieved the ticket\'s\nlast `updated_at` timestamp), the request returns a\n409 Conflict error.\n\n#### Example\n\n```js\n{\n  "tags": ["customer"],\n  "updated_stamp":"2019-09-12T21:45:16Z",\n  "safe_update":"true"\n}\n```\n\nFor details, see [Protecting against ticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions).\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketsTicketIdTags = os
  .route({
    method: 'DELETE',
    path: '/api/v2/tickets/{ticket_id}/tags',
    tags: ['Tags'],
    summary: 'Remove Tags',
    description:
      'You can also delete tags from multiple tickets with the\n[Update Many Tickets](/api-reference/ticketing/tickets/tickets/#update-many-tickets) endpoint.\n\nThis endpoint supports safe updates. See [Safe Update](/api-reference/ticketing/ticket-management/tags/#safe-update).\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tags: v.optional(v.string()),
    }),
  )
  .output(TagsByObjectIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketsTicketIdTaskItemsTaskItemIdSubticket = os
  .route({
    method: 'POST',
    path: '/api/v2/tickets/{ticket_id}/task_items/{task_item_id}/subticket',
    tags: ['Task Lists'],
    summary: 'Create Subticket',
    description:
      'Creates a ticket and links it to the specified task item as a subticket. The parent ticket must not already be a subticket.\n\n`subject` and `comment.body` are required. `comment.body` can contain up to 1,000 characters.\n\n#### Allowed For\n\n* Agents',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/task_items/{task_item_id}/task_links',
    tags: ['Task Lists'],
    summary: 'List Linked Tickets',
    description:
      'Returns tickets linked to the specified task item.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      task_item_id: v.string(),
    }),
  )
  .output(TaskObjectLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinks = os
  .route({
    method: 'POST',
    path: '/api/v2/tickets/{ticket_id}/task_items/{task_item_id}/task_links',
    tags: ['Task Lists'],
    summary: 'Link Existing Ticket',
    description:
      'Links an existing ticket to the specified task item. A task item can have one linked ticket.\n\n#### Allowed For\n\n* Agents',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketsTicketIdTaskItemsTaskItemIdTaskLinksTaskObjectLinkId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/tickets/{ticket_id}/task_items/{task_item_id}/task_links/{task_object_link_id}',
    tags: ['Task Lists'],
    summary: 'Unlink Ticket',
    description:
      'Deletes the link between the specified task item and ticket. This does not delete the ticket or the task item.\n\n#### Allowed For\n\n* Agents',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      task_item_id: v.string(),
      task_object_link_id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsTicketIdTaskLists = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/{ticket_id}/task_lists',
    tags: ['Task Lists'],
    summary: 'Show Task Lists for Ticket',
    description:
      "Returns the task lists attached to the specified ticket. A ticket can have zero, one, or many task lists, so `task_lists` is an array of 0 to N task lists. It's empty when the ticket has no task lists attached.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TaskListByTicketIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketsTicketIdTaskLists = os
  .route({
    method: 'POST',
    path: '/api/v2/tickets/{ticket_id}/task_lists',
    tags: ['Task Lists'],
    summary: 'Create Task List',
    description:
      "Adds a task list to the specified ticket. There are two ways to create a task list:\n\n**Create from a template:** Include `task_list_template_id` in the request body. The new task list will inherit the template's name, description, and task items.\n\n**Create a custom task list:** Include `name` (and optionally `description`) instead of `task_list_template_id`. Custom task lists have no template and allow you to add, update, and delete task items individually.\n\nA ticket can hold more than one task list, up to the account's task list limit. Requests beyond that limit return a 422 error.\n\n#### Allowed For\n\n* Agents",
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsAutocomplete = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/autocomplete',
    tags: ['Tickets'],
    summary: 'Autocomplete Tickets',
    description:
      'Returns tickets whose subject matches the value specified in the `name`\nparameter.\n\n#### Allowed For\n\n* Agents',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      support_type_scope: v.optional(v.string()),
      field_id: v.optional(v.string()),
      source: v.optional(v.string()),
    }),
  )
  .output(TicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/count',
    tags: ['Tickets'],
    summary: 'Count Tickets',
    description:
      "Returns an approximate count of tickets in the account. If the count exceeds 100,000, it is updated every 24 hours.\n\n`ccd` lists tickets that the specified user is cc'd on.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents",
    successDescription: 'Count of tickets',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TicketsCreateMany = os
  .route({
    method: 'POST',
    path: '/api/v2/tickets/create_many',
    tags: ['Tickets'],
    summary: 'Create Many Tickets',
    description:
      "Accepts an array of up to 100 ticket objects. **Note**: Every ticket created with this endpoint may be affected by your business rules, which can include sending email notifications to your end users. If you are importing historical tickets or creating more than 1000 tickets, consider using the [Ticket Bulk Import](/api-reference/ticketing/tickets/ticket_import/#ticket-bulk-import) endpoint.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n* Agents",
    successDescription: 'Create many tickets',
  })
  .input(TicketsCreateRequestSchema)
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TicketsDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/tickets/destroy_many',
    tags: ['Tickets'],
    summary: 'Bulk Delete Tickets',
    description:
      "Accepts a comma-separated list of up to 100 ticket ids.\n\n#### Allowed For\n\n* Admins\n* Agents with permission to delete tickets\n\nAgent delete permissions are set in Support. See\n[Deleting tickets](https://support.zendesk.com/hc/en-us/articles/4408883872538)\nin the Support Help Center.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.",
    successDescription: 'Successful response',
  })
  .input(v.object({ ids: v.string() }))
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketsMarkManyAsSpam = os
  .route({
    method: 'PUT',
    path: '/api/v2/tickets/mark_many_as_spam',
    tags: ['Tickets'],
    summary: 'Bulk Mark Tickets as Spam',
    description:
      "Accepts a comma-separated list of up to 100 ticket ids.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Agents",
    successDescription: 'Successful response',
  })
  .input(v.object({ ids: v.string() }))
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsMessagingConversationsConversationIdTicket = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/messaging/conversations/{conversation_id}/ticket',
    tags: ['Tickets'],
    summary: 'Show Ticket by Messaging Conversation ID',
    description:
      "Returns the active ticket associated with the given Sunshine Conversations conversation id.\n\nA ticket is considered active when it's open and the messaging session is still in progress.\nA ticket becomes inactive when any of the following occur:\n\n* The ticket is closed\n* An agent ends the messaging session\n* A trigger ends the messaging session\n\n#### Allowed For\n* Agents with the `view_private_content` permission",
    successDescription: 'Ticket',
  })
  .input(
    v.object({
      conversation_id: v.pipe(v.string(), v.metadata({ examples: ['f82db38d3dbf67fe2d1e1233'] })),
    }),
  )
  .output(TicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsRecent = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/recent',
    tags: ['Tickets'],
    summary: 'List Recent Tickets',
    description:
      'Lists up to five tickets that the requesting agent recently viewed or created in the agent interface.\n\n#### Allowed For\n* Agents',
    successDescription: 'List recently viewed tickets',
  })
  .output(TicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TicketsShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/tickets/show_many',
    tags: ['Tickets'],
    summary: 'Show Multiple Tickets',
    description:
      'Accepts a comma-separated list of ticket ids to return.\n\nThis endpoint will return up to 100 tickets records.\n\n#### Allowed For\n* Agents',
    successDescription: 'List tickets',
  })
  .input(v.object({ ids: v.string(), include: v.optional(v.string()) }))
  .output(TicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TicketsUpdateMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/tickets/update_many',
    tags: ['Tickets'],
    summary: 'Update Many Tickets',
    description:
      'Accepts an array of up to 100 ticket objects, or a comma-separated list of up to 100 ticket ids.',
    successDescription: 'Successful response',
  })
  .input(v.object({ ids: v.optional(v.string()) }))
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TriggerCategories = os
  .route({
    method: 'GET',
    path: '/api/v2/trigger_categories',
    tags: ['Trigger Categories'],
    summary: 'List Ticket Trigger Categories',
    description:
      'Returns all the ticket trigger categories in the account.\n\n#### Pagination\n\n* Cursor pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'A paged array of ticket trigger categories',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.string(),
              before: v.string(),
              size: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(
        v.picklist([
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
      include: v.optional(v.literal('rule_counts')),
    }),
  )
  .output(v.intersect([TriggerCategoriesResponseSchema, PaginationSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TriggerCategories = os
  .route({
    method: 'POST',
    path: '/api/v2/trigger_categories',
    tags: ['Trigger Categories'],
    summary: 'Create Ticket Trigger Category',
    description: 'Creates a ticket trigger category.',
    successDescription: 'The created ticket trigger category',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TriggerCategoriesTriggerCategoryId = os
  .route({
    method: 'GET',
    path: '/api/v2/trigger_categories/{trigger_category_id}',
    tags: ['Trigger Categories'],
    summary: 'Show Ticket Trigger Category',
    description: 'Returns the ticket trigger category with the specified ID.',
    successDescription: 'The requested ticket trigger category',
  })
  .input(v.object({ trigger_category_id: v.string() }))
  .output(TriggerCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TriggerCategoriesTriggerCategoryId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/trigger_categories/{trigger_category_id}',
    tags: ['Trigger Categories'],
    summary: 'Delete Ticket Trigger Category',
    description: 'Deletes the ticket trigger category with the specified ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ trigger_category_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV2TriggerCategoriesTriggerCategoryId = os
  .route({
    method: 'PATCH',
    path: '/api/v2/trigger_categories/{trigger_category_id}',
    tags: ['Trigger Categories'],
    summary: 'Update Ticket Trigger Category',
    description: 'Updates the ticket trigger category with the specified ID.',
    successDescription: 'The updated trigger category',
  })
  .input(
    v.object({
      trigger_category_id: v.string(),
      trigger_category: v.optional(TriggerCategoryRequestSchema),
    }),
  )
  .output(TriggerCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TriggerCategoriesJobs = os
  .route({
    method: 'POST',
    path: '/api/v2/trigger_categories/jobs',
    tags: ['Trigger Categories'],
    summary: 'Create Batch Job for Ticket Trigger Categories',
    description:
      'Creates a job that performs a batch operation for the given ticket trigger categories.',
    successDescription: 'The response to the batch job',
  })
  .input(BatchJobRequestSchema)
  .output(BatchJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Triggers = os
  .route({
    method: 'GET',
    path: '/api/v2/triggers',
    tags: ['Triggers'],
    summary: 'List Ticket Triggers',
    description:
      'Lists all ticket triggers for the current account.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported. The usage sideloads are only supported on the Support Professional or Suite Growth plan or above.\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each trigger, if present\n| permissions      | The permissions for each trigger\n| usage_1h         | The number of times each trigger has been used in the past hour\n| usage_24h        | The number of times each trigger has been used in the past day\n| usage_7d         | The number of times each trigger has been used in the past week\n| usage_30d        | The number of times each trigger has been used in the past thirty days\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort: v.optional(v.string()),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      category_id: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(TriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Triggers = os
  .route({
    method: 'POST',
    path: '/api/v2/triggers',
    tags: ['Triggers'],
    summary: 'Create Trigger',
    description: '#### Allowed For\n\n* Agents\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(TriggerWithCategoryRequestSchema)
  .output(TriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TriggersTriggerId = os
  .route({
    method: 'GET',
    path: '/api/v2/triggers/{trigger_id}',
    tags: ['Triggers'],
    summary: 'Show Ticket Trigger',
    description:
      '#### Allowed For\n\n* Agents\n\nThe Via Type value is a number instead of a text string. See [Via types reference](/documentation/ticketing/reference-guides/via-types/) for the keys.\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      trigger_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TriggersTriggerId = os
  .route({
    method: 'PUT',
    path: '/api/v2/triggers/{trigger_id}',
    tags: ['Triggers'],
    summary: 'Update Ticket Trigger',
    description:
      '#### Allowed For\n\n* Agents\n\n#### Note\n\nUpdating a condition or action updates both the conditions and actions arrays,\nclearing all existing values of both arrays. Include all your conditions\nand actions when updating any condition or action.\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      trigger_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      trigger: v.optional(TriggerUpdateObjectSchema),
    }),
  )
  .output(TriggerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TriggersTriggerId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/triggers/{trigger_id}',
    tags: ['Triggers'],
    summary: 'Delete Ticket Trigger',
    description: '#### Allowed For\n\n* Agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      trigger_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TriggersTriggerIdRevisions = os
  .route({
    method: 'GET',
    path: '/api/v2/triggers/{trigger_id}/revisions',
    tags: ['Triggers'],
    summary: 'List Ticket Trigger Revisions',
    description:
      'List the revisions associated with a ticket trigger. Ticket trigger revision history is only available on Enterprise plans.\n\n#### Allowed For\n\n * Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name  | Will sideload\n| ----- | -------------\n| users | The user that authored each revision\n\n#### Pagination\n\nThis endpoint uses cursor-based pagination. The records are ordered in\ndescending order by the `created_at` timestamp, then by `id` on duplicate\n`created_at` values.\n\nThe `cursor` parameter is a non-human-readable argument you can use to move\nforward or backward in time.\n\nEach JSON response will contain the following attributes to help you get\nmore results:\n\n- `after_url` requests more recent results\n- `before_url` requests older results\n- `after_cursor` is the cursor to build the request yourself\n- `before_cursor` is the cursor to build the request yourself\n\nThe properties are null if no more records are available.\n\nYou can request a maximum of 1000 records using the `limit` parameter. If\nno `limit` parameter is supplied, it will default to 1,000.\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      trigger_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      cursor: v.optional(v.string()),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      include: v.optional(v.string()),
    }),
  )
  .output(TriggerRevisionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TriggersTriggerIdRevisionsTriggerRevisionId = os
  .route({
    method: 'GET',
    path: '/api/v2/triggers/{trigger_id}/revisions/{trigger_revision_id}',
    tags: ['Triggers'],
    summary: 'Show Ticket Trigger Revision',
    description:
      'Fetches a revision associated with a ticket trigger. Ticket trigger revision history is only available on Enterprise plans.\n\n#### Allowed For\n\n * Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name  | Will sideload\n| ----- | -------------\n| users | The user that authored each revision\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      trigger_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      trigger_revision_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(TriggerRevisionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TriggersActive = os
  .route({
    method: 'GET',
    path: '/api/v2/triggers/active',
    tags: ['Triggers'],
    summary: 'List Active Ticket Triggers',
    description:
      'Lists all active ticket triggers.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each ticket trigger, if present\n| permissions      | The permissions for each trigger\n| usage_1h         | The number of times each ticket trigger has been used in the past hour\n| usage_24h        | The number of times each ticket trigger has been used in the past day\n| usage_7d         | The number of times each ticket trigger has been used in the past week\n| usage_30d        | The number of times each ticket trigger has been used in the past thirty days\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      sort: v.optional(v.string()),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      category_id: v.optional(v.string()),
    }),
  )
  .output(TriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TriggersDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/triggers/definitions',
    tags: ['Triggers'],
    summary: 'List Ticket Trigger Action and Condition Definitions',
    description:
      'Returns the definitions of the actions a ticket trigger can perform and the\ndefinitions of the conditions under which a ticket trigger can execute. The\ndefinition of the action includes a title ("Status"), a type ("list"), and\npossible values. The definition of the condition includes the same fields\nas well as the possible operators.\n\nFor a list of supported actions, see the [Actions reference](/documentation/ticketing/reference-guides/actions-reference)\nFor a list of supported conditions, see the [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(TriggerDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2TriggersDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/triggers/destroy_many',
    tags: ['Triggers'],
    summary: 'Bulk Delete Ticket Triggers',
    description:
      'Deletes the ticket triggers corresponding to the provided comma-separated list of IDs.\n\n#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe DELETE request takes one parameter, an `ids` object that lists the\nticket triggers to delete.\n\n| Name | Description\n| ---- | -----------\n| ids  | The IDs of the triggers to delete\n\n#### Example request\n\n```js\n{\n  "ids": "25,23,27,22"\n}\n```\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(v.object({ ids: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TriggersLimits = os
  .route({
    method: 'GET',
    path: '/api/v2/triggers/limits',
    tags: ['Triggers'],
    summary: 'Show Ticket Trigger Limits',
    description:
      "Returns the number of active ticket triggers on the account and the maximum number of active ticket triggers allowed on the account's plan.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .output(TriggerLimitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TriggersReorder = os
  .route({
    method: 'PUT',
    path: '/api/v2/triggers/reorder',
    tags: ['Triggers'],
    summary: 'Reorder Ticket Triggers',
    description:
      'Alters the firing order of ticket triggers in the account. See\n[Reordering and sorting triggers](https://support.zendesk.com/hc/en-us/articles/10356973691546)\nin the Zendesk Help Center. The firing order is set in a `trigger_ids` array in the request body.\n\nYou must include the id of every **active** ticket trigger in the account to reorder the ticket triggers — inactive triggers are excluded by the endpoint and must not be sent. If not, the endpoint will return a `400 Bad Request` (`Invalid attribute`) error and nothing is reordered.\n\nReordering ticket triggers via the API is not permitted if you have more than one ticket trigger category. If there is more than one\nticket trigger category, the endpoint will return a `LimitOneCategory` error.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response (empty body)',
  })
  .input(TriggerReorderRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TriggersSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/triggers/search',
    tags: ['Triggers'],
    summary: 'Search Ticket Triggers',
    description:
      '#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported. For more information, see [Side-loading](/documentation/ticketing/using-the-zendesk-api/side_loading/).\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each ticket trigger, if present\n| permissions      | The permissions for each ticket trigger\n| usage_1h         | The number of times each ticket trigger has been used in the past hour\n| usage_24h        | The number of times each ticket trigger has been used in the past day\n| usage_7d         | The number of times each ticket trigger has been used in the past week\n| usage_30d        | The number of times each ticket trigger has been used in the past thirty days\n\n#### Filter\n\nUse the `filter` query parameter to filter a ticket trigger search by one or more attributes. For example, the following `filter` argument filters ticket triggers by the `description` attribute:\n\n```json\n{\n  "json": {\n    "description": "Close a ticket"\n  }\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      query: v.optional(v.string()),
      filter: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sort: v.optional(v.string()),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      include: v.optional(v.string()),
    }),
  )
  .output(TriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2TriggersUpdateMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/triggers/update_many',
    tags: ['Triggers'],
    summary: 'Update Many Ticket Triggers',
    description:
      'Updates the position or the active status of multiple ticket triggers. Any additional properties are ignored.\n\n#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe PUT request expects a `triggers` object that lists the ticket triggers to update.\n\nA maximum of 100 ticket triggers can be updated per request.\n\nEach ticket trigger may have the following properties:\n\n| Name        | Mandatory | Description\n| --------    | --------- | -----------\n| id          | yes       | The ID of the ticket trigger to update\n| position    | no        | The new position of the ticket trigger\n| active      | no        | The active status of the ticket trigger (true or false)\n| category_id | no        | The ID of the new category the ticket trigger is to be moved to\n\n#### Example Request\n\n```js\n{\n  "triggers": [\n    {"id": 25, "position": 3},\n    {"id": 23, "position": 5},\n    {"id": 27, "position": 9},\n    {"id": 22, "position": 7}\n  ]\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(TriggerBulkUpdateRequestSchema)
  .output(TriggersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TriggersValidate = os
  .route({
    method: 'POST',
    path: '/api/v2/triggers/validate',
    tags: ['Triggers'],
    summary: 'Validate Ticket Trigger',
    description:
      'Validates a ticket trigger definition without creating or updating a trigger record. Useful for checking whether trigger conditions and actions are valid before submitting a create or update request.\n\nThis endpoint applies create-time validation, so the body must include the required fields (`title` and `actions`); partial update bodies (which omit them) are not accepted here even though `UpdateTrigger` accepts them.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Validation result',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Uploads = os
  .route({
    method: 'POST',
    path: '/api/v2/uploads',
    tags: ['Attachments'],
    summary: 'Upload Files',
    description:
      "Uploads a file that can be attached to a ticket comment. It doesn't attach the file to the comment. For details and examples, see [Attaching ticket comments with the API](/documentation/ticketing/managing-tickets/adding-ticket-attachments-with-the-api/).\n\nThe endpoint has a required `filename` query parameter. The parameter specifies what the file will be named when attached to the ticket comment (to give the agent more context about the file). The parameter does not specify the file on the local system to be uploaded. While the two names can be different, their file extensions must be the same. If they don't match, the agent's browser or file reader could give an error when attempting to open the attachment.\n\nThe `Content-Type` header must contain a recognized MIME type that correctly describes the type of the uploaded file. Failing to send a recognized, correct type may cause undesired behavior. For example, in-browser audio playback may be interrupted by the browser's security mechanisms for MP3s uploaded with an incorrect type.\n\nAdding multiple files to the same upload is handled by splitting requests and passing the API token received from the first request to each subsequent request. The token is valid for 60 minutes.\n\n**Note**: Even if [private attachments](https://support.zendesk.com/hc/en-us/articles/8435939957914) are enabled in the Zendesk Support instance, uploaded files are visible to any authenticated user at the `content_URL` specified in the [JSON response](#json-format) until the upload token is consumed. Once a file is associated with a ticket or post, visibility is restricted to users with access to the ticket or post with the attachment.\n\n#### Allowed For\n\n* End users\n",
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(v.object({ filename: v.string() }))
  .output(AttachmentUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UploadsToken = os
  .route({
    method: 'DELETE',
    path: '/api/v2/uploads/{token}',
    tags: ['Attachments'],
    summary: 'Delete Upload',
    description: '#### Allowed for\n\n* End Users\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(v.object({ token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UserFields = os
  .route({
    method: 'GET',
    path: '/api/v2/user_fields',
    tags: ['User Fields'],
    summary: 'List User Fields',
    description:
      'Returns a list of custom user fields in your account. Fields are returned in the order that you specify in your user fields configuration in Zendesk Support. Clients should cache this resource for the duration of their API usage and map the key for each User Field to the values returned under the `user_fields` attribute on the [User](/api-reference/ticketing/users/users/) resource.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      resolve_dc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UserFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UserFields = os
  .route({
    method: 'POST',
    path: '/api/v2/user_fields',
    tags: ['User Fields'],
    summary: 'Create User Field',
    description:
      'Creates any of the following custom field types:\n\n* text (default when no "type" is specified)\n* textarea\n* checkbox\n* date\n* integer\n* decimal\n* regexp\n* dropdown\n* tagger\n* lookup\n* multiselect\n\nSee [About custom field types](https://support.zendesk.com/hc/en-us/articles/4408838961562) in Zendesk help.\n\n#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(UserFieldRequestSchema)
  .output(UserFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UserFieldsUserFieldId = os
  .route({
    method: 'GET',
    path: '/api/v2/user_fields/{user_field_id}',
    tags: ['User Fields'],
    summary: 'Show User Field',
    description: '#### Allowed for\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
    }),
  )
  .output(UserFieldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UserFieldsUserFieldId = os
  .route({
    method: 'PUT',
    path: '/api/v2/user_fields/{user_field_id}',
    tags: ['User Fields'],
    summary: 'Update User Field',
    description:
      '#### Updating a Dropdown (Tagger) or Multiselect Field\n\nDropdown and multiselect fields return an array of `custom_field_options` which specify the name, value, and order of the list of dropdown or multiselect options.\nUnderstand the following behavior when updating a dropdown or multiselect field:\n\n- All options must be passed on update. Options that are not passed will be removed. As a result, these values will be removed from any organizations.\n- To create a new option, pass a null `id` along with `name` and `value`.\n- To update an existing option, pass its `id` along with `name` and `value`.\n- To re-order an option, reposition it in the `custom_field_options` array relative to the other options.\n- To remove an option, omit it from the list of options upon update.\n\n#### Example Request\n\n```bash\ncurl https://{subdomain}.zendesk.com/api/v2/user_fields/{user_field_id} \\\n  -H "Content-Type: application/json" -X PUT \\\n  -d \'{"user_field": {"custom_field_options": [{"id": 124, "name": "Option 2", "value": "option_2"}, {"id": 123, "name": "Option 1", "value": "option_1"}, {"id": 125, "name": "Option 2", "value": "option_3"}]}}\' \\\n  -v -H "Authorization: Bearer {access_token}"\n```\n#### Allowed for\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UserFieldsUserFieldId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/user_fields/{user_field_id}',
    tags: ['User Fields'],
    summary: 'Delete User Field',
    description: '#### Allowed for\n\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      user_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UserFieldsUserFieldIdOptions = os
  .route({
    method: 'GET',
    path: '/api/v2/user_fields/{user_field_id}/options',
    tags: ['User Fields'],
    summary: 'List User Field Options',
    description:
      'Returns a list of custom user field options for the given dropdown user field.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
    }),
  )
  .output(CustomFieldOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UserFieldsUserFieldIdOptions = os
  .route({
    method: 'POST',
    path: '/api/v2/user_fields/{user_field_id}/options',
    tags: ['User Fields'],
    summary: 'Create or Update a User Field Option',
    description:
      'Creates a new option or updates an existing option for the given drop-down user field.\n\nTo update an option, include the id of the option in the `custom_field_option` object. Example: `{"custom_field_option": {"id": 10002, "name": "Pineapples", ... }`. If an option exists for the given ID, the option will be updated. Otherwise, a new option will be created.\n\n#### Response\n\nReturns one of the following status codes:\n\n- 200 with `Location: /api/v2/user_fields/{user_field_id}/options` if the user field option already exists in the database\n- 201 with `Location: /api/v2/user_fields/{user_field_id}/options` if the user field option is new\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UserFieldsUserFieldIdOptionsUserFieldOptionId = os
  .route({
    method: 'GET',
    path: '/api/v2/user_fields/{user_field_id}/options/{user_field_option_id}',
    tags: ['User Fields'],
    summary: 'Show a User Field Option',
    description: '#### Allowed for\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      user_field_option_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(CustomFieldOptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UserFieldsUserFieldIdOptionsUserFieldOptionId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/user_fields/{user_field_id}/options/{user_field_option_id}',
    tags: ['User Fields'],
    summary: 'Delete User Field Option',
    description: '#### Allowed for\n* Admins\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      user_field_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.string(),
      ]),
      user_field_option_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UserFieldsReorder = os
  .route({
    method: 'PUT',
    path: '/api/v2/user_fields/reorder',
    tags: ['User Fields'],
    summary: 'Reorder User Field',
    description: '#### Allowed For\n\n* Admins\n',
    successDescription: 'Success response',
  })
  .input(UserFieldsReorderRequestSchema)
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UserFieldsShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/user_fields/show_many',
    tags: ['User Fields'],
    summary: 'Show Many User Fields',
    description: 'Returns multiple user fields by their keys.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(v.object({ keys: v.optional(v.string()) }))
  .output(UserFieldsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Users = os
  .route({
    method: 'GET',
    path: '/api/v2/users',
    tags: ['Users'],
    summary: 'List Users',
    description:
      '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      role: v.optional(v.string()),
      'role[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      permission_set: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      external_id: v.optional(v.string()),
      include: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      brand_id: v.optional(
        v.union([
          v.literal('all'),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ]),
      ),
    }),
  )
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Users = os
  .route({
    method: 'POST',
    path: '/api/v2/users',
    tags: ['Users'],
    summary: 'Create User',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(UserRequestSchema)
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserId = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}',
    tags: ['Users'],
    summary: 'Show User',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserId = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}',
    tags: ['Users'],
    summary: 'Update User',
    description: 'Updates a user.\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
                    (input) => typeof input !== 'object' || input === null || Array.isArray(input),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersUserId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{user_id}',
    tags: ['Users'],
    summary: 'Delete User',
    description:
      'Deletes the user and associated records from the account.\n\n**Warning**:\n\n* Deleted users are not recoverable.\n* Both agents and administrators can soft delete users in the agent interface in Zendesk Support. Agents with permission can delete end users, while administrators can delete all users except the account owner.\n\nTo comply with GDPR, a further step is needed. See [Permanently Delete User](/api-reference/ticketing/users/users/#permanently-delete-user).\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdBrandAgents = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/brand_agents',
    tags: ['Brand Agents', 'Users'],
    summary: 'List Brand Agent Memberships By User',
    description:
      'Returns a list of all brand agent memberships for a specific user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Admins\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(BrandAgentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdBrandAgentsBrandAgentId = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/brand_agents/{brand_agent_id}',
    tags: ['Brand Agents', 'Users'],
    summary: 'Show Brand Agent Membership By User',
    description:
      'Returns a specific brand agent membership for a user.\n\n#### Allowed For\n\n* Admins\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      brand_agent_id: v.string(),
    }),
  )
  .output(BrandAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersUserIdClone = os
  .route({
    method: 'POST',
    path: '/api/v2/users/{user_id}/clone',
    tags: ['Users', 'Brand User Migrations'],
    summary: 'Clone User into a Separated Brand',
    description:
      "Creates a user in the brand selected by `user.separation` and moves that\nbrand's ticket references from the source to the new user. The source stays\nin its original scope; references for other brands remain with it.\n\nThe source must be an active end user in account scope or another brand's\nscope. The destination must be an active brand currently accepting users\ninto its separated scope. Cloning into account scope or the source's own\nscope is not supported. Ticket-sharing users cannot be cloned. Matching\nidentities or external IDs already owned in the destination scope cause\nrejection; use Merge or Move References to reuse an existing user.\n\nNo brand interactions are required. This explicitly chosen action can\ntherefore preserve a source that the brand-run migration would update or\nignore. No brand migration run or `migration_id` is required.\n\nReturns HTTP 200 with a `brand_user_migration`, a null `migration_id`, and\nnested `job_status`. Work runs asynchronously. Poll the returned URL with\nthe global OAuth `read` scope. The completed job's `results` is a single\nobject, not an array; inspect `success` and `status`. A successful result's\n`migrated_user_id` identifies the new user. Submission is not completion:\neligibility and ticket-volume checks can still reject the background work.\n`source_user` uses the standard [User JSON format](/api-reference/ticketing/users/users/#json-format).\nResponse examples below show selected user fields, not the complete user object.\n\n#### Allowed For\n\n* Admins and agents permitted to edit the source user and the user in the destination scope\n\n#### Availability\n\nRequires full brand user separation and customer-directed migrations enabled\nfor the account. Returns 404 when this feature is unavailable; authorization\nor parameter checks can fail before the feature check.\n",
    successDescription: 'Clone submitted; poll the nested job URL for the result',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user: v.object({ separation: UserBrandSeparationInputSchema }),
    }),
  )
  .output(AdHocUserMigrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdComplianceDeletionStatuses = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/compliance_deletion_statuses',
    tags: ['Users'],
    summary: 'Show Compliance Deletion Statuses',
    description:
      'Returns the GDPR status for each user per area of compliance. A Zendesk area of compliance is typically a product like "support/explore" but can be more fine-grained for areas within the product lines.\n\nIf the user is not in the account, the request returns a 404 status.\n\n```http\nStatus: 404\n{\n  "error":"RecordNotFound",\n  "description":"Not found"\n}\n```\n\n#### Allowed For\n\n* Agents, with restrictions\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      application: v.optional(v.string()),
    }),
  )
  .output(ComplianceDeletionStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdEntitlementsFull = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/entitlements/full',
    tags: ['Users'],
    summary: 'Get Full User Entitlements',
    description:
      'Returns the full entitlements for all Zendesk products (Explore, Voice, Knowledge, Live Chat) for the specified user. This includes the role name and active status for each product.\n\n An entitlement is only considered active if both of the following conditions apply: the user has access and the product is active on the account.\n\n#### Allowed For\n\n* Agents\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:read` or `read`\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserEntitlementsFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdGroupMemberships = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/group_memberships',
    tags: ['Group Memberships'],
    summary: 'List Group Memberships by User',
    description:
      '#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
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
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(GroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersUserIdGroupMemberships = os
  .route({
    method: 'POST',
    path: '/api/v2/users/{user_id}/group_memberships',
    tags: ['Group Memberships', 'Users'],
    summary: 'Create Group Membership for User',
    description:
      'Assigns an agent to a given group.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdGroupMembershipsGroupMembershipId = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/group_memberships/{group_membership_id}',
    tags: ['Group Memberships', 'Users'],
    summary: "Show User's Group Membership",
    description:
      'Returns a specific group membership for a user.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      group_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(GroupMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersUserIdGroupMembershipsGroupMembershipId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{user_id}/group_memberships/{group_membership_id}',
    tags: ['Group Memberships', 'Users'],
    summary: "Delete User's Group Membership",
    description:
      'Immediately removes a user from a group and schedules a job to unassign all working tickets that are assigned to the given user and group combination.\n\n#### Allowed For\n\n* Admins\n* Agents assigned to a custom role with permissions to manage group memberships (Enterprise only)\n',
    successStatus: 204,
    successDescription: 'No content response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      group_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdGroupMembershipsGroupMembershipIdMakeDefault = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/group_memberships/{group_membership_id}/make_default',
    tags: ['Group Memberships'],
    summary: 'Set Membership as Default',
    description: '#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      group_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(GroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdGroups = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/groups',
    tags: ['Groups'],
    summary: 'List User Groups',
    description:
      'Returns a list of groups for the specified user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      exclude_deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(GroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/groups/count',
    tags: ['Groups'],
    summary: 'Count User Groups',
    description:
      'Returns an approximate count of groups for the specified user. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `refreshed_at` may occasionally be null. This indicates that the count is being updated in the background, and the `value` property of the `count` object is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(GroupsCountObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdIdentities = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/identities',
    tags: ['User Identities'],
    summary: 'List Identities',
    description:
      'Returns a list of identities for the given user.\n\nUse the first endpoint if authenticating as an agent. Use the second if authenticating as an end user. End users can only list email and phone number identities.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page for cursor pagination.\n\n#### Allowed For\n\n* Agents\n* Verified end users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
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
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                v.description('Number of records per page'),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UserIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersUserIdIdentities = os
  .route({
    method: 'POST',
    path: '/api/v2/users/{user_id}/identities',
    tags: ['User Identities'],
    summary: 'Create Identity',
    description:
      'Adds an identity to a user\'s profile. An agent can add an identity to any user profile.\n\nSupported identity types:\n\n| Type             | Example |\n| ---------------- | ------- |\n| email            | `{ "type" : "email", "value" : "someone@example.com" }` |\n| twitter          | `{ "type" : "twitter", "value" : "screen_name" }` |\n| facebook         | `{ "type" : "facebook", "value" : "855769377321" }` |\n| google           | `{ "type" : "google", "value" : "example@gmail.com" }` |\n| agent_forwarding | `{ "type" : "agent_forwarding", "value" : "+1 555-123-4567" }` |\n| phone_number     | `{ "type" : "phone_number", "value" : "+1 555-123-4567" }` |\n\nTo create an identity without sending out a verification email, include a `"skip_verify_email": true` property. The `"skip_verify_email": true` property does not apply when updating your own agent profile. A welcome or verification email will be sent regardless of this setting.\n\n#### Allowed For\n\n* Agents\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      brand_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      identity: UserIdentityCreateInputSchema,
    }),
  )
  .output(UserIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdIdentitiesUserIdentityId = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/identities/{user_identity_id}',
    tags: ['User Identities'],
    summary: 'Show Identity',
    description:
      'Shows the identity with the given id for a given user.\n\nUse the first endpoint if authenticating as an agent. Use the second if authenticating as an end user. End users can only view email or phone number identity.\n\n#### Allowed For\n\n* Agents\n* Verified end users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdIdentitiesUserIdentityId = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/identities/{user_identity_id}',
    tags: ['User Identities'],
    summary: 'Update Identity',
    description:
      'This endpoint allows you to:\n\n* Set the specified identity as verified (by setting `verified` to "true" or `verification_method` to "low")\n* Unverify a verified identity (by setting `verified` to "false" or `verification_method` to "none")\n* Update the `value` property of the specified identity\n\nYou can\'t change an identity\'s `primary` attribute with this endpoint. You must use the [Make Identity Primary](#make-identity-primary) endpoint instead.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersUserIdIdentitiesUserIdentityId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{user_id}/identities/{user_identity_id}',
    tags: ['User Identities'],
    summary: 'Delete Identity',
    description:
      'Deletes the identity for a given user.\nIn certain cases, a phone number associated with an identity is still visible on the user profile after the identity has been deleted via API. You can remove the phone number from the user profile by updating the `phone` attribute of the user to an empty string. See [Update User via API](/api-reference/ticketing/users/users/#update-user) for details and examples.\n\nDeleting identities with type `messaging` could break messaging functionality. For example, an agent may stop being able to send messages via the messaging channel.\n\n#### Allowed For\n* Agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdIdentitiesUserIdentityIdMakePrimary = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/identities/{user_identity_id}/make_primary',
    tags: ['User Identities'],
    summary: 'Make Identity Primary',
    description:
      'Sets the specified identity as primary. To change other attributes, use the [Update  Identity](#update-identity) endpoint. This is a collection-level operation and the correct behavior for an API client is to subsequently reload the entire collection.\n\nThe first endpoint is the preferred option if authenticating as an agent. If authenticating as an end user, you can only use the second endpoint. In addition, an end user can only make an email identity primary if the email is verified.\n\n#### Allowed For\n\n* Agents\n* Verified end users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdIdentitiesUserIdentityIdRequestVerification = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/identities/{user_identity_id}/request_verification',
    tags: ['User Identities'],
    summary: 'Request User Verification',
    description:
      'Sends the user a verification email with a link to verify ownership of the email address.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success description',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      brand_id: v.optional(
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
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdIdentitiesUserIdentityIdVerify = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/identities/{user_identity_id}/verify',
    tags: ['User Identities'],
    summary: 'Verify Identity',
    description:
      "Sets the specified identity as verified.\n\nFor security reasons, you can't use this endpoint to update the email identity of the account owner. To verify the person's identity, send a verification email. See [Verifying the account owner's email address](https://support.zendesk.com/hc/en-us/articles/4408828975130) in Zendesk help.\n\nIf [automatic mapping of users to organizations using the email domain](https://support.zendesk.com/hc/en-us/articles/4408882246298-Creating-organizations#topic_nxl_vdt_bc) is enabled and the user is not already a member of an organization, they will be automatically added to the organization associated with the email domain once the email identity is verified.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_identity_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserIdentityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdMerge = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/merge',
    tags: ['Users'],
    summary: 'Merge End Users',
    description:
      "Merges the end user specified in the path parameter into the existing end user specified in the request body.\n\nWithin the same separation scope, the normal merge rules apply. End users\ncreated by sharing agreements cannot be merged.\n\nTo be eligible for merging, the user in the path parameter must be a requester on 10,000 or fewer tickets. Otherwise, the merge will be blocked.\n\nAgents, admins, and users with more than 10,000 requested tickets cannot be merged.\n\n#### Merging across separation scopes\n\nWith full brand user separation and customer-directed migrations enabled,\nthe source and selected destination can belong to different scopes. Both\nmust be active end users in the authenticated account. If the destination\nis brand-scoped, the source must have no confirmed interactions outside\nthat brand. If the destination is account-scoped, the source must have no\nconfirmed brand interactions. Comment interactions can also prevent a merge.\nMatching identities and external IDs in the destination scope must belong\nto the selected destination, not additional users. The ordinary merge\nrestrictions, ticket-volume limit, and configured identity limit also apply.\n\nCross-scope merges run asynchronously, but HTTP 200 still returns the\nselected destination `user`, not a migration resource, job ID, or polling\nURL. It acknowledges submission and does not confirm that the background\nmerge finished. No brand migration run or `migration_id` is required.\nA source already held by another migration returns 422, not 409, on this\nendpoint. Repeating the request is not a job-status query.\n\nOAuth accepts `users:write`, global `write`, or global `read` for this\nendpoint. A token scope does not grant the caller permission to merge users.\n\nFor more information about how user data is merged, see [Merging a user's duplicate account](https://support.zendesk.com/hc/en-us/articles/4408887695898) in Zendesk help.\n\n#### Allowed For\n\n* Admins or agents with permission to edit end users\n",
    successDescription:
      'Destination user; for a cross-scope merge this acknowledges asynchronous submission, not completion',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersUserIdMoveReferences = os
  .route({
    method: 'POST',
    path: '/api/v2/users/{user_id}/move_references',
    tags: ['Users', 'Brand User Migrations'],
    summary: 'Move User References Across Scopes',
    description:
      "Moves one brand's ticket references from the source user in the path to\nthe existing destination user selected by `user.id`. Both users remain in\ntheir original scopes, their identities are not merged, and references for\nother brands remain with the source. The destination is explicit, not\nselected by email or external-ID matching.\n\nBoth users must be active end users in different separation scopes and\nbelong to the authenticated account. `brand.id` selects an active brand\nin that account. If the destination is brand-scoped, it must be that same\nbrand. If the destination is account-scoped, an explicitly selected brand\ncan differ from the source user's brand. If `brand.id` is omitted, the API\ndefaults to the source brand for brand-to-account moves, otherwise the\ndestination brand. Supplying it explicitly is recommended.\n\nNo brand migration run or `migration_id` is required. HTTP 200 returns a\n`brand_user_migration` with a null `migration_id` and nested `job_status`.\nWork runs asynchronously. Poll the job URL with the global OAuth `read`\nscope. The completed job's `results` is a single object with `success`,\n`status`, and, when successful, `migrated_user_id` identifying the selected\ndestination. Submission is not completion: eligibility and ticket-volume\nchecks can still reject the background work.\n`source_user` uses the standard [User JSON format](/api-reference/ticketing/users/users/#json-format).\nResponse examples below show selected user fields, not the complete user object.\n\n#### Allowed For\n\n* Admins and agents permitted to edit both source and destination users\n\n#### Availability\n\nRequires full brand user separation and customer-directed migrations enabled\nfor the account. Returns 404 when this feature is unavailable; authorization\nor parameter checks can fail before the feature check.\n",
    successDescription: 'Reference move submitted; poll the nested job URL for the result',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdOrganizationMemberships = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/organization_memberships',
    tags: ['Organization Memberships'],
    summary: 'List Organization Memberships by User',
    description:
      'Returns a list of organization memberships for the account, user or organization in question.\n\n**Note**: When returning organization memberships for a user, organization memberships are sorted with the default organization first, and then by organization name.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n- Agents\n- End users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(OrganizationMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersUserIdOrganizationMemberships = os
  .route({
    method: 'POST',
    path: '/api/v2/users/{user_id}/organization_memberships',
    tags: ['Organization Memberships', 'Users'],
    summary: 'Create Organization Membership for User',
    description:
      'Assigns a user to a given organization. Returns an error with status 422 if the user is already assigned to the organization.\n\n#### Allowed For\n\n* Admins\n* Agents when creating a new organization membership for an end user\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      organization_membership: UserOrganizationMembershipInputSchema,
    }),
  )
  .output(OrganizationMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/organization_memberships/{organization_membership_id}',
    tags: ['Organization Memberships'],
    summary: 'Show Organization Membership by User',
    description: '#### Allowed for\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      organization_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{user_id}/organization_memberships/{organization_membership_id}',
    tags: ['Organization Memberships', 'Users'],
    summary: 'Delete Organization Membership for User',
    description:
      'Immediately removes a user from an organization and schedules a job to unassign all working tickets currently assigned to the user and organization combination. The `organization_id` of the unassigned tickets is set to null.\n\n#### Allowed for\n\n* Admins\n* Agents when deleting an organization membership for an end user\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      organization_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdOrganizationMembershipsOrganizationMembershipIdMakeDefault = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/organization_memberships/{organization_membership_id}/make_default',
    tags: ['Organization Memberships'],
    summary: 'Set Membership as Default',
    description:
      'Sets the default organization membership of a given user.\n\n#### Allowed for\n\n* Admins\n* Agents when setting the default organization membership for an end user\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      organization_membership_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdOrganizationSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/organization_subscriptions',
    tags: ['Organization Subscriptions', 'Users'],
    summary: "List User's Organization Subscriptions",
    description:
      'Returns a list of organization subscriptions for a specific user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For:\n\n* Agents\n* End users\n\nFor end users, the response will only list the subscriptions created by the requesting end user.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdOrganizations = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/organizations',
    tags: ['Organizations'],
    summary: 'List User Organizations',
    description:
      'Returns a list of organizations associated with the specified user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents, with certain restrictions\n\nIf the agent has a custom agent role that restricts their access to only users in their own organization, a 403 Forbidden error is returned. See [Creating custom agent roles](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) in Zendesk help.\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sort: v.optional(v.string()),
      include_boundary_indicators: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_item_cursors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(OrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersUserIdOrganizationsOrganizationId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{user_id}/organizations/{organization_id}',
    tags: ['Organization Memberships'],
    summary: 'Unassign Organization',
    description:
      'Immediately removes a user from an organization and schedules a job to unassign all working tickets currently assigned to the user and organization combination. The `organization_id` of the unassigned tickets is set to null.\n\n#### Allowed For\n\n* Agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdOrganizationsOrganizationIdMakeDefault = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/organizations/{organization_id}/make_default',
    tags: ['Organization Memberships'],
    summary: 'Set Organization as Default',
    description:
      'Sets the default organization membership of a given user.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      organization_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrganizationMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdOrganizationsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/organizations/count',
    tags: ['Organizations', 'Users'],
    summary: "Count User's Organizations",
    description:
      'Returns an approximate count of organizations for a specific user. If the count exceeds\n100,000, it is updated every 24 hours.\n\nThe `refreshed_at` property of the `count` object is a timestamp that indicates\nwhen the count was last updated.\n\nWhen the count exceeds 100,000, the `refreshed_at` property may\noccasionally be null. This indicates that the count is being\nupdated in the background and the `value` property of the `count` object is limited to\n100,000 until the update is complete.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(CountOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersUserIdPassword = os
  .route({
    method: 'POST',
    path: '/api/v2/users/{user_id}/password',
    tags: ['User Passwords'],
    summary: "Set a User's Password",
    description:
      "An admin can set a user's password only if the setting is enabled in Zendesk Support under **Settings** > **Security** > **Global**. The setting is off by default. Only the account owner can access and change this setting.\n\n#### Allowed For\n\n* Admins\n",
    successDescription: 'Success description',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdPassword = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/password',
    tags: ['User Passwords'],
    summary: 'Change Your Password',
    description:
      "You can only change your own password. Nobody can change the password of another user because it requires knowing the user's existing password. However, an admin can set a new password for another user without knowing the existing password. See [Set a User's Password](#set-a-users-password) above.\n\n#### Allowed For\n\n* Agents\n* End Users\n",
    successDescription: 'Success description',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      brand_id: v.optional(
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
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdPasswordRequirements = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/password/requirements',
    tags: ['User Passwords'],
    summary: 'List password requirements',
    description: '#### Allowed For\n\n* Agents\n* End Users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserPasswordRequirementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdRelated = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/related',
    tags: ['Users'],
    summary: 'Show User Related Information',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(UserRelatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdRequests = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/requests',
    tags: ['Requests'],
    summary: 'List User Requests',
    description: 'Lists requests for the specified user.\n\n#### Allowed for\n\n* End Users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdSessions = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/sessions',
    tags: ['Sessions', 'Users'],
    summary: 'List Sessions for User',
    description:
      'Lists all sessions for a specific user.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Admins, Agents, End users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersUserIdSessions = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{user_id}/sessions',
    tags: ['Sessions'],
    summary: 'Bulk Delete Sessions',
    description:
      'Deletes all the sessions for a user.\n\n#### Allowed For\n\n* Admins, Agents, End users\n',
    successStatus: 204,
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdSessionsSessionId = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/sessions/{session_id}',
    tags: ['Sessions'],
    summary: 'Show Session',
    description: '#### Allowed For\n\n* Admins, Agents, End users\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      session_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersUserIdSessionsSessionId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{user_id}/sessions/{session_id}',
    tags: ['Sessions'],
    summary: 'Delete Session',
    description: '#### Allowed For\n\n* Admins, Agents, End users\n',
    successStatus: 204,
  })
  .input(
    v.object({
      session_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdSkips = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/skips',
    tags: ['Ticket Skips'],
    summary: 'List Ticket Skips',
    description:
      'Archived tickets are not included in the response. See\n[About archived tickets](https://support.zendesk.com/hc/en-us/articles/4408887617050) in\nthe Support Help Center.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n* Agents with "View only" or higher reports permissions in Support.\n  These permissions are distinct from Explore permissions.\n* Agents retrieving their own skips\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sort_order: v.optional(v.picklist(['asc', 'desc'])),
    }),
  )
  .output(TicketSkipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdSuspension = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/suspension',
    tags: ['Users'],
    summary: "Show a User's Suspension",
    description:
      'Shows the suspension details for a user.\n\n#### Allowed For\n\n* Agents\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:read` or `read`\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(SuspensionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersUserIdSuspension = os
  .route({
    method: 'POST',
    path: '/api/v2/users/{user_id}/suspension',
    tags: ['Users'],
    summary: 'Create a User Suspension',
    description:
      'Creates a suspension record for a user. A user can be suspended on specific channels via `suspended_channels`, when [the messaging channel suspension feature](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only) is enabled on the account.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:write` or `write`\n',
    successStatus: 201,
    successDescription: 'Suspension created',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdSuspension = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/suspension',
    tags: ['Users'],
    summary: "Update a User's Suspension",
    description:
      'Updates the suspension details for a user. `suspended_channels` can be updated when [the messaging channel suspension feature](https://support.zendesk.com/hc/en-us/articles/10575252020250-Announcing-user-suspension-from-messaging-channels-only) is enabled on the account.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:write` or `write`\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersUserIdSuspension = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{user_id}/suspension',
    tags: ['Users'],
    summary: 'Delete the User Suspension',
    description:
      'Unsuspends the user by deleting their suspension record.\n\n#### Allowed For\n\n* Admins\n* [Agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n\n#### OAuth Scopes\n\nRequires one of the following OAuth scopes: `users:write` or `write`\n',
    successStatus: 204,
    successDescription: 'Success response, no content',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdTags = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/tags',
    tags: ['Tags'],
    summary: 'List User Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TagsByObjectIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersUserIdTags = os
  .route({
    method: 'POST',
    path: '/api/v2/users/{user_id}/tags',
    tags: ['Tags'],
    summary: 'Set User Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successStatus: 201,
    successDescription: 'Created response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUserIdTags = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/{user_id}/tags',
    tags: ['Tags'],
    summary: 'Add User Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersUserIdTags = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/{user_id}/tags',
    tags: ['Tags'],
    summary: 'Remove User Tags',
    description: '#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TagsByObjectIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdTicketsAssigned = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/tickets/assigned',
    tags: ['Tickets'],
    summary: 'List User Assigned Tickets',
    description: 'Lists tickets assigned to the specified user.',
    successDescription: 'List tickets assigned to the user',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdTicketsAssignedCount = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/tickets/assigned/count',
    tags: ['Tickets'],
    summary: 'Count User Assigned Tickets',
    description:
      'Returns an approximate count of tickets assigned to the specified user. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
    successDescription: 'Count of tickets',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdTicketsCcd = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/tickets/ccd',
    tags: ['Tickets'],
    summary: 'List User CCD Tickets',
    description: "Lists tickets where the specified user is CC'd.",
    successDescription: "List tickets where the user is CC'd",
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(TicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdTicketsCcdCount = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/tickets/ccd/count',
    tags: ['Tickets'],
    summary: 'Count User CCD Tickets',
    description:
      "Returns an approximate count of tickets where the specified user is CC'd. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents",
    successDescription: 'Count of tickets',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdTicketsFollowed = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/tickets/followed',
    tags: ['Tickets'],
    summary: 'List User Followed Tickets',
    description: 'Lists tickets the specified user is following.',
    successDescription: 'List tickets followed by the user',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      exclude_archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersUserIdTicketsRequested = os
  .route({
    method: 'GET',
    path: '/api/v2/users/{user_id}/tickets/requested',
    tags: ['Tickets'],
    summary: 'List User Requested Tickets',
    successDescription: 'List tickets requested by the user',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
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
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      include: v.optional(v.string()),
      exclude_archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exclude_count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersAutocomplete = os
  .route({
    method: 'GET',
    path: '/api/v2/users/autocomplete',
    tags: ['Users'],
    summary: 'Autocomplete Users',
    description:
      'Returns an array of users whose name starts with the value specified in the `name` parameter.\nIt only returns users with no foreign identities.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      phone: v.optional(v.string()),
      filter: v.optional(v.picklist(['assignable', 'requester'])),
      field_id: v.optional(v.string()),
      source: v.optional(v.string()),
      include: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      brand_id: v.optional(
        v.union([
          v.literal('all'),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ]),
      ),
    }),
  )
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersAutocomplete = os
  .route({
    method: 'POST',
    path: '/api/v2/users/autocomplete',
    tags: ['Users'],
    summary: 'Autocomplete Users by Request Body',
    description:
      'Returns an array of users whose name starts with the value specified in the `name` property in the request body.\nIt only returns users with no foreign identities.\n\nThis endpoint accepts the same parameters as the [GET method](#autocomplete-users-by-query-string) but they are specified in the request body instead of the query string.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      include: v.optional(v.string()),
      filter: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      brand_id: v.optional(
        v.pipe(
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
      ),
      field_id: v.optional(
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
          v.description('Field ID for lookup relationship autocomplete'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name to search for the user'),
          v.metadata({ examples: ['gil'] }),
        ),
      ),
      phone: v.optional(
        v.pipe(v.string(), v.description('The phone number to search for the user')),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description('Source for lookup relationship autocomplete')),
      ),
    }),
  )
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersCount = os
  .route({
    method: 'GET',
    path: '/api/v2/users/count',
    tags: ['Users'],
    summary: 'Count Users',
    description:
      "Returns an approximate count of users. If the count exceeds 100,000, it is updated every 24 hours.\n\nThe response includes a `refreshed_at` property in a `count` object that contains a timestamp indicating when the count was last updated.\n\n**Note**: When the count exceeds 100,000, the `refreshed_at` property may occasionally be null.\nThis indicates that the count is being updated in the background. The `count` object's `value` property is limited to 100,000 until the update is complete.\n\n#### Allowed For\n\n* Admins, Agents and Light Agents\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      role: v.optional(v.string()),
      'role[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      permission_set: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      brand_id: v.optional(
        v.union([
          v.literal('all'),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ]),
      ),
    }),
  )
  .output(CountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersCreateMany = os
  .route({
    method: 'POST',
    path: '/api/v2/users/create_many',
    tags: ['Users'],
    summary: 'Create Many Users',
    description:
      "Accepts an array of up to 100 user objects.\n\n**Note**: To protect the data in your Zendesk account, bulk user imports are not enabled by default in Zendesk accounts. The account owner or an admin must contact [Zendesk Customer Support](https://support.zendesk.com/hc/en-us/articles/4408843597850) to enable the imports. A 403 Forbidden\nerror is returned if data imports are not enabled.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n\n#### Specifying an organization\n\nYou can assign a user to an existing organization by setting an\n`organization_id` property in the user object.\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n",
    successDescription: 'Success response',
  })
  .input(UsersRequestSchema)
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersCreateOrUpdate = os
  .route({
    method: 'POST',
    path: '/api/v2/users/create_or_update',
    tags: ['Users'],
    summary: 'Create Or Update User',
    description:
      'Creates a user if the user does not already exist, or updates an existing user\nidentified by e-mail address or external ID.\n\nIf you don\'t specify a role parameter, the new user is assigned the role of end user.\n\nIf you need to create users without sending out a verification email, include a `"skip_verify_email": true` property in the body.\n\n#### External ID Case Sensitivity\n\nWhen providing an external id to identify an existing user to update, the search for the user record is not case sensitive.\n\nHowever, if an existing user is found, the system will update the user\'s external id to match the case of the external id used to find the user.\n\n#### Response Status Code\n\n- If the user already exists in Zendesk, a successful request returns a 200 OK status code.\n- If the user does not exist in Zendesk and is created, the request returns a 201 Created status code.\n- In both cases, the API responds with a JSON body containing the full user object, which includes the user\'s id and the fully-resolved URL to the user resource.\n\nExample response:\n```json\n{\n  "user": {\n    "id": 8929981612030,\n    "url": "https://{subdomain}.zendesk.com/api/v2/users/8929981612030",\n  ...\n  }\n}\n```\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n',
    successDescription: 'Successful response, when user exits',
  })
  .input(UserRequestSchema)
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersCreateOrUpdateMany = os
  .route({
    method: 'POST',
    path: '/api/v2/users/create_or_update_many',
    tags: ['Users'],
    summary: 'Create Or Update Many Users',
    description:
      "Accepts an array of up to 100 user objects. For each user, the user is created if it does not\nalready exist, or the existing user is updated.\n\n**Note**: To protect the data in your Zendesk account, bulk user imports are not enabled by default in Zendesk accounts. The account owner or an admin must contact [Zendesk Customer Support](https://support.zendesk.com/hc/en-us/articles/4408843597850) to enable the imports. A 403 Forbidden\nerror is returned if data imports are not enabled.\n\nEach individual user object can identify an existing user by `email` or by `external_id`.\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n\n#### Allowed For\n\n* Admins and [agents in custom roles with permission](https://support.zendesk.com/hc/en-us/articles/4408882153882#topic_cxn_hig_bd) to manage end users or team members\n",
    successDescription: 'Success response',
  })
  .input(UsersRequestSchema)
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/destroy_many',
    tags: ['Users'],
    summary: 'Bulk Delete Users',
    description:
      "Accepts a comma-separated list of up to 100 user ids.\n\nThe request takes an `ids` or an `external_ids` query parameter.\n\n#### Allowed for\n\n* Admins\n\n#### Response\n\nThis endpoint returns a `job_status` [JSON object](/api-reference/ticketing/ticket-management/job_statuses/#json-format) and queues a background job to do the work. Use the [Show Job Status](/api-reference/ticketing/ticket-management/job_statuses/#show-job-status) endpoint to check for the job's completion. Only a certain number of jobs can be queued or running at the same time. See [Job limit](/api-reference/introduction/rate-limits/#job-limit) for more information.\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ids: v.optional(v.string()),
      external_ids: v.optional(v.string()),
      brand_id: v.optional(
        v.union([
          v.literal('0'),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ]),
      ),
    }),
  )
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersLogoutMany = os
  .route({
    method: 'POST',
    path: '/api/v2/users/logout_many',
    tags: ['Users'],
    summary: 'Logout many users',
    description:
      'Accepts a comma-separated list of up to 100 user ids.\n\n#### Allowed For:\n\n* Admins\n',
    successStatus: 202,
    successDescription: 'Accepted response',
  })
  .input(v.object({ ids: v.optional(v.string()) }))
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMe = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me',
    tags: ['Users'],
    summary: 'Show Self',
    description:
      'The endpoint returns [user information](/api-reference/ticketing/users/users/) and an `authenticity_token`.\n\n#### Allowed For\n\n* Anonymous users\n\n#### Authenticity Token\n\nZendesk API calls made by end users from a Zendesk help center must include `authenticity_token` in the `X-CSRF-Token` HTTP header. This helps prevent [cross-site request forgery (CSRF)](https://en.wikipedia.org/wiki/Cross-site_request_forgery) attacks.\n\nFor an example using an authenticity token, see the AJAX request in the [Upgrading from Templating API v1](https://developer.zendesk.com/documentation/help_center/help-center-templates/v1#jquery) documentation.\n',
    successDescription: 'Success response',
  })
  .input(v.object({ include: v.optional(v.string()) }))
  .output(CurrentUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2UsersMeLogout = os
  .route({
    method: 'DELETE',
    path: '/api/v2/users/me/logout',
    tags: ['Sessions'],
    summary: 'Delete the Authenticated Session',
    description:
      "Deletes the current session. In practice, this only works when using session auth for requests, such as client-side requests\nmade from a Zendesk app. When using OAuth or basic authentication, you don't have a current session so this endpoint has no effect.\n\n#### Allowed For\n\n* Admins, Agents, End users\n",
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMeOauthClients = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me/oauth/clients',
    tags: ['OAuth Clients'],
    summary: "List Current User's Clients",
    description:
      'Returns the OAuth clients owned by the current user.\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Admins\n* Agents with the [Manage APIs](https://support.zendesk.com/hc/en-us/articles/4408882153882) permission\n',
    successDescription: 'Success response',
  })
  .output(OAuthClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMeSession = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me/session',
    tags: ['Sessions'],
    summary: 'Show the Currently Authenticated Session',
    description: '#### Allowed For\n\n* Admins, Agents, End users\n',
    successDescription: 'Success response',
  })
  .output(SessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMeSessionRenew = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me/session/renew',
    tags: ['Sessions'],
    summary: 'Renew the current session',
    description: '#### Allowed For\n\n* Admins, Agents, End users\n',
    successDescription: 'Success response',
  })
  .output(RenewSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersMeSettings = os
  .route({
    method: 'GET',
    path: '/api/v2/users/me/settings',
    tags: ['Users'],
    summary: 'Show Current User Settings',
    description:
      'Returns the settings for the currently authenticated user. This includes UI preferences for onboarding, tooltips, keyboard shortcuts, theme preferences, and other feature toggles.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response - Returns current settings',
  })
  .output(UserSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersMeSettings = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/me/settings',
    tags: ['Users'],
    summary: 'Update Current User Settings',
    description:
      'Updates the settings for the currently authenticated user. This includes UI preferences for onboarding, tooltips, keyboard shortcuts, theme preferences, and other feature toggles.\n\nSettings are grouped into:\n- **Support**: Support UI preferences (onboarding, tooltips, shortcuts, theme)\n- **admin_center**: Admin Center UI preferences (navigation, onboarding)\n- **shared_views_order**: Optional array of view IDs for custom ordering\n- **agent_home_pinned_views**: Optional ordered array of view IDs pinned in the Agent Home sidebar (max 8)\n\nOnly the specified settings will be updated. Other settings will remain unchanged.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response - Returns updated settings',
  })
  .input(UserSettingsUpdateRequestSchema)
  .output(UserSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2UsersRequestCreate = os
  .route({
    method: 'POST',
    path: '/api/v2/users/request_create',
    tags: ['Users'],
    summary: 'Request User Create',
    description:
      'Sends the owner a reminder email to update their subscription so more agents can be created.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'description',
  })
  .input(UserRequestSchema)
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/users/search',
    tags: ['Users'],
    summary: 'Search Users',
    description:
      'Returns an array of users who meet the search criteria.\n\nReturns up to 100 records per page to a maximum of 10,000 records per query. See [Using offset pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      query: v.optional(v.string()),
      external_id: v.optional(v.string()),
      brand_id: v.optional(
        v.union([
          v.literal('all'),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ]),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UsersShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/users/show_many',
    tags: ['Users'],
    summary: 'Show Many Users',
    description:
      'Accepts a comma-separated list of up to 100 user ids or external ids.\n\n#### Allowed For:\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ids: v.optional(v.string()),
      external_ids: v.optional(v.string()),
      include_deleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      brand_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2UsersUpdateMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/users/update_many',
    tags: ['Users'],
    summary: 'Update Many Users',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ids: v.optional(v.string()),
      external_ids: v.optional(v.string()),
      brand_id: v.optional(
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
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Views = os
  .route({
    method: 'GET',
    path: '/api/v2/views',
    tags: ['Views'],
    summary: 'List Views',
    description:
      'Lists shared and personal views available to the current user.\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each view, if present\n| permissions      | The permissions for each view\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      access: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      sort: v.optional(v.string()),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(ViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Views = os
  .route({
    method: 'POST',
    path: '/api/v2/views',
    tags: ['Views'],
    summary: 'Create View',
    description:
      '#### Allowed For\n\n* Agents\n\n#### JSON Format\n\nThe JSON format consists of one property, a `view` object that lists the values to set when the view is created.\n\n**Note**: The request must include at least one condition in the `all` array that checks one of the following fields: `status`, `type`, `group_id`, `assignee_id`, or `requester_id`.\n\n| Name        | Description\n| ----------- | -----------\n| title       | Required. The title of the view\n| all         | Required. An array of one or more conditions. A ticket must meet all of them to be included in the view. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n| any         | An array of one or more conditions. A ticket must meet any of them to be included in the view. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n| description | The description of the view\n| active      | Allowed values are true or false. Determines if the view is displayed or not\n| output      | An object that specifies the columns to display. Example: `"output": {"columns": ["status", "description", "priority"]}`. See [View columns](#view-columns)\n| restriction | An object that describes who can access the view. To give all agents access to the view, omit this property\n\nThe `restriction` object has the following properties.\n\n| Name | Comment\n| ---- | -------\n| type | Allowed values are "Group" or "User"\n| id   | The numeric ID of a single group or user\n| ids  | The numeric IDs of a single or more groups. Recommended for "Group" `type`\n\nIf `type` is "Group", the `ids` property is the preferred method of specifying the group id or ids.\n\n#### Example Request Body\n\n```js\n{\n  "view": {\n    "title": "Kelly\'s tickets",\n    "raw_title": "{{dc.tickets_assigned_to_kelly}}",\n    "description": "Tickets that are assigned to Kelly",\n    "active": true,\n    "restriction": {\n      "type": "User",\n      "id": "213977756"\n    },\n    "all": [\n      {\n        "field": "status",\n        "operator": "less_than",\n        "value": "solved"\n      },\n      {\n        "field": "group_id",\n        "operator": "is",\n        "value": "24000932"\n      },\n      {\n        "field": "custom_fields_360011872073",\n        "operator": "is",\n        "value": "Canada"\n      },\n      ...\n    ],\n    "output": {\n      "columns": ["status", "requester", "assignee"],\n      "group_by": "assignee",\n      "group_order": "desc",\n      "sort_by": "status",\n      "sort_order": "desc"\n    }\n  }\n}\n```\n\n#### View columns\n\nThe `output` request parameter lets you specify what columns to include in the view in the agent interface. Example: `"output": {"columns": ["status", "description", "priority"]}`. The following table lists possible columns for views in the agent UI and the corresponding values in the `columns` array.\n\nFor custom fields, specify the id of the custom field in the `columns` array.\n\nYou can specify a total of 10 columns to a view.\n\n| View column title in UI     | Value                |\n|---------------------------- | -------------------- |\n| Assigned                    | `assigned`           |\n| Assignee                    | `assignee`           |\n| Due Date                    | `due_date`           |\n| Group                       | `group`              |\n| ID                          | `nice_id`            |\n| Updated                     | `updated`            |\n| Assignee updated            | `updated_assignee`   |\n| Requester updated           | `updated_requester`  |\n| Updater                     | `updated_by_type`    |\n| Organization                | `organization`       |\n| Priority                    | `priority`           |\n| Requested                   | `created`            |\n| Requester                   | `requester`          |\n| Requester language          | `locale_id`          |\n| Satisfaction                | `satisfaction_score` |\n| Solved                      | `solved`             |\n| Status category             | `status`             |\n| Subject                     | `description`        |\n| Submitter                   | `submitter`          |\n| Ticket form                 | `ticket_form`        |\n| Type                        | `type`               |\n| Brand                       | `brand`              |\n| Ticket status               | `custom_status_id`   |\n\n#### View sorting\n\nYou can group and sort items in the view by adding items to the `output` parameter:\n\n| Attribute                   | Description\n|-----------------------------| -----------\n| `group_by`, `sort_by`       | Sort or group the tickets by a column in the [View columns](#view-columns) table. The `description`, `submitter` and `custom_status_id` columns are not supported\n| `group_order`, `sort_order` | Either "asc" or "desc"\n',
    successDescription: 'Success response',
  })
  .input(ViewRequestSchema)
  .output(ViewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsViewId = os
  .route({
    method: 'GET',
    path: '/api/v2/views/{view_id}',
    tags: ['Views'],
    summary: 'Show View',
    description:
      'In addition to numeric IDs, the `view_id` path parameter accepts the string\naliases `"incoming"`, `"my"`, and `"my_groups"` to retrieve the\ncorresponding built-in views.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      view_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ViewsViewId = os
  .route({
    method: 'PUT',
    path: '/api/v2/views/{view_id}',
    tags: ['Views'],
    summary: 'Update View',
    description:
      '#### Allowed For\n\n* Agents\n\n#### JSON Format\n\n The PUT request takes one property, a `view` object that lists the values to update. All properties are optional.\n\n**Note**: Updating a condition updates the containing array, clearing the other conditions. Include all your conditions when updating any condition.\n\n| Name        | Description\n| ----------- | -----------\n| title       | The title of the view\n| all         | An array of one or more conditions. A ticket must meet all the conditions to be included in the view. The PUT request replaces all existing conditions. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n| any         | An array of one or more conditions. A ticket must meet any of them to be included in the view. At least one `all` condition must be defined with the `any` conditions. The PUT request replaces all existing `any` conditions. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference)\n| active      | Allowed values are true or false. Determines if the view is displayed or not\n| output      | An object that specifies the columns to display. Example: `"output": {"columns": ["status", "description," "priority"]}`. See [View columns](#view-columns)\n| restriction | An object that describes who can access the view. To give all agents access to the view, omit this property\n\nThe `restriction` object has the following properties.\n\n| Name | Comment\n| ---- | -------\n| type | Allowed values are "Group" or "User"\n| id   | The numeric ID of a single group or user\n| ids  | The numeric IDs of a single or more groups. Recommended for "Group" `type`\n\nIf `type` is "Group", the `ids` property is the preferred method of specifying the group id or ids.\n\nYou can also update how items are sorted and grouped. See [View sorting](#view-sorting) in Create View.\n\n#### Example Request Body\n\n```js\n{\n  "view": {\n    "title": "Code red tickets",\n    "restriction": {\n      "type": "Group",\n      "ids": [10052, 10057, 10062, 10002]\n    },\n    "all": [\n      {\n        "field": "priority",\n        "operator": "is",\n        "value": "urgent"\n      }\n    ],\n    "output": {\n      "columns": ["status", "requester", "assignee", "updated"]\n    }\n  }\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      view_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ViewsViewId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/views/{view_id}',
    tags: ['Views'],
    summary: 'Delete View',
    description: '#### Allowed For\n* Agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(
    v.object({
      view_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.picklist(['incoming', 'my', 'my_groups']),
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsViewIdCount = os
  .route({
    method: 'GET',
    path: '/api/v2/views/{view_id}/count',
    tags: ['Views'],
    summary: 'Count Tickets in View',
    description:
      'Returns the ticket count for a single view.\n\nThis endpoint is rate limited to 5 requests per minute, per view, per agent.\n\n#### View Counts\n\nThe view count endpoints, Count Tickets in View (this endpoint) and [Count Tickets in Views](#count-tickets-in-views), let you estimate how many tickets remain in a view without having to retrieve the entire view. They\'re designed to help estimate view size. From a business perspective, accuracy becomes less relevant as view size increases.\n\nTo ensure quality of service, these counts are cached more heavily as the number of tickets in a view grows. For a view with thousands of tickets, you can expect the count to be cached for 60-90 minutes. As a result, the count may not reflect the actual number of tickets in your view.\n\nView counts are represented as JSON objects with the following attributes:\n\n| Name            | Type        | Comment\n| --------------- | ------------| -------\n| view_id         | integer     | The id of the view\n| url             | string      | The API url of the count\n| value           | integer     | The cached number of tickets in the view. Can also be null if the system is loading and caching new data. Not to be confused with 0 tickets\n| pretty          | string      | A pretty-printed text approximation of the view count\n| fresh           | boolean     | false if the cached data is stale and the system is still loading and caching new data\n| active          | boolean     | Only active views if true, inactive views if false, all views if null.\n\n#### Example\n```js\n{\n  "view_count": {\n    "view_id": 25,\n    "url":     "https://company.zendesk.com/api/v2/views/25/count",\n    "value":   719,\n    "pretty":  "~700",\n    "fresh":   true\n  }\n}\n```\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      view_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.picklist(['incoming', 'my', 'my_groups']),
      ]),
    }),
  )
  .output(ViewCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsViewIdExecute = os
  .route({
    method: 'GET',
    path: '/api/v2/views/{view_id}/execute',
    tags: ['Views'],
    summary: 'Execute View',
    description:
      "Returns the column titles and the rows of the specified view.\n\nThe `columns` array lists the view's column titles and includes only views parameters.\n\nThe `rows` array lists the values of each column for each ticket and includes parameters from both views and tickets. Though not displayed in the view, a partial ticket object is included with each row object.\n\n**Note**: To get the full ticket objects for a specified view, use [List Tickets from a View](#list-tickets-from-a-view).\n\nThis endpoint is rate limited to 5 requests per minute, per view, per agent. This rate limit includes activity in Zendesk Support. An API script is more likely to encounter rate limit errors if the authenticating agent or admin is concurrently active in Zendesk Support.\n\nThe view execution system is designed for periodic rather than high-frequency API usage. In particular, views called very frequently may be cached by Zendesk. This means that the API client will still receive a result, but that result may have been computed at any time within the last 10 minutes.\n\nZendesk recommends using the Incremental Ticket Export endpoint to get the latest changes. You can call it more often, and it returns all the tickets that changed since the last poll. For details and rate limits, see [Incremental Exports](/api-reference/ticketing/ticket-management/incremental_exports/).\n\nView output sorting can be controlled by passing the `sort_by` and `sort_order` parameters in the format described in the table in [Preview Views](#preview-views).\n\n#### Allowed For\n\n* Agents\n\n#### Pagination\n\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      view_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.picklist(['incoming', 'my', 'my_groups']),
      ]),
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsViewIdExport = os
  .route({
    method: 'GET',
    path: '/api/v2/views/{view_id}/export',
    tags: ['Views'],
    summary: 'Export View',
    description:
      'Returns the csv attachment of the specified view if possible. Enqueues a job to produce the csv if necessary.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      view_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ViewExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsViewIdTickets = os
  .route({
    method: 'GET',
    path: '/api/v2/views/{view_id}/tickets',
    tags: ['Views'],
    summary: 'List Tickets From a View',
    description:
      '#### Allowed For\n\n* Agents\n\n#### Pagination\n* Cursor pagination (recommended)\n* Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      view_id: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsActive = os
  .route({
    method: 'GET',
    path: '/api/v2/views/active',
    tags: ['Views'],
    summary: 'List Active Views',
    description:
      'Lists active shared and personal views available to the current user.\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each view, if present\n| permissions      | The permissions for each view\n\n#### Pagination\n\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\nReturns a maximum of 100 records per page.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      access: v.optional(v.string()),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      sort_by: v.optional(v.string()),
      sort_order: v.optional(v.string()),
    }),
  )
  .output(ViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsCompact = os
  .route({
    method: 'GET',
    path: '/api/v2/views/compact',
    tags: ['Views'],
    summary: 'List Views - Compact',
    description:
      'A compacted list of shared and personal views available to the current user. This endpoint never returns more than 32 records and does not respect the "per_page" option.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .output(ViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsCount = os
  .route({
    method: 'GET',
    path: '/api/v2/views/count',
    tags: ['Views'],
    summary: 'Count Views',
    description:
      'Returns an approximate count of shared and personal views available to the current user. If the count exceeds 100,000, the count will return a cached result.  This cached result will update every 24 hours.\n\nThe `count[refreshed_at]` property is a timestamp that indicates when the count was last updated.\n\n**Note**: When the count exceeds 100,000, `count[refreshed_at]` may occasionally be null.\nThis indicates that the count is being updated in the background, and `count[value]` is limited to 100,000 until the update is complete.\n\n#### Allowed For\n* Agents',
    successDescription: 'Count of views',
  })
  .output(ViewsCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsCountMany = os
  .route({
    method: 'GET',
    path: '/api/v2/views/count_many',
    tags: ['Views'],
    summary: 'Count Tickets in Views',
    description:
      "Returns the ticket count of each view in a list of views. Accepts up to 20 view ids per request. For the ticket count of a single view, see [Count Tickets in View](#count-tickets-in-view).\n\nOnly returns values for personal and shared views accessible to the user performing the request.\n\n***Note:***\nDue to the asynchronous operation of computing the counts for the requested views, some of the views' counts could be null. This means that the system is still computing the count for that view.\nPeriodically issue another request until all of the views' counts in the response are integers greater than zero. \n\n#### Rate limiting\n\nThis endpoint is rate limited to 6 requests every 1 minute.\n\n#### Allowed For\n\n* Agents\n",
    successDescription: 'Success response',
  })
  .input(v.object({ ids: v.string() }))
  .output(ViewCountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsDefinitions = os
  .route({
    method: 'GET',
    path: '/api/v2/views/definitions',
    tags: ['Views'],
    summary: 'List View Filter Definitions',
    description:
      'Returns the definitions of the conditions and actions a view can perform.\nThe definitions include conditions, output columns, groupable fields, and\nsortable fields.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2ViewsDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/views/destroy_many',
    tags: ['Views'],
    summary: 'Bulk Delete Views',
    description:
      'Deletes the views corresponding to the provided list of IDs.\n\n#### Allowed For\n* Agents\n',
    successStatus: 204,
    successDescription: 'No Content response',
  })
  .input(v.object({ ids: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ViewsPreview = os
  .route({
    method: 'POST',
    path: '/api/v2/views/preview',
    tags: ['Views'],
    summary: 'Preview Views',
    description:
      'You can preview views by constructing the conditions in the proper format and nesting them under the `view` property. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference/). The output can also be controlled by passing in any of the following parameters and nesting them under the `output` property.\n\n| Name            | Type    | Comment\n| --------------- | ------- | -------\n| columns         | Array   | The ticket fields to display. System fields are looked up by name, custom fields by title or id. See the [View columns](#view-columns) table\n| group_by        | String  | When present, the field by which the tickets are grouped\n| group_order     | String  | The direction the tickets are grouped. May be one of "asc" or "desc"\n| sort_order      | String  | The direction the tickets are sorted. May be one of "asc" or "desc"\n| sort_by         | String  | The ticket field used for sorting. This will either be a title or a custom field id.\n\nThis endpoint is rate limited to 5 requests per minute, per view, per agent.\n\n#### Pagination\n\n- Cursor pagination (recommended)\n- Offset pagination\n\nSee [Pagination](/api-reference/introduction/pagination/).\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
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
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.description('Number of records per page'),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
            v.description('Cursor pagination parameters (JSON:API style)'),
          ),
        ]),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2ViewsPreviewCount = os
  .route({
    method: 'POST',
    path: '/api/v2/views/preview/count',
    tags: ['Views'],
    summary: 'Preview Ticket Count',
    description: 'Returns the ticket count for a single preview.\n\n#### Allowed For\n\n* Agents\n',
    successDescription: 'Success response',
  })
  .input(ViewPreviewCountRequestSchema)
  .output(ViewCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsSearch = os
  .route({
    method: 'GET',
    path: '/api/v2/views/search',
    tags: ['Views'],
    summary: 'Search Views',
    description:
      '#### Pagination\n\n* Offset pagination only\n\nSee [Using Offset Pagination](/api-reference/introduction/pagination/#using-offset-pagination).\n\n#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported. For more information, see [Side-loading](/documentation/ticketing/using-the-zendesk-api/side_loading/).\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each view, if present\n| permissions      | The permissions for each view\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      query: v.string(),
      access: v.optional(v.string()),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ViewsShowMany = os
  .route({
    method: 'GET',
    path: '/api/v2/views/show_many',
    tags: ['Views'],
    summary: 'List Views By ID',
    description:
      '#### Allowed For\n\n* Agents\n\n#### Sideloads\n\nThe following sideloads are supported:\n\n| Name             | Will sideload\n| ---------------- | -------------\n| app_installation | The app installation that requires each view, if present\n| permissions      | The permissions for each view\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      ids: v.string(),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2ViewsUpdateMany = os
  .route({
    method: 'PUT',
    path: '/api/v2/views/update_many',
    tags: ['Views'],
    summary: 'Update Many Views',
    description:
      '#### Allowed For\n\n* Agents\n\n#### Request Parameters\n\nThe PUT request expects a `views` object that lists the views to update.\n\nEach view may have the following properties:\n\n| Name     | Mandatory | Description\n| -------- | --------- | -----------\n| id       | yes       | The ID of the view to update\n| position | no        | The new position of the view\n| active   | no        | The active status of the view (true or false)\n\n#### Example Request Body\n\n```js\n{\n  "views": [\n    {"id": 25, "position": 3},\n    {"id": 23, "position": 5},\n    {"id": 27, "position": 9},\n    {"id": 22, "position": 7}\n  ]\n}\n```\n',
    successDescription: 'Success response',
  })
  .output(ViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Workspaces = os
  .route({
    method: 'GET',
    path: '/api/v2/workspaces',
    tags: ['Workspaces'],
    summary: 'List Workspaces',
    description: '#### Allowed For\n\n* Admins, Agents\n',
    successDescription: 'Success Response',
  })
  .output(WorkspaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Workspaces = os
  .route({
    method: 'POST',
    path: '/api/v2/workspaces',
    tags: ['Workspaces'],
    summary: 'Create Workspace',
    description: '#### Allowed For\n\n* Admins\n',
    successStatus: 201,
    successDescription: 'Created workspace',
  })
  .input(v.partial(v.object({ workspace: WorkspaceInputSchema })))
  .output(v.partial(v.object({ workspace: WorkspaceObjectSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2WorkspacesWorkspaceId = os
  .route({
    method: 'GET',
    path: '/api/v2/workspaces/{workspace_id}',
    tags: ['Workspaces'],
    summary: 'Show Workspace',
    description: '#### Allowed For\n* Admins\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      workspace_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.partial(v.object({ workspace: WorkspaceObjectSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2WorkspacesWorkspaceId = os
  .route({
    method: 'PUT',
    path: '/api/v2/workspaces/{workspace_id}',
    tags: ['Workspaces'],
    summary: 'Update Workspace',
    description: '#### Allowed For\n* Admins',
  })
  .input(
    v.object({
      workspace_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      workspace: v.optional(WorkspaceInputSchema),
    }),
  )
  .output(v.partial(v.object({ workspace: WorkspaceObjectSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2WorkspacesWorkspaceId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/workspaces/{workspace_id}',
    tags: ['Workspaces'],
    summary: 'Delete Workspace',
    description: '#### Allowed For\n* Admins\n',
    successStatus: 204,
  })
  .input(
    v.object({
      workspace_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2WorkspacesDestroyMany = os
  .route({
    method: 'DELETE',
    path: '/api/v2/workspaces/destroy_many',
    tags: ['Workspaces'],
    summary: 'Bulk Delete Workspaces',
    description: '#### Allowed For\n* Admins\n',
    successDescription: 'Succesful response',
  })
  .input(
    v.object({
      ids: v.pipe(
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
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2WorkspacesReorder = os
  .route({
    method: 'PUT',
    path: '/api/v2/workspaces/reorder',
    tags: ['Workspaces'],
    summary: 'Reorder Workspaces',
    description: '#### Allowed For\n* Admins\n',
    successDescription: 'Succesful response',
  })
  .input(v.partial(v.object({ ids: v.array(v.number()) })))
  .output(v.pipe(v.string(), v.description('Empty response'), v.metadata({ examples: [''] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
